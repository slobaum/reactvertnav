import { type PropsWithChildren, type ReactElement } from "react";
import styles from './Backdrop.module.css';
import { createStyled } from "../Styled";

const StyledBackdrop = createStyled('div', styles.backdrop);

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
            $right={open ? '0' : '101%'}
            $bottom={open ? '0' : '101%'}
            $opacity={open ? '1' : '0'}
            $zIndex={String(zIndex)}
        >
            {children}
        </StyledBackdrop>
    )
}

