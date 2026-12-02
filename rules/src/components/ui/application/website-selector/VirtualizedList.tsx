import { VariableSizeList } from 'react-window';
import { RootState, useAppSelector } from '@/store';
import React, { forwardRef, HTMLAttributes, ReactElement, useEffect } from 'react';
import RenderOptions from '@/components/ui/application/website-selector/RenderOptions';
import useResetCache from '@/components/ui/application/website-selector/useResetCache';
import { OuterElementType, OuterElementContext } from '@/components/ui/application/website-selector/OuterElementType';

const VirtualizedList = forwardRef
  <
    HTMLDivElement,
    HTMLAttributes<HTMLElement>
  >
  (
    function ListboxComponent(props, ref) {
      const { children, ...other } = props;
      const itemData: ReactElement[] = [];
      
	    const { keyword } = useAppSelector((state: RootState) => state.websitesState);

      (children as ReactElement[]).forEach(
        (item: ReactElement & { children?: ReactElement[] }) => {
          itemData.push(item);
          itemData.push(...(item.children || []));
        }
      );

      const itemCount = itemData.length;
      const itemSize = 38;

      const getChildSize = (child: ReactElement) => {
        if (child.hasOwnProperty('group')) return 48;
        return itemSize;
      };

      const getHeight = () => {
        if (itemCount > 8) return 8 * itemSize;
        return itemData.map(getChildSize).reduce((a, b) => a + b, 0);
      };
      
      useEffect(() => {
        const listScroll = document.querySelector('.MuiAutocomplete-listbox');
        if(listScroll) listScroll.scrollTo(0, 0);
      }, [keyword]);

      const gridRef = useResetCache(itemCount);
      return (
        <div ref={ref}>
          <OuterElementContext.Provider value={other}>
            <VariableSizeList
              itemData={itemData}
              height={getHeight() + 2 * 8}
              width="100%"
              ref={gridRef}
              outerElementType={OuterElementType}
              innerElementType="ul"
              overscanCount={5}
              itemCount={itemCount}
              itemSize={(index) => {
                const child = itemData[index];
                return getChildSize(child);
              }}
            >
              {RenderOptions}
            </VariableSizeList>
          </OuterElementContext.Provider>
        </div>
      );
    });

export default VirtualizedList;
