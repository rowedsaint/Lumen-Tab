// Lumen Tab audio levels: listens to what this PC is playing (WASAPI loopback on
// the default output device) and turns the last ~21 ms into frequency bands for
// the visualiser. Nothing is recorded or stored: only the band levels leave
// this class, and only while the new tab asks for them.
//
// Compiled at run time by lumen_media.ps1 (Add-Type), so there is no binary
// to ship.

using System;
using System.Runtime.InteropServices;
using System.Threading;

namespace Lumen {

[ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]
class MMDeviceEnumeratorCom { }

[ComImport, Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IMMDeviceEnumerator {
  [PreserveSig] int EnumAudioEndpoints(int dataFlow, int stateMask, out IntPtr devices);
  [PreserveSig] int GetDefaultAudioEndpoint(int dataFlow, int role, out IMMDevice device);
}

[ComImport, Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IMMDevice {
  [PreserveSig] int Activate(ref Guid iid, int clsCtx, IntPtr activationParams,
                             [MarshalAs(UnmanagedType.IUnknown)] out object iface);
}

[ComImport, Guid("1CB9AD4C-DBFA-4c32-B178-C2F568A703B2"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IAudioClient {
  [PreserveSig] int Initialize(int shareMode, int streamFlags, long bufferDuration, long periodicity, IntPtr format, IntPtr sessionGuid);
  [PreserveSig] int GetBufferSize(out uint frames);
  [PreserveSig] int GetStreamLatency(out long latency);
  [PreserveSig] int GetCurrentPadding(out uint padding);
  [PreserveSig] int IsFormatSupported(int shareMode, IntPtr format, out IntPtr closest);
  [PreserveSig] int GetMixFormat(out IntPtr format);
  [PreserveSig] int GetDevicePeriod(out long defaultPeriod, out long minimumPeriod);
  [PreserveSig] int Start();
  [PreserveSig] int Stop();
  [PreserveSig] int Reset();
  [PreserveSig] int SetEventHandle(IntPtr handle);
  [PreserveSig] int GetService(ref Guid iid, [MarshalAs(UnmanagedType.IUnknown)] out object service);
}

[ComImport, Guid("C8ADBD64-E71E-48a0-A4DE-185C395CD317"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IAudioCaptureClient {
  [PreserveSig] int GetBuffer(out IntPtr data, out uint frames, out uint flags, out ulong devicePosition, out ulong qpcPosition);
  [PreserveSig] int ReleaseBuffer(uint frames);
  [PreserveSig] int GetNextPacketSize(out uint frames);
}

public static class Audio {
  const int N = 1024;                  // FFT size
  const int BANDS = 48;
  const int LOOPBACK = 0x00020000;     // AUDCLNT_STREAMFLAGS_LOOPBACK
  const int SILENT = 0x2;              // AUDCLNT_BUFFERFLAGS_SILENT

  static readonly float[] ring = new float[N];
  static int ringPos;
  static int sampleRate = 48000;
  static long lastAudio;               // ticks of the last packet that had sound
  static volatile bool running;
  static Thread thread;
  static readonly object gate = new object();
  public static string LastError = "";

  public static void Start() {
    if (running) return;
    running = true;
    thread = new Thread(Run) { IsBackground = true, Name = "Lumen Tab audio" };
    thread.SetApartmentState(ApartmentState.MTA);
    thread.Start();
  }

  public static void Stop() { running = false; }

  static void Run() {
    while (running) {
      try { Capture(); }
      catch (Exception e) { LastError = e.Message; }
      // the device went away (headphones unplugged, output switched): try again
      if (running) Thread.Sleep(1000);
    }
  }

  static void Check(int hr, string what) {
    if (hr < 0) throw new Exception(what + " failed (0x" + hr.ToString("X8") + ")");
  }

  static void Capture() {
    var enumerator = (IMMDeviceEnumerator)new MMDeviceEnumeratorCom();
    IMMDevice device;
    Check(enumerator.GetDefaultAudioEndpoint(0 /* render */, 1 /* multimedia */, out device), "Finding the speakers");
    Guid iidClient = typeof(IAudioClient).GUID;
    object o;
    Check(device.Activate(ref iidClient, 23 /* CLSCTX_ALL */, IntPtr.Zero, out o), "Opening the speakers");
    var client = (IAudioClient)o;

    IntPtr fmt;
    Check(client.GetMixFormat(out fmt), "Reading the sound format");
    int tag = Marshal.ReadInt16(fmt, 0);
    int channels = Marshal.ReadInt16(fmt, 2);
    sampleRate = Marshal.ReadInt32(fmt, 4);
    int bits = Marshal.ReadInt16(fmt, 14);
    // WAVE_FORMAT_IEEE_FLOAT (3), or EXTENSIBLE (0xFFFE) whose sub-format is almost always float at 32 bits
    bool isFloat = tag == 3 || (tag == unchecked((short)0xFFFE) && bits == 32);
    if (!isFloat && bits != 16) throw new Exception("Unsupported sound format");

    Check(client.Initialize(0 /* shared */, LOOPBACK, 2000000 /* 200 ms */, 0, fmt, IntPtr.Zero), "Starting the capture");
    Marshal.FreeCoTaskMem(fmt);
    Guid iidCapture = typeof(IAudioCaptureClient).GUID;
    Check(client.GetService(ref iidCapture, out o), "Starting the capture");
    var capture = (IAudioCaptureClient)o;
    Check(client.Start(), "Starting the capture");
    LastError = "";

    var fbuf = new float[0];
    var sbuf = new short[0];
    try {
      while (running) {
        uint packet;
        Check(capture.GetNextPacketSize(out packet), "Reading sound");
        if (packet == 0) { Thread.Sleep(8); continue; }
        while (packet > 0) {
          IntPtr data; uint frames, flags; ulong p1, p2;
          Check(capture.GetBuffer(out data, out frames, out flags, out p1, out p2), "Reading sound");
          bool silent = (flags & SILENT) != 0;
          int count = (int)frames * channels;
          if (!silent) {
            if (isFloat) {
              if (fbuf.Length < count) fbuf = new float[count];
              Marshal.Copy(data, fbuf, 0, count);
            } else {
              if (sbuf.Length < count) sbuf = new short[count];
              Marshal.Copy(data, sbuf, 0, count);
            }
          }
          lock (gate) {
            for (int f = 0; f < frames; f++) {
              float sum = 0;
              if (!silent) {
                for (int c = 0; c < channels; c++) {
                  int i = f * channels + c;
                  sum += isFloat ? fbuf[i] : sbuf[i] / 32768f;
                }
              }
              ring[ringPos] = sum / channels;
              ringPos = (ringPos + 1) % N;
            }
            if (!silent) lastAudio = DateTime.UtcNow.Ticks;
          }
          capture.ReleaseBuffer(frames);
          Check(capture.GetNextPacketSize(out packet), "Reading sound");
        }
      }
    } finally {
      client.Stop();
      Marshal.ReleaseComObject(capture);
      Marshal.ReleaseComObject(client);
      Marshal.ReleaseComObject(device);
      Marshal.ReleaseComObject(enumerator);
    }
  }

  // Loudness of the last ~21 ms, 0..1 (RMS). For checking that capture works.
  public static double Level() {
    double sum = 0;
    lock (gate) { for (int i = 0; i < N; i++) sum += ring[i] * ring[i]; }
    return Math.Sqrt(sum / N);
  }

  static readonly double[] window = MakeWindow();
  static double[] MakeWindow() {
    var w = new double[N];
    for (int i = 0; i < N; i++) w[i] = 0.5 - 0.5 * Math.Cos(2 * Math.PI * i / (N - 1));   // Hann
    return w;
  }

  // Band levels 0-100, low to high, spaced like hearing (logarithmic) from 40 Hz to 16 kHz.
  // Returns null when nothing has played for a moment, so the page can let the bars fall.
  public static int[] Bands() {
    var re = new double[N];
    var im = new double[N];
    lock (gate) {
      if (DateTime.UtcNow.Ticks - lastAudio > 3000000) return null;   // 300 ms of silence
      for (int i = 0; i < N; i++) re[i] = ring[(ringPos + i) % N] * window[i];
    }
    Fft(re, im);

    var result = new int[BANDS];
    var dbs = new double[BANDS];
    double binHz = (double)sampleRate / N;
    int prevHi = 1;
    double loudest = -200;
    for (int b = 0; b < BANDS; b++) {
      double f0 = 40 * Math.Pow(400, (double)b / BANDS);
      double f1 = 40 * Math.Pow(400, (double)(b + 1) / BANDS);
      int lo = Math.Max(prevHi, (int)(f0 / binHz));
      int hi = Math.Max(lo + 1, (int)(f1 / binHz));
      if (hi > N / 2) hi = N / 2;
      if (lo >= hi) lo = hi - 1;
      prevHi = hi;
      double peak = 0;
      for (int k = lo; k < hi; k++) peak = Math.Max(peak, Math.Sqrt(re[k] * re[k] + im[k] * im[k]));
      // a full-scale sine reaches about N/4 through the Hann window
      double db = 20 * Math.Log10(peak / (N / 4.0) + 1e-9);
      db += 3 * Math.Log(Math.Sqrt(f0 * f1) / 1000, 2);   // music is quieter up high; tilt so the bars even out
      dbs[b] = db;
      loudest = Math.Max(loudest, db);
    }
    // Automatic gain: the top of the scale follows the loudest recent band, rising
    // at once and sinking slowly, so quiet and loud playback both fill the bars.
    // (Loopback hears the volume the apps play at, which can be very low.)
    long now = DateTime.UtcNow.Ticks;
    double secs = lastBands == 0 ? 0 : Math.Min(1, (now - lastBands) / 1e7);
    lastBands = now;
    top = Math.Max(loudest, top - 8 * secs);   // sinks 8 dB a second
    top = Math.Max(top, -75);                  // don't blow up near-silence
    const double RANGE = 38;                   // dB shown from the bottom of a bar to the top
    for (int b = 0; b < BANDS; b++) {
      double v = (dbs[b] - (top - RANGE)) / RANGE;
      result[b] = (int)Math.Round(Math.Max(0, Math.Min(1, v)) * 100);
    }
    return result;
  }
  static double top = -30;
  static long lastBands;

  static void Fft(double[] re, double[] im) {
    int n = re.Length;
    for (int i = 1, j = 0; i < n; i++) {
      int bit = n >> 1;
      for (; (j & bit) != 0; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        double t = re[i]; re[i] = re[j]; re[j] = t;
        t = im[i]; im[i] = im[j]; im[j] = t;
      }
    }
    for (int len = 2; len <= n; len <<= 1) {
      double ang = -2 * Math.PI / len;
      double wr = Math.Cos(ang), wi = Math.Sin(ang);
      for (int i = 0; i < n; i += len) {
        double cr = 1, ci = 0;
        for (int k = 0; k < len / 2; k++) {
          int a = i + k, b = a + len / 2;
          double tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
          re[b] = re[a] - tr; im[b] = im[a] - ti;
          re[a] += tr; im[a] += ti;
          double ncr = cr * wr - ci * wi;
          ci = cr * wi + ci * wr; cr = ncr;
        }
      }
    }
  }
}
}
