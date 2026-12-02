import { FixedSizeList } from 'react-window';
import React, { createContext, forwardRef, useContext } from 'react';

// TODO: Check if a common web site list box component can be used and we can call it from all places while having the ability to adjust the styling
const OuterElementContext = createContext({});
const OuterElementType = forwardRef<HTMLDivElement>((props, ref) => {
    const outerProps = useContext(OuterElementContext);
    return <div ref={ref} {...props} {...outerProps} />;
});

OuterElementType.displayName = 'OuterElementType';

const LISTBOX_PADDING = 8;

const ChooseWebsiteListBox = forwardRef<
    HTMLDivElement, React.HTMLAttributes<HTMLElement>
>
    (
        function ListboxComponent(props, _ref) {
            const { children, ...other } = props;
            const itemData = React.Children.toArray(children);
            const itemCount = itemData.length;
            const itemSize = 48;
            const height = Math.min(8, itemCount) * itemSize + 2 * LISTBOX_PADDING;

            return (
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
                        {({ index, style }) => {
                            const item = itemData[index] as React.ReactElement<{ style?: React.CSSProperties }>;
                            return React.cloneElement(item, {
                                style: {
                                    ...item.props.style,
                                    ...style,
                                    top: (style.top as number) + LISTBOX_PADDING,
                                },
                            });
                        }}
                    </FixedSizeList>
                </OuterElementContext.Provider>
            );
        }
    );

export default ChooseWebsiteListBox;
