// Local-only: turns the master WAV into a small peak array for the waveform.
// usage: node scripts/build-peaks.js
const fs = require("fs");
const path = require("path");

const WAV = path.join(__dirname, "..", "_source", "audio", "My_song.wav");
const OUT = path.join(__dirname, "..", "public", "media", "audio", "sakdina-ma.peaks.json");
const BARS = 260;

const buffer = fs.readFileSync(WAV);

// Walk RIFF chunks rather than assuming a 44-byte header.
let offset = 12;
let dataOffset = -1;
let dataLength = 0;
let channels = 2;
let bits = 16;
let sampleRate = 44100;

while (offset + 8 <= buffer.length) {
  const id = buffer.toString("ascii", offset, offset + 4);
  const size = buffer.readUInt32LE(offset + 4);
  if (id === "fmt ") {
    channels = buffer.readUInt16LE(offset + 10);
    sampleRate = buffer.readUInt32LE(offset + 12);
    bits = buffer.readUInt16LE(offset + 22);
  } else if (id === "data") {
    dataOffset = offset + 8;
    dataLength = size;
    break;
  }
  offset += 8 + size + (size % 2);
}

if (dataOffset < 0) throw new Error("no data chunk");
if (bits !== 16) throw new Error(`expected 16-bit PCM, got ${bits}`);

const frames = Math.floor(dataLength / (channels * 2));
const perBar = Math.floor(frames / BARS);
const peaks = [];

for (let bar = 0; bar < BARS; bar++) {
  let peak = 0;
  const start = bar * perBar;
  for (let i = 0; i < perBar; i += 8) {
    const frame = start + i;
    if (frame >= frames) break;
    const index = dataOffset + frame * channels * 2;
    const value = Math.abs(buffer.readInt16LE(index)) / 32768;
    if (value > peak) peak = value;
  }
  peaks.push(peak);
}

// Normalise so the loudest bar is 1, then round — keeps the JSON tiny.
const loudest = Math.max(...peaks) || 1;
const normalised = peaks.map((p) => Math.round(Math.pow(p / loudest, 0.7) * 1000) / 1000);

fs.writeFileSync(OUT, JSON.stringify(normalised));
console.log(
  `${BARS} bars · ${(frames / sampleRate).toFixed(1)}s · ${channels}ch @ ${sampleRate}Hz · ${(
    fs.statSync(OUT).size / 1024
  ).toFixed(1)} KB`
);
