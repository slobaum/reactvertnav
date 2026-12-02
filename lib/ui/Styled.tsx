import { forwardRef, useCallback, useEffect, useRef, type ComponentPropsWithoutRef, type ElementType } from "react";

type StylableTagMap = SVGElementTagNameMap & HTMLElementTagNameMap;
type StylableTagName = keyof StylableTagMap;

const useSetCssVar = (
    ref: { readonly current: ElementCSSInlineStyle | null }
) => useCallback((changes: Record<string, string>) => {
    Object.entries(changes).forEach(([variable, value]) => {
        ref.current?.style.setProperty(variable, value);
    });
// oxlint-disable-next-line react/exhaustive-deps - style exists on a ref and should not count
}, []);

export function createStyled<
    const Vars extends `_${string}`[],
    TagName extends StylableTagName,
>(
    tagName: TagName,
    className: string,
) {
    type Node = StylableTagMap[TagName];
    type Props = ComponentPropsWithoutRef<TagName> & {
        [Key in Vars[number]]: string | number;
    };

    return forwardRef<Node, Props>(function Styled(
        props,
        externalRef
    ) {
        const ref = useRef<Node>(null);
        const setCssVar = useSetCssVar(ref);

        const mergedRef = useCallback(
            (node: Node | null) => {
                ref.current = node;

                if (typeof externalRef === 'function') {
                    externalRef(node);
                } else if (externalRef) {
                    externalRef.current = node;
                }
            },
            [externalRef]
        );

        const cssVars: Record<string, string> = {};
        const restProps: Record<string, unknown> = {};

        for (const [key, value] of Object.entries(props)) {
            if (key[0] === '_') {
                cssVars['--' + key.slice(1)] = String(value);
            } else {
                restProps[key] = value;
            }
        }

        useEffect(() => {
            setCssVar(cssVars);
        });

        const Tag = tagName as ElementType;

        return (
            <Tag
                {...restProps}
                className={className}
                ref={mergedRef}
            />
        )
    });
}

