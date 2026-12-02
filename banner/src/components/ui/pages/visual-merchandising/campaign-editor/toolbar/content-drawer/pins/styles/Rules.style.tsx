import theme from '@/components/theme';
import { styled, Chip as MuiChip } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const NoDataConatiner = styled(Box)({
    '& > div': {
        width: '140px',
        height: '34px'
    }
});

export const Chip = styled(MuiChip)({
    fontSize: '12px',
    fontWeight: '500',
    padding: '2px 8px',
    borderRadius: '4px',
    height: '24px !important',
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    svg: {
        fill: theme.palette.primary.contrastText
    }
});

export const ChipContainer = styled(Box)({
    display: 'block'
});

export const RulesContainer = styled(Box)({
    padding: '10px 8px',
    borderRadius: '4px',
    background: theme.palette.primary.contrastText,
    border: '1px solid ' + theme.palette.greyColor.light2
});

export const ChipWrapper = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '8px',
    position: 'relative',
});

export const Title = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    '&& p': {
        flex: 1,
        fontWeight: 400,
        fontSize: '12px',
        whiteSpace: 'wrap',
        lineHeight: '20px',
        wordWrap: 'break-word',
        color: theme.palette.athos.custom02,
    },
    'button': {
        paddingLeft: '10px',
        paddingRight: '10px',
    }
});
