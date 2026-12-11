"use client";

import { CV_LINKS } from "../../lib/cvLinks";

export default function CvChooserTooltip({
  onPick,
  align = "center",
  theme = "light",
}: {
  onPick?: () => void;
  align?: "center" | "start";
  theme?: "light" | "dark";
}) {
  const isStart = align === "start";
  const isDark = theme === "dark";

  return (
    <div
      role="dialog"
      aria-label="Choose a CV"
      className={`absolute z-[60] min-w-[220px] rounded-[14px] border p-2 shadow-lg ${
        isStart ? "left-0" : "left-1/2 -translate-x-1/2"
      } bottom-[calc(100%+10px)] ${
        isDark
          ? "border-white/10 bg-slate-800 text-slate-100 shadow-black/40"
          : "border-gray-200 bg-white text-gray-800 shadow-gray-300/70"
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute top-full h-0 w-0 border-x-8 border-x-transparent border-t-8 ${
          isStart ? "left-4" : "left-1/2 -translate-x-1/2"
        } ${isDark ? "border-t-slate-800" : "border-t-white"}`}
      />
      <div className="flex flex-col gap-1">
        {CV_LINKS.map((cv) => (
          <a
            key={cv.label}
            href={cv.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onPick}
            className={`flex min-h-11 items-center justify-between gap-3 rounded-[10px] px-2.5 py-2 text-[13px] font-medium no-underline ${
              isDark
                ? "text-slate-100 hover:bg-white/10"
                : "text-gray-800 hover:bg-gray-50"
            }`}
          >
            <span>{cv.label}</span>
            <span className={`text-[11px] ${isDark ? "text-slate-400" : "text-gray-500"}`}>
              Open
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
