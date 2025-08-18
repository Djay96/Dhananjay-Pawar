import { NextRequest } from "next/server";

export const runtime = "nodejs";

async function transcribeWithOpenAI(file: File): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing OPENAI_API_KEY");
  }

  // Use OpenAI-managed transcription. Supported models include
  // "whisper-1" and "gpt-4o-mini-transcribe". Default to whisper-1.
  const model = process.env.OPENAI_TRANSCRIBE_MODEL || "whisper-1";

  const form = new FormData();
  form.append("file", file, file.name);
  form.append("model", model);
  form.append("response_format", "srt");

  const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
    body: form,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`OpenAI error ${res.status}: ${errText}`);
  }

  return await res.text();
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return new Response("Missing file", { status: 400 });
    }

    const srt = await transcribeWithOpenAI(file);

    return new Response(srt, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": `attachment; filename="transcript.srt"`,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(message, { status: 500 });
  }
}


