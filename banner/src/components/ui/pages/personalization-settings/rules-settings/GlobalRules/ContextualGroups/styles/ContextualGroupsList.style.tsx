import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';

export const FlexContainer = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const RulesContainer = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '16px',
    flexWrap: 'wrap',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-start',
    background: theme.palette.deepPurple.accent1,
});

export const GroupContainer = styled(Box)({
    padding: '8px',
    borderRadius: '8px',
    background: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '400',
        color: theme.palette.athos.custom02
    }
});

export const GroupChip = styled(Box)({
    padding: '4px 8px',
    borderRadius: '4px',
    background: theme.palette.deepPurple.accent1,
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > p:nth-of-type(1)': {
        fontSize: '12px',
        fontWeight: '400',
        color: theme.palette.athos.main
    }
});

export const RulesGroupsContainer = styled(Box)({
    marginTop: '12px',
    borderRadius: '8px',
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > div:nth-of-type(1)': {
        '& > p:nth-of-type(1)': {
            fontSize: '14px',
            fontWeight: '500',
            padding: '8px 16px',
            color: theme.palette.athos.custom02
        }
    }
});

export const StyledChip = styled(Chip)({
    fontSize: '14px',
    borderRadius: '4px',
    padding: '12px 6px',
    border: '1px solid #D2DEEB',
    justifyContent: 'space-between',
    color: theme.palette.athos.custom02,
    background: theme.palette.primary.contrastText,
    '&& svg': {
        fontSize: '14px',
        fill: theme.palette.athos.main
    },
    '&& svg[data-testid="CloseIcon"]': {
        width: '15px',
        height: '15px',
    }
});

export const ChipBox = styled(Box)({
    gap: '4px',
    display: 'flex',
    alignItems: 'center'
});

export const GroupBox = styled(Box)({
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        padding: '16px',
        color: theme.palette.athos.custom02,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    },
    '& > div:nth-of-type(1)': {
        gap: '8px',
        display: 'flex',
        padding: '16px',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'flex-start'
    }
});
