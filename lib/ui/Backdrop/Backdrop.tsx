import { useEffect, useRef, type PropsWithChildren, type ReactElement } from "react";
import styles from './Backdrop.module.css';
import { useSetCssVar } from "../useSetCssVar";

export function Backdrop({
    open,
    zIndex = 999999,
    children,
}: PropsWithChildren<{
    open: boolean;
    zIndex?: number;
}>): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    const setCssVar = useSetCssVar(ref);

    useEffect(() => {
        setCssVar({
            '--right': open ? '0' : '101%',
            '--bottom': open ? '0' : '101%',
            '--opacity': open ? '1' : '0',
            '--zIndex': String(zIndex),
        });
    }, [setCssVar, open, zIndex]);

    return (
        <div className={styles.backdrop} ref={ref}>
            {children}
        </div>
    );
}