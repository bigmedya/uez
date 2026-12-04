import { useEffect, useRef, useState } from "react";
export const ARCHIVE_LINKS = [
  ["2026", "/arsiv/2026/zirve/"],
  ["2025", "/arsiv/2025/"],
  ["2024", "/arsiv/2024/"],
  ["2023", "/arsiv/2023/"],
  ["2022", "/arsiv/2022/"],
  ["2021 Kasım", "/arsiv/2021-kasim/"],
  ["2021 Mart", "/arsiv/2021-mart/"],
  ["2019", "/arsiv/2019/"],
  ["2018", "/arsiv/2018/"],
  ["2017", "/arsiv/2017/"],
  ["2016", "/arsiv/2016/"],
  ["2015", "/arsiv/2015/"],
] as const;
export default function ArchiveMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  return (
    <div
      className="summit-archive-menu"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          ref.current?.querySelector("button")?.focus();
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="summit-archive-years"
        onClick={() => setOpen(!open)}
      >
        Arşiv <span aria-hidden="true">⌄</span>
      </button>
      {open && (
        <div
          id="summit-archive-years"
          className="summit-archive-years"
          aria-label="Arşiv yılları"
        >
          {ARCHIVE_LINKS.map(([year, url]) => (
            <a key={year} href={url}>
              {year}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
