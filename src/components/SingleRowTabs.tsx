'use client';
import { useEffect, useState } from 'react';
import { MoreHorizontal, X } from 'lucide-react';

export type TabItem = {
  k: string;
  l: string;
  shortLabel?: string;
  count?: number;
};

export default function SingleRowTabs({
  items,
  value,
  onChange,
  ariaLabel,
  mobileVisible = 3,
  desktopVisible = 5,
  tone = 'primary',
}: {
  items: TabItem[];
  value: string;
  onChange: (k: string) => void;
  ariaLabel: string;
  mobileVisible?: number;
  desktopVisible?: number;
  tone?: 'primary' | 'secondary';
}) {
  const [open, setOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(mobileVisible);

  useEffect(() => {
    const sync = () => setVisibleCount(window.innerWidth >= 640 ? desktopVisible : mobileVisible);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [mobileVisible, desktopVisible]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const hasOverflow = items.length > visibleCount;
  const visible: TabItem[] = (() => {
    if (!hasOverflow) return items;
    const base = items.slice(0, visibleCount);
    if (!base.some((it) => it.k === value)) {
      const activeItem = items.find((it) => it.k === value);
      if (activeItem && visibleCount > 1) {
        base[visibleCount - 1] = activeItem;
      }
    }
    return base;
  })();

  const hiddenCount = Math.max(0, items.length - visible.length);

  const activeCls =
    tone === 'secondary'
      ? 'border-gold bg-gold font-medium text-pine'
      : 'border-pine bg-pine text-white dark:border-brass dark:bg-brass dark:text-pine';
  const idleCls =
    tone === 'secondary'
      ? 'border-line bg-sand/60 text-ink hover:border-gold'
      : 'border-line bg-surface text-ink hover:border-gold';

  return (
    <div className="relative">
      <div className="flex items-center gap-1.5 whitespace-nowrap" role="tablist" aria-label={ariaLabel}>
        {visible.map((t, idx) => {
          const active = value === t.k;
          return (
            <button
              key={t.k}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(t.k)}
              className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-full border px-3 py-1.5 text-xs transition-colors sm:min-h-[42px] sm:px-4 sm:text-sm ${
                idx === 0 ? 'shrink-0' : 'min-w-0'
              } ${active ? activeCls : idleCls}`}
            >
              <span className="truncate">{t.shortLabel ?? t.l}</span>
              {typeof t.count === 'number' && <span className="hidden text-[11px] opacity-70 sm:inline">({t.count})</span>}
            </button>
          );
        })}

        {hasOverflow && (
          <button
            type="button"
            aria-expanded={open}
            aria-haspopup="dialog"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-full border border-gold/50 bg-sand/70 px-3 py-1.5 text-xs font-medium text-ink transition hover:border-gold hover:bg-sand sm:min-h-[42px] sm:px-3.5 sm:text-sm"
          >
            <MoreHorizontal size={15} className="shrink-0 text-gold" />
            <span>المزيد</span>
            <span className="rounded-full bg-pine/10 px-1.5 py-0.5 text-[10px] font-semibold text-ink/80 dark:bg-white/15 dark:text-white">
              +{hiddenCount}
            </span>
          </button>
        )}
      </div>

      {open && (
        <>
          <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[1px]" onClick={() => setOpen(false)} />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            className="fadeup absolute start-0 top-full z-40 mt-2 w-full max-w-md rounded-3xl border border-line bg-surface p-4 shadow-2xl"
            style={{ animationDuration: '.2s' }}
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2.5">
              <p className="text-xs font-semibold text-gold">{ariaLabel}</p>
              <button
                type="button"
                aria-label="إغلاق القائمة"
                onClick={() => setOpen(false)}
                className="grid h-7 w-7 place-items-center rounded-full border border-line text-ink hover:border-gold"
              >
                <X size={14} />
              </button>
            </div>
            <div className="grid max-h-[60dvh] grid-cols-2 gap-2 overflow-y-auto">
              {items.map((t) => {
                const active = value === t.k;
                return (
                  <button
                    key={t.k}
                    type="button"
                    onClick={() => {
                      onChange(t.k);
                      setOpen(false);
                    }}
                    className={`flex min-h-[40px] items-center justify-between gap-1.5 rounded-xl border px-3 py-2 text-start text-xs leading-snug transition ${
                      active ? activeCls : 'border-line bg-bg text-ink hover:border-gold'
                    }`}
                  >
                    <span className="truncate font-medium">{t.l}</span>
                    {typeof t.count === 'number' && <span className="shrink-0 text-[10px] opacity-75">({t.count})</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
