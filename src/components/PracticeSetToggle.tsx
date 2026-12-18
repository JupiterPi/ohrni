export interface PracticeSetItem {
  id: string;
  label: string;
  shortLabel: string;
}

interface Props {
  items: PracticeSetItem[];
  disabledIds: ReadonlySet<string>;
  onToggle: (id: string) => void;
  disabled?: boolean;
}

export function PracticeSetToggle({
  items,
  disabledIds,
  onToggle,
  disabled = false,
}: Props) {
  const enabledCount = items.length - disabledIds.size;

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 px-3 py-3 md:px-4 md:py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Practice set
        </h3>
        <span className="text-[0.7rem] text-slate-500">
          {enabledCount}/{items.length} enabled
        </span>
      </div>
      <p className="mt-1 text-[0.7rem] text-slate-500">
        {disabled
          ? "End the session to change which items can appear."
          : "Click an item to turn it off. Disabled items won't be asked or accepted as answers."}
      </p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {items.map(item => {
          const isDisabled = disabledIds.has(item.id);
          const isLastEnabled =
            !isDisabled && disabledIds.size >= items.length - 1;

          return (
            <button
              key={item.id}
              type="button"
              title={`${item.label} — ${
                isDisabled ? "click to enable" : "click to disable"
              }`}
              aria-pressed={!isDisabled}
              disabled={disabled || isLastEnabled}
              onClick={() => onToggle(item.id)}
              className={`rounded-full border px-2.5 py-1 text-[0.7rem] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/80 disabled:cursor-not-allowed ${
                isDisabled
                  ? "border-slate-800 bg-slate-950/40 text-slate-600 line-through"
                  : "border-emerald-400/50 bg-emerald-500/10 text-emerald-200 hover:border-emerald-300 hover:bg-emerald-500/20"
              } ${disabled ? "opacity-60" : ""}`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
