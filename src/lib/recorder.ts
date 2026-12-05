export type Recorder = {
  isSupported(): boolean;
  start(): Promise<void>;
  stop(): Promise<Blob | null>;
  play(blob: Blob): void;
  dispose(): void;
};

export function createRecorder(): Recorder {
  let supported =
    typeof navigator !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    !!navigator.mediaDevices?.getUserMedia;

  let recorder: MediaRecorder | null = null;
  let stream: MediaStream | null = null;
  let chunks: BlobPart[] = [];
  let audioEl: HTMLAudioElement | null = null;

  const releaseStream = () => {
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
  };

  return {
    isSupported: () => supported,

    async start() {
      if (!supported) return;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) chunks.push(event.data);
        };
        recorder.start();
      } catch {
        supported = false;
        recorder = null;
        releaseStream();
      }
    },

    stop() {
      return new Promise<Blob | null>((resolve) => {
        if (!recorder) {
          resolve(null);
          return;
        }
        const active = recorder;
        active.onstop = () => {
          const blob = chunks.length
            ? new Blob(chunks, { type: active.mimeType || 'audio/webm' })
            : null;
          releaseStream();
          recorder = null;
          resolve(blob);
        };
        active.stop();
      });
    },

    play(blob) {
      audioEl?.pause();
      audioEl = new Audio(URL.createObjectURL(blob));
      void audioEl.play();
    },

    dispose() {
      releaseStream();
      recorder = null;
      audioEl?.pause();
      audioEl = null;
    }
  };
}
