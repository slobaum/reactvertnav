import { type PropsWithChildren, type ReactElement } from "react";
import styles from './Backdrop.module.css';
import { cssVarProps } from "../cssVarProps";

const StyledBackdrop = cssVarProps('div', styles.backdrop, {
    _right: '--right',
    _bottom: '--bottom',
    _opacity: '--opacity',
    _zIndex: '--zIndex',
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
            _right={open ? '0' : '101%'}
            _bottom={open ? '0' : '101%'}
            _opacity={open ? '1' : '0'}
            _zIndex={String(zIndex)}
        >
            {children}
        </StyledBackdrop>
    )
}

