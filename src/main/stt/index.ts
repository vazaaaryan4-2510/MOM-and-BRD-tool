import type { SttProvider } from "../config/schema";
import { transcribeOpenAI } from "./openai";
import { transcribeGroq } from "./groq";

// Provider switch for cloud transcription. Web Speech is handled entirely in
// the renderer and never reaches here. New cloud providers slot in alongside
// OpenAI and Groq.
export async function transcribe(
  provider: SttProvider,
  wav: Buffer,
): Promise<string> {
  switch (provider) {
    case "openai":
      return transcribeOpenAI(wav);
    case "groq":
      return transcribeGroq(wav);
    default:
      throw new Error(`Provider "${provider}" is not a cloud STT provider.`);
  }
}
