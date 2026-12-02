import theme from '@/components/theme';
import { styled } from '@mui/material';
import { BannerInlineSize, BannerPlacement } from '@/models/Banner';
import Box from '@/components/ui/common/elements/layout/Box';
import { Device } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';

// The store page: white on the grey preview panel. Desktop fills the panel's width; mobile is a 320px phone.
export const Page = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'device'
    }
)<{ device: Device }>(({ device }) => ({
    gap: '16px',
    display: 'flex',
    overflow: 'hidden',
    flexDirection: 'column',
    background: theme.palette.common.white,
    // Rows keep their size; on the phone the page runs off the bottom of the screen instead.
    '& > *': {
        flexShrink: 0,
    },
    ...(device === 'mobile'
        ? {
            width: '320px',
            // A phone screen's worth; the rest of the page is cut off.
            height: '600px',
            margin: '0 auto',
            padding: '16px 12px 24px',
            borderRadius: '24px',
            border: `8px solid ${theme.palette.athos.main}`,
        }
        : {
            width: '100%',
            padding: '16px 20px 24px',
            borderRadius: '4px',
            border: `1px solid ${theme.palette.athos.custom08}`,
        }),
}));

export const StoreBar = styled(Box)({
    gap: '16px',
    display: 'flex',
    alignItems: 'center',
    paddingBottom: '12px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

export const StoreTitle = styled(Box)({
    gap: '8px',
    display: 'flex',
    flexDirection: 'column',
});

export const PageBody = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'device'
    }
)<{ device: Device }>(({ device }) => ({
    gap: device === 'mobile' ? '16px' : '20px',
    display: 'flex',
    alignItems: 'flex-start',
    flexDirection: device === 'mobile' ? 'column' : 'row',
}));

export const Sidebar = styled(Box)({
    gap: '20px',
    flexShrink: 0,
    width: '160px',
    display: 'flex',
    flexDirection: 'column',
});

export const Facet = styled(Box)({
    gap: '8px',
    display: 'flex',
    flexDirection: 'column',
});

export const Results = styled(Box)({
    flex: 1,
    minWidth: 0,
    width: '100%',
});

export const GRID_COLUMNS: Record<Device, number> = { desktop: 4, mobile: 2 };

export const Grid = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'device'
    }
)<{ device: Device }>(({ device }) => ({
    gap: device === 'mobile' ? '12px' : '16px',
    display: 'grid',
    gridTemplateColumns: `repeat(${GRID_COLUMNS[device]}, minmax(0, 1fr))`,
    // Products fill the gaps an Inline banner leaves.
    gridAutoFlow: 'dense',
}));

export const ProductCard = styled(Box)({
    gap: '8px',
    display: 'flex',
    flexDirection: 'column',
});

// How much room each placement gets on the page.
const SLOT_HEIGHT: Record<Device, Record<BannerPlacement, string>> = {
    desktop: { header: '140px', banner: '96px', left: '240px', inline: '100%', footer: '96px' },
    mobile: { header: '120px', banner: '80px', left: '96px', inline: '100%', footer: '80px' },
};

// The banner in its placement, outlined in athos blue with the placement's name on the outline.
export const Slot = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'placement' && prop !== 'device' && prop !== 'inlineSize'
    }
)<{ placement: BannerPlacement; device: Device; inlineSize: BannerInlineSize }>(({ placement, device, inlineSize }) => ({
    width: '100%',
    position: 'relative',
    borderRadius: '4px',
    height: SLOT_HEIGHT[device][placement],
    minHeight: placement === 'inline' ? (device === 'mobile' ? '120px' : '160px') : undefined,
    outline: `2px solid ${theme.palette.athos.custom03}`,
    outlineOffset: '2px',
    // Inline covers its columns × rows of product tiles; phones have only two columns.
    ...(placement === 'inline' ? {
        gridColumn: `span ${Math.min(inlineSize.columns, GRID_COLUMNS[device])}`,
        gridRow: `span ${inlineSize.rows}`,
    } : {}),
}));

export const SlotLabel = styled(Box)({
    top: '-12px',
    left: '8px',
    zIndex: 1,
    fontSize: '11px',
    fontWeight: 500,
    lineHeight: '18px',
    padding: '0 6px',
    borderRadius: '4px',
    position: 'absolute',
    color: theme.palette.common.white,
    background: theme.palette.athos.custom03,
});
