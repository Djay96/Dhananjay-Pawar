"use client";
import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!file) {
      setError("Please choose an audio/video file");
      return;
    }
    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/transcribe", { method: "POST", body: formData });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Upload failed: ${res.status}`);
      }
      const srt = await res.text();
      const blob = new Blob([srt], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "transcript.srt";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] p-8 flex items-center justify-center bg-white dark:bg-gray-900">
      <form onSubmit={handleSubmit} className="w-full max-w-lg border border-gray-200 dark:border-gray-700 rounded-lg p-6 space-y-4 bg-white dark:bg-gray-800 shadow-lg">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">QuickCaptionsAI - Transcribe</h1>
        <input
          type="file"
          accept="audio/*,video/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          disabled={isUploading}
          className="w-full text-sm text-gray-900 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 focus:outline-none file:mr-3 file:py-2 file:px-4 file:rounded-l-lg file:border-0 file:text-sm file:font-medium file:bg-gray-200 dark:file:bg-gray-600 file:text-gray-700 dark:file:text-gray-300 hover:file:bg-gray-300 dark:hover:file:bg-gray-500"
        />
        <button
          type="submit"
          disabled={isUploading || !file}
          className="w-full px-4 py-2 rounded-lg bg-black dark:bg-white text-white dark:text-black font-medium disabled:opacity-50 hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
        >
          {isUploading ? "Transcribing..." : "Upload & Transcribe"}
        </button>
        {error && <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>}
        <p className="text-xs text-gray-500 dark:text-gray-400">Uses OpenAI Whisper API.</p>
      </form>
    </div>
  );
}
