const getId3Offset = (fileBuffer: Buffer): number => {

  if (fileBuffer.length >= 10
    && fileBuffer[0] === 0x49 // I
    && fileBuffer[1] === 0x44 // D
    && fileBuffer[2] === 0x33 // 3
  ) {
    const size = ((fileBuffer[6] & 0x7F) << 21) |
      ((fileBuffer[7] & 0x7F) << 14) |
      ((fileBuffer[8] & 0x7F) << 7) |
      (fileBuffer[9] & 0x7F);
    return 10 + size;
  }
  return 0;
};


const isSyncWord = (buffer: Buffer, offset: number): boolean =>  buffer[offset] === 0xFF && (buffer[offset + 1] & 0xE0) === 0xE0


// Parses an MP3 file buffer and returns the number of valid MP3 frames found
// Note: this should work for a constant bitrate MP3 files (CBR), variable bitrate is considered as an approximation and Xing/LAME headers are not handled
const parseMP3File = (fileBuffer: Buffer): number | null => {
  // Bitrate table for MPEG 1 Layer III (in kbps)
  const bitrateTable = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0];

  // Sampling rate table for MPEG 1 (in Hz)
  const samplingRateTable = [44100, 48000, 32000, 0];

  let frameCount = 0;
  let offset = getId3Offset(fileBuffer);

  // Early return for files that are too small to contain valid MP3 frames
  if (fileBuffer.length < 4) return null;


  while (offset < fileBuffer.length - 4) {
    // Look for sync word (11 bits set to 1)
    if (!isSyncWord(fileBuffer, offset)) {
      offset++;
      continue;
    }

    const byte1 = fileBuffer[offset + 1];
    const byte2 = fileBuffer[offset + 2];

    // Check MPEG version (bits 19-20) expecting MPEG Version 1
    const version = (byte1 >> 3) & 0x03;

    // Check layer (bits 17-18) expecting Layer III
    const layer = (byte1 >> 1) & 0x03;

    if (version !== 3 || layer !== 1) {
      // If not MPEG 1 Layer III, keep scanning
      offset++;
      continue;
    }

    // Get bitrate index (bits 12-15)
    const bitrateIndex = (byte2 >> 4) & 0x0F;
    // Get sampling rate index (bits 10-11)
    const samplingRateIndex = (byte2 >> 2) & 0x03;

    if (bitrateIndex === 0 || bitrateIndex === 15 || samplingRateIndex === 3) {
      offset++;
      continue; // Invalid bitrate
    }


    const bitrate = bitrateTable[bitrateIndex] * 1000;


    const samplingRate = samplingRateTable[samplingRateIndex];

    // Get padding bit (bit 9)
    const padding = (byte2 >> 1) & 0x01;

    // Calculate frame size for MPEG 1 Layer III
    const frameSize = Math.floor((144 * bitrate) / samplingRate) + padding;

    const nextOffset = offset + frameSize;

    if (
      nextOffset + 1 < fileBuffer.length &&
      fileBuffer[nextOffset] === 0xFF &&
      (fileBuffer[nextOffset + 1] & 0xE0) === 0xE0
    ) {
      frameCount++;
      offset = nextOffset;
    } else {
      offset++;
    }
  }

  return frameCount;
}


export default {
  parseMP3File
};