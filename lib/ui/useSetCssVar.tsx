import { useCallback, type RefObject } from "react";

export const useSetCssVar = (
    ref: RefObject<HTMLDivElement | null>
) => useCallback((changes: Record<string, string>) => {
    Object.entries(changes).forEach(([variable, value]) => {
        ref.current?.style.setProperty(variable, value);
    });
// oxlint-disable-next-line react/exhaustive-deps - style exists on a ref and should not count
}, []);

