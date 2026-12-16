"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Code, Frame, MessageCircle, MousePointer2, PenTool, Square, Type, type LucideIcon } from "lucide-react";

type Tool = { id: string; label: string; key: string; Icon: LucideIcon; dividerBefore?: boolean };

const TOOLS: Tool[] = [
  { id: "move", label: "Move", key: "V", Icon: MousePointer2 },
  { id: "frame", label: "Frame", key: "F", Icon: Frame },
  { id: "shape", label: "Shape", key: "R", Icon: Square },
  { id: "pen", label: "Pen", key: "P", Icon: PenTool },
  { id: "text", label: "Text", key: "T", Icon: Type },
  { id: "comment", label: "Comment", key: "C", Icon: MessageCircle },
  { id: "code", label: "Code", key: "D", Icon: Code, dividerBefore: true },
];

const TOOLTIP_DELAY_MS = 800;

export function Toolbar() {
  const [selected, setSelected] = useState("move");
  const [tip, setTip] = useState<{ id: string; x: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const shown = useRef(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // First tooltip waits 800ms. Once one is showing, moving straight to another tool swaps it
  // instantly; leaving the toolbar hides it and the 800ms wait applies again.
  function enter(id: string, el: HTMLElement) {
    clearTimeout(timer.current);
    const barBox = bar.current?.getBoundingClientRect();
    if (!barBox) return;
    const box = el.getBoundingClientRect();
    const next = { id, x: box.left - barBox.left + box.width / 2 };
    if (shown.current) {
      setTip(next);
    } else {
      timer.current = setTimeout(() => {
        shown.current = true;
        setTip(next);
      }, TOOLTIP_DELAY_MS);
    }
  }

  // Leaving a tool before the first tooltip has appeared cancels it.
  function leaveTool() {
    if (!shown.current) clearTimeout(timer.current);
  }

  function leaveBar() {
    clearTimeout(timer.current);
    shown.current = false;
    setTip(null);
  }

  const active = TOOLS.find((t) => t.id === tip?.id);

  return (
    <div ref={bar} className="relative" onMouseLeave={leaveBar}>
      {tip && active && (
        <div
          role="tooltip"
          className="pointer-events-none absolute bottom-[calc(100%+8px)] z-10 flex -translate-x-1/2 items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs leading-[normal] font-medium whitespace-nowrap text-[#fdfdfb]"
          style={{
            left: tip.x,
            background: "linear-gradient(to bottom, #4a4a46, #151513)",
            boxShadow: "0 6px 14px -2px rgba(0,0,0,0.22), 0 1px 3px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
          }}
        >
          {active.label}
          <span className="text-[#b9b9af]">{active.key}</span>
        </div>
      )}

      <div
        role="toolbar"
        aria-label="Tools"
        className="flex items-center gap-0.5 rounded-2xl border-[0.5px] border-[#e4e4e4] bg-[#f1f1ec] p-1.5 shadow-[0_1px_1px_rgba(0,0,0,0.08)]"
      >
        {TOOLS.map(({ id, label, Icon, dividerBefore }) => {
          const isSelected = selected === id;
          return (
            <Fragment key={id}>
              {dividerBefore && <span aria-hidden className="mx-1 h-5 w-px bg-[#dcdcd4]" />}
              <button
                type="button"
                aria-label={label}
                aria-pressed={isSelected}
                onClick={() => setSelected(id)}
                onMouseEnter={(e) => enter(id, e.currentTarget)}
                onFocus={(e) => enter(id, e.currentTarget)}
                onMouseLeave={leaveTool}
                onBlur={leaveBar}
                className={`flex size-[34px] cursor-pointer items-center justify-center rounded-[10px] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-black/20 ${
                  isSelected ? "bg-white text-[#2f2f2c] shadow-[0_1px_1px_rgba(0,0,0,0.08)]" : "text-[#2f2f2c] hover:bg-white"
                }`}
              >
                <Icon size={18} strokeWidth={1.5} />
              </button>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
