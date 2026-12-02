import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';

export const TieBreakingHeader = styled(Box)({
    gap: '4px',
    padding: '8px',
    display: 'flex',
    marginBottom: '8px',
    alignItems: 'center',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const NoDataContainer = styled(Box)({
    padding: '0 16px',
    marginTop: '6px',
    '&&&& p': {
        width: 'auto'
    },
    '& > div': {
        height: '40px',
        display: 'flex',
        marginBottom: '8px',
        alignItems: 'center',
        justifyContent: 'center'
    },
});

export const ErrorText = styled(Typography)({
    '&&': {
        display: 'flex',
        fontSize: '12px',
        marginBottom: '6px',
        textAlign: 'center',
        justifyContent: 'center',
        color: theme.palette.red.dark2
    }
});
export const BeaconBoostMenuContent = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const BeaconBoostMenuLabel = styled(Typography)({
    fontSize: '14px',
    lineHeight: '24px',
    fontWeight: '400px',
    color: theme.palette.purple.dark
});

export const BoostMenuLabel = styled(Typography)({
    fontSize: '14px',
    lineHeight: '24px',
    fontWeight: '400px'
});

export const BeaconBoostBadge = styled(Box)({
    gap: '4px',
    width: '54px',
    lineHeight: 1,
    height: '18px',
    display: 'flex',
    fontWeight: 600,
    fontSize: '11px',
    padding: '2px 8px',
    borderRadius: '4px',
    alignItems: 'center',
    background: theme.palette.purple.dark,
    color: theme.palette.primary.contrastText,
    svg: {
        width: '12px',
        height: '12px',
        color: theme.palette.primary.contrastText
    }
});

export const ButtonTitleLabel = styled(Typography)({
    textAlign: 'center',
    color: theme.palette.athos.custom03
});

export const BoostSelect = styled(StandardSelect)({
    margin: '8px 0px',
    '& .MuiOutlinedInput-notchedOutline': {
        fontSize: '16px',
        borderRadius: '6px',
        borderColor: theme.palette.athos.custom03
    },
    '&&': {
        height: '30px'
    },
    '& .MuiSelect-select': {
        paddingTop: '4px',
        paddingBottom: '4px'
    },
});

export const BoostSelectLabelBox = styled(Box)({
    gap: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    svg: {
        color: theme.palette.athos.custom03
    }
});

export const DragDropBox = styled(Box)({
    padding: '0 16px',
});

export const BoostRulesContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'disabled',

    })<
        {
            disabled?: boolean,
        }
    >(
        (
            {
                disabled
            }
        ) => (
            {
                opacity: disabled ? 0.5 : 1,
                pointerEvents: disabled ? 'none' : 'auto',
            }
        )
    );

export const AddButtonBox = styled(Box)({
    padding: '0px 16px',
    'button': {
        margin: '6px 0px 8px 0px'
    },
});

export const BoostMenuItem = styled(MenuItem)({
    height: '48px'
});
