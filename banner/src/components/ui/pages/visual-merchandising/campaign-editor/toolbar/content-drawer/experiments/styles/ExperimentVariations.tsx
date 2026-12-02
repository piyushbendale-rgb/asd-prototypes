import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Section = styled(Box)({
    padding: '16px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    button: {
        margin: '4px auto',
        display: 'flex'
    }
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    paddingBottom: '8px',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '13px',
    fontWeight: '400',
    whiteSpace: 'normal',
    paddingBottom: '16px',
    color: theme.palette.athos.custom02,
});

export const VariationsContainer = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '8px 0px',
    flexDirection: 'column',
});

export const VariationsLimit = styled(Box)({
    width: '100%',
    fontSize: '12px',
    fontWeight: '400',
    margin: '16px 0 0 0',
    padding: '12px 22px',
    background: '#FFF4E5',
    color: theme.palette.athos.custom02
});

export const VariationItem = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'active' && prop !== 'locked'
    }
)<
    {
        active: boolean;
        locked: boolean;
    }
>(
    (
        {
            active,
            locked
        }
    ) => (
        {
            gap: '8px',
            width: '100%',
            height: '40px',
            padding: '6px',
            display: 'flex',
            borderRadius: '4px',
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'stretch',
            justifyContent: 'space-between',
            cursor: locked ? 'default' : 'pointer',
            border: active ? `1px solid ${theme.palette.athos.custom03}` : `1px solid ${theme.palette.athos.custom08}`,
            background: active ? '#E5F1FF' : `${theme.palette.primary.contrastText}`,
            '& .MuiInputBase-root': {
                width: '100%',
                height: '26px',
                marginLeft: '8px',
                'fieldset': {
                    border: `1px solid ${theme.palette.black.light4}`
                }
            },
            'p': {
                fontSize: '12px',
                fontWeight: '400',
                color: theme.palette.athos.custom02
            },
            'div:nth-of-type(2)': {
                justifySelf: 'flex-end',
            },
        }
    )
);

export const Label = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    button: {
        margin: '0 !important'
    },
    'svg': {
        width: '16px',
        height: '16px',
    },
    'p': {
        marginLeft: '10px'
    },
    '& > :first-of-type svg': {
        color: theme.palette.primary.main,
    },
    '& > :nth-of-type(2) svg': {
        color: theme.palette.dev.custom03,
    },
});
