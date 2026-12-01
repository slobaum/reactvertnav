import { useEffect, useRef, type PropsWithChildren, type ReactElement, createElement } from "react";
import styles from './Backdrop.module.css';
import { useSetCssVar } from "../useSetCssVar";

export function createStyled<Vars extends string[]>(
    tagName: string,
    className: string,
) {
    type Props = PropsWithChildren<{
    } & { [Key in Vars[number]]: string }>;

    return function Styled({
        children,
        ...cssVars
    }: Props) {
        const ref = useRef<HTMLElement>(null);
        const setCssVar = useSetCssVar(ref);

        useEffect(() => {
            setCssVar(cssVars);
        });

        return createElement(
            tagName,
            { className, ref },
            children
        ); 
    };
}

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

