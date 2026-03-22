import { OUTPUT_CHUNK_BYTES } from "./constants.js";

/**
 * Handles output audio buffering and periodic flush to WebSocket.
 * Sends raw audio as ArrayBuffer, separately from transcription JSON.
 */
export class OutputAudioHandler {
  /**
   * @param {WebSocket} ws - WebSocket to send output audio to
   */
  constructor(ws) {
    this.audioBuffer = null; // Will be assigned from session
    this.ws = ws;
  }

  /** Assign the WritableStreamBuffer used for output audio */
  setBuffer(buffer) {
    this.audioBuffer = buffer;
  }

  /**
   * Flushes all available complete audio chunks every interval.
   * Drains the buffer in a single call to minimize latency.
   * Partial tail data stays buffered for the next flush — no zero-padding,
   * which would insert audible silence/pops between chunks.
   */
  flush() {
    if (!this.audioBuffer || this.audioBuffer.size() === 0) return;
    if (this.ws.readyState !== this.ws.OPEN) return;

    // Send every complete chunk that's available right now
    while (this.audioBuffer.size() >= OUTPUT_CHUNK_BYTES) {
      const chunkBuf = this.audioBuffer.getContents(OUTPUT_CHUNK_BYTES);
      this.ws.send(chunkBuf);
    }
  }
}
