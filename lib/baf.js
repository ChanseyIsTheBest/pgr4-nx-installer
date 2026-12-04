// pgr4-nx-installer (2026-12-04): Project Gotham Racing 4's .baf sound banks (Game/Audio/*.baf, gw/*.baf: 155 files,
// 176 MB) as lib/xmop.js's sound list, so each becomes NAME.xmop with its XMA sounds' frames as Opus. Bizarre Creations'
// bank format, as blur-nx-installer's lib/xmop.js xmaSounds reads it inside Blur's PAK2 (credit blur-nx-installer): a
// bank (after a 4-byte word, or from the file's start) is chunks of [4-byte tag][BE32 length], and each WAVE chunk of
// codec 25 (XMA) gives (big endian, from the chunk): +0x2C the sound's data offset in the bank, +0x30 its size, +0x38
// the codec, +0x3C its rate, +0x44 its channels. PGR4 keeps its banks as plain files, so the bank is the whole file.
// PGR4's 5,034 WAVE chunks: 4,516 XMA at 48 kHz (3,651 mono, 865 stereo), 492 + 11 of codec 16 and 5 of codec 17 (not
// XMA: left as they are), 5 XMA at 30 kHz and 5 at 22.05 kHz (rates the port does not play from Opus: left as XMA).
const PACKET_BYTES = 2048;
const RATES = [24000, 44100, 48000];

// The XMA sounds of one .baf file: [{ n, offset, size, info }] in file order (the same data played twice listed once).
export function bafXmaSounds(d) {
  const out = [];
  if (d.length < 8) return out;
  const be32 = (o) => ((d[o] << 24) | (d[o + 1] << 16) | (d[o + 2] << 8) | d[o + 3]) >>> 0;
  const tag = (o) => String.fromCharCode(d[o], d[o + 1], d[o + 2], d[o + 3]);
  const bank = tag(0) === 'BANK' ? 0 : tag(4) === 'BANK' ? 4 : -1;
  if (bank < 0) return out;
  let n = 0;
  for (let o = bank; o + 0x48 <= d.length;) {
    const len = be32(o + 4);
    if (tag(o) === 'WAVE' && be32(o + 0x38) === 25) {
      const dataOffset = bank + be32(o + 0x2c), dataSize = be32(o + 0x30);
      const rate = be32(o + 0x3c), channels = be32(o + 0x44);
      if (dataOffset + dataSize <= d.length && channels >= 1 && channels <= 2 && RATES.includes(rate) && dataSize &&
          dataSize % PACKET_BYTES === 0) {
        out.push({ n, offset: dataOffset, size: dataSize,
                   info: { format: 'XMA', streams: 1, channels, rate, dataOffset, dataSize } });
      }
      ++n;
    }
    if (len < 8) break;
    o += len;
  }
  const seen = new Set();
  return out.filter((s) => (seen.has(s.info.dataOffset) ? false : seen.add(s.info.dataOffset)));
}
