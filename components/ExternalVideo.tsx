"use client";
import { useState } from "react";
export default function ExternalVideo({ videoId, title }: { videoId: string; title: string }) {
  const [active, setActive] = useState(false);
  return active ? <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`} title={title} allow="encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <div className="flex h-full flex-col items-center justify-center gap-3 bg-slate-900 p-4 text-center text-white">
    <p className="text-sm">Este video externo puede utilizar tecnologías de YouTube.</p>
    <button type="button" className="rounded-lg bg-white px-4 py-2 font-semibold text-slate-900" onClick={() => setActive(true)}>Cargar video</button>
  </div>;
}
