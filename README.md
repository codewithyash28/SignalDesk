# SignalDesk

A local audio inspector built with Web Audio and Canvas. Scrub a waveform, inspect a frequency spectrum and export the current frame as CSV.

## Quick experiment
Download and extract the repository ZIP. Open index.html in a modern browser. No dependencies or API keys are needed.

The included mathematical sweep rises from 120 Hz to 2,040 Hz over four seconds. At the midpoint, expect a peak near 1,080 Hz. Click another point on the waveform and watch the peak move.

## How it works
- Min/max decimation preserves short waveform peaks.
- A 4,096-sample Hann window feeds an iterative radix-2 FFT. The edges use zero padding.
- Magnitudes use a full-scale sine reference. The graph shows 20 Hz to Nyquist on a logarithmic scale.
- CSV exports the bins including DC and excluding Nyquist. Values are floored at −120 dBFS.

Only the first channel is analyzed at the browser audio context's sample rate. Decoding happens in memory. Use short clips, up to 15 MB. No network requests, playback or microphone access.

## Testing
Run `node tests.cjs` with Node 20+. Synthetic test signals check peak frequency and amplitude at two sample rates, plus silence.

Built by Yash Choubey with Codex assistance.

