import { FixedSizeList, ListChildComponentProps } from 'react-window';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import React, { createContext, forwardRef, useContext, useRef, useState } from 'react';

const OuterElementContext = createContext({});

const OuterElementType = forwardRef<HTMLDivElement>((props, ref) => {
    const outerProps = useContext(OuterElementContext);
    return <div ref={ref} {...props} {...outerProps} />;
});
OuterElementType.displayName = 'OuterElementType';

const LISTBOX_PADDING = 8;

/**
 * Recursively extracts and concatenates plain text content from a ReactNode.
 *
 * Purpose:
 * In cases where children passed to a component (like MUI Autocomplete options)
 * are complex JSX (e.g., including <Checkbox />, <Typography>, or fragments),
 * this function walks through the tree and collects only the string/number content.
 *
 * This is useful for things like:
 * - Generating tooltip titles from only the visible text
 * - Logging or filtering based on displayed labels
 * - Ignoring non-textual components like icons or inputs
 *
 * @param node - A ReactNode that may be a string, number, element, fragment, or array
 * @returns A string representing all textual content found inside the node
 */
const extractText = (node: React.ReactNode): string => {
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(extractText).join('');
    if (React.isValidElement<{ children?: React.ReactNode }>(node)) return extractText(node.props.children);
    return '';
};

const Row = ({ index, style, data }: ListChildComponentProps) => {
    const option = data[index];
    const labelText = extractText(option.props.children);
    const textRef = useRef<HTMLDivElement | null>(null);
    const [isTruncated, setIsTruncated] = useState(false);

    const handleMouseEnter = () => {
        const el = textRef.current;
        if (el) {
            const isOverflowing = el.scrollWidth > el.clientWidth;
            setIsTruncated(isOverflowing);
        }
    };

    return React.cloneElement(option, {
        style: {
            ...option.props.style,
            ...style,
            boxSizing: 'border-box',
            padding: '8px 12px',
        },
        children: (
            <Tooltip
                title={isTruncated ? labelText : ''}
                placement="right-end"
                enterDelay={800} // delay of 1s
                disableHoverListener={!isTruncated}
            >
                <div
                    ref={textRef}
                    onMouseEnter={handleMouseEnter}
                    style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                    }}
                >
                    {option.props.children}
                </div>
            </Tooltip>
        ),
    });
};

const VirtualizedList = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLElement>>(
    function ListboxComponent(props, ref) {
        const { children, ...other } = props;
        const itemData = React.Children.toArray(children);
        const itemCount = itemData.length;
        const itemSize = 40;
        const height = Math.min(8, itemCount) * itemSize + 2 * LISTBOX_PADDING;

        return (
            <div ref={ref}>
                <OuterElementContext.Provider value={other}>
                    <FixedSizeList
                        height={height}
                        width="100%"
                        itemSize={itemSize}
                        itemCount={itemCount}
                        itemData={itemData}
                        outerElementType={OuterElementType}
                        overscanCount={5}
                    >
                        {Row}
                    </FixedSizeList>
                </OuterElementContext.Provider>
            </div>
        );
    }
);

export default VirtualizedList;
