"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { LogoutButton } from "@/components/shop/logout-button";
import { HeaderControls } from "@/components/shop/header-controls";

export function ProfileMenu({ customerName, contactName }: { customerName: string; contactName: string }) {
  const [open, setOpen] = useState(false);
  const [controlsTarget, setControlsTarget] = useState<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const initials = contactName.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => Array.from(part)[0]).join("").toLocaleUpperCase("bg-BG");

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative flex min-w-0 items-center"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.target instanceof Element && event.target.closest("dialog")) return;
        if (event.key === "Escape" && open) {
          event.preventDefault();
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <HeaderControls menuTarget={controlsTarget} />
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Профил: ${contactName}`}
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 max-w-full items-center gap-2 rounded-full px-2 text-caption font-medium transition-colors hover:bg-surface-2 sm:text-body md:h-10"
      >
        <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-caption font-bold text-accent-text">{initials}</span>
        <span className="hidden max-w-64 truncate md:block" title={contactName}>{contactName}</span>
        <ChevronDown aria-hidden="true" className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        role="region"
        aria-label="Профил"
        className="absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-3rem)] rounded-lg border border-border bg-surface p-2 text-text shadow-card max-sm:max-h-[calc(100dvh-6rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] max-sm:overflow-y-auto max-sm:overscroll-contain"
      >
        <dl className="space-y-3 px-3 py-2 text-caption">
          <div>
            <dt className="text-xs text-dim">Потребител</dt>
            <dd className="mt-1 break-words font-medium">{contactName}</dd>
          </div>
          <div>
            <dt className="text-xs text-dim">Клиент</dt>
            <dd className="mt-1 break-words font-medium">{customerName}</dd>
          </div>
        </dl>
        <div ref={setControlsTarget} className="sm:hidden" />
        <hr className="my-2 border-border" />
        <LogoutButton inMenu />
      </div>
    </div>
  );
}
