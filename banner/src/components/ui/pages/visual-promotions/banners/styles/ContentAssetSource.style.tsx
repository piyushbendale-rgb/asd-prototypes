import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SourceBox = styled(Box)({
    marginBottom: '16px',
});

// The linked asset: thumbnail, "From Assets" and its name, then Change and Unlink.
export const LinkedAsset = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '8px 8px 8px 12px',
    borderRadius: '4px',
    alignItems: 'center',
    backgroundColor: theme.palette.greyColor.light4,
    border: `1px solid ${theme.palette.athos.custom08}`,
});

export const LinkedText = styled(Box)({
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    '& > span': {
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
    },
    '& > span:first-of-type': {
        fontSize: '12px',
        lineHeight: '18px',
        color: theme.palette.athos.custom02,
    },
    '& > span + span': {
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },
});

export const LinkedActions = styled(Box)({
    gap: '4px',
    display: 'flex',
    flexShrink: 0,
});
