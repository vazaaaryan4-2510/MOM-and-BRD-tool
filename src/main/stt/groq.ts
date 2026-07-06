// Transcribe a WAV buffer via the Groq audio transcription API (OpenAI-compatible).
// Runs in the main process so the API key never reaches the renderer.

export async function transcribeGroq(wav: Buffer): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is not configured.");

  const model = process.env.OPENDEX_STT_MODEL ?? "whisper-large-v3-turbo";
  const form = new FormData();
  form.append(
    "file",
    new Blob([new Uint8Array(wav)], { type: "audio/wav" }),
    "command.wav",
  );
  form.append("model", model);
  form.append("response_format", "text");

  const res = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}` },
    body: form,
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => res.statusText);
    throw new Error(`Groq transcription failed: ${res.status} ${detail.slice(0, 200)}`);
  }
  return (await res.text()).trim();
}
