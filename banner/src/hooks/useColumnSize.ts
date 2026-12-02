import { useCallback } from 'react';
import { useAppConfig } from '@/store';
import { appLayout, tableLayout } from '@/store/app-config/slice';

const useColumnSize = (reducedWidth = 0, overridden_xga_width = 0, customFixedTableWidthBelowMinScreenSize = 0) => {
    const { screenSize, featureLayoutScreenSize } = useAppConfig();
    const getColumnSize = useCallback((columnSizeRatio = 1, extraReducedWidth = 0) => {
        const widthReduction = reducedWidth + extraReducedWidth + tableLayout.EMPTY_CELL_WIDTH + tableLayout.TABLE_PADDING;
        return screenSize.width > (overridden_xga_width || appLayout.STANDARD_XGA_WIDTH)
            ? (featureLayoutScreenSize.width - widthReduction) * columnSizeRatio
            : ((customFixedTableWidthBelowMinScreenSize || appLayout.FIXED_TABLE_WIDTH_BELOW_MIN_SCREEN_SIZE) - widthReduction) * columnSizeRatio;
    }, [screenSize.width, featureLayoutScreenSize, reducedWidth, customFixedTableWidthBelowMinScreenSize, overridden_xga_width]);
    return getColumnSize;
};
export default useColumnSize;
