import { env, pipeline, type AutomaticSpeechRecognitionPipeline } from "@huggingface/transformers"

env.allowLocalModels = false
// One WASM thread works without cross-origin isolation on normal deployments.
env.backends.onnx.wasm.numThreads = 1
let transcriber: Promise<AutomaticSpeechRecognitionPipeline> | undefined

type Chunk = { text: string; timestamp: [number, number | null] }
type Output = { text: string; chunks?: Chunk[] }

self.onmessage = async (event: MessageEvent<{ audio?: Float32Array; prepare?: boolean; timestamps?: boolean }>) => {
  try {
    transcriber ??= pipeline("automatic-speech-recognition", "Xenova/whisper-tiny.en", {
      device: "wasm",
      dtype: "q8",
      progress_callback: (progress) => {
        if (progress.status === "progress") self.postMessage({ type: "status", message: "Downloading the speech model…" })
      },
    })
    const model = await transcriber
    if (event.data.prepare || !event.data.audio) {
      self.postMessage({ type: "ready" })
      return
    }
    self.postMessage({ type: "status", message: "Transcribing on your device…" })
    const result = await model(event.data.audio, { chunk_length_s: 30, stride_length_s: 5, return_timestamps: !!event.data.timestamps })
    const parts = (Array.isArray(result) ? result : [result]) as unknown as Output[]
    const text = parts.map((part) => part.text).join(" ").trim()
    // Phrase-level timings ({ text, start, end }) when timestamps were requested.
    const chunks = event.data.timestamps
      ? parts.flatMap((part) => part.chunks ?? []).map((c) => ({ text: c.text, start: c.timestamp[0], end: c.timestamp[1] }))
      : undefined
    self.postMessage({ type: "result", text, chunks })
  } catch (error) {
    console.error("Speech model failed:", error)
    transcriber = undefined
    self.postMessage({ type: "error", message: "Could not transcribe this recording. Check your connection for the model download and try again." })
  }
}
