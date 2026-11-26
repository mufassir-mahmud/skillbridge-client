
"use client";

import { useState } from "react";

export default function SaveProjectButton() {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSaved((previous) => !previous)}
      aria-pressed={saved}
      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#635BFF] hover:bg-violet-50 hover:text-[#635BFF] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-violet-500/10"
    >
      {saved ? "♥ Saved project" : "♡ Save project"}
    </button>
  );
}
