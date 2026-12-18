import { useCallback, useEffect, useState } from "react";
import {
  getDisabledItems,
  setDisabledItems,
  type TrainingModeKey,
} from "./storage";

export function useDisabledItems(
  mode: TrainingModeKey,
  allIds: readonly string[],
) {
  const [disabledIds, setDisabledIds] = useState<ReadonlySet<string>>(() => {
    const stored = getDisabledItems(mode);
    const validIds = new Set(allIds);
    const next = new Set(stored.filter(id => validIds.has(id)));
    // Never start with every item disabled.
    if (next.size >= allIds.length) return new Set();
    return next;
  });

  useEffect(() => {
    setDisabledItems(mode, [...disabledIds]);
  }, [mode, disabledIds]);

  const toggleDisabled = useCallback(
    (id: string) => {
      setDisabledIds(prev => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          // Keep at least one item enabled.
          if (next.size >= allIds.length - 1) return prev;
          next.add(id);
        }
        return next;
      });
    },
    [allIds],
  );

  return { disabledIds, toggleDisabled };
}
