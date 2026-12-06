import { type PropsWithChildren, type ReactElement } from "react";
import { cssComponent } from "@csscomponents/csscomponents";
import styles from './Backdrop.module.css';


const StyledBackdrop = cssComponent('div', styles.backdrop, {
    _zIndex: '--zIndex',
    $open: styles.backdropOpen,
});

export function Backdrop({
    open,
    zIndex = 999999,
    children,
}: PropsWithChildren<{
    open: boolean;
    zIndex?: number;
}>): ReactElement {
    return (
        <StyledBackdrop
            _zIndex={zIndex}
            $open={open}
        >
            {children}
        </StyledBackdrop>
    )
}

