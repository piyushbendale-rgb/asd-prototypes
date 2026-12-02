import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';

export const Container = styled(Box)({
    width: '100%',
    margin: '15px 24px',
    borderRadius: '4px',
    border: '1px solid ' + theme.palette.athos.custom07
});

export const Header = styled(Box)({
    flex: '1 0 0',
    display: 'flex',
    fontSize: '14px',
    fontWeight: '500',
    padding: '8px 16px',
    flexDirection: 'row',
    alignSelf: 'stretch',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    color: theme.palette.primary.main,
});

export const CSVHeader = styled(Box)({
    flex: '1 0 0',
    display: 'flex',
    fontSize: '14px',
    fontWeight: '500',
    padding: '8px 16px',
    flexDirection: 'row',
    alignSelf: 'stretch',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    color: theme.palette.primary.main,
    borderTop: '1px solid ' + theme.palette.athos.custom07
});

export const ConfigurationBox = styled(Box)({
    display: 'flex',
    flexDirection: 'row',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    '> div': {
        padding: '0px 24px',
    },
    'p': {
        fontSize: '14px',
        fontWeight: '500',
        color: theme.palette.primary.main,
    }
});

export const CSVConfigurationBox = styled(Box)({
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    'p': {
        fontSize: '14px',
        fontWeight: '500',
        color: theme.palette.primary.main
    },
    'button': {
        color: theme.palette.athos.custom03
    }
});

export const StatusChip = styled(Chip)({
    display: 'flex',
    flexDirection: 'row-reverse',
    '&&.MuiChip-root': {
        borderRadius: '4px',
        padding: '0px 4px',
    },
    '&&&.MuiChip-filledSuccess': {
        color: theme.palette.primary.contrastText,
        background: theme.palette.athos.custom03
    },
    '&&&.MuiChip-filledWarning': {
        color: theme.palette.primary.main,
        background: theme.palette.amber.light4
    },
    '&&&.MuiChip-filledError': {
        color: theme.palette.primary.contrastText,
        background: theme.palette.red.dark2
    },
    '&&&.MuiChip-filledInfo': {
        color: 'rgba(0, 0, 0, 0.57)', //TODO: Color not available in palette
        background: '#DADADA' //TODO: Color not available in palette
    }
});

export const WebsitesContent = styled(Box)({
    display: 'block',
    '& > p': {
        width: '100%',
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '28px',
        padding: '8px 12px',
        color: theme.palette.athos.custom02,
        borderTop: '1px solid ' + theme.palette.athos.custom07,
        borderBottom: '1px solid ' + theme.palette.athos.custom07
    },
    ' > div': {
        padding: '0px 8px',
    }
});

export const WebsitesList = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isRestricted'
})<
    {
        isRestricted: boolean;
    }
>((
    {
        isRestricted
    }
) => (
    {
        width: '100%',
        padding: '10px',
        display: 'flex',
        minHeight: '40px',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: isRestricted ? '#E8F1FE' : theme.palette.red.contrastText, //TODO: Color not in pallette
        '&:hover, &:nth-of-type(even):hover': {
            background: '#E8F1FE' //TODO: Color not in pallette
        },
        '& p': {
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '150%',
            color: isRestricted ? ' rgba(0, 0, 0, 0.42)' : '#737670' //TODO: Color not in pallette
        },
        '&:nth-of-type(even)': {
            background: isRestricted ? '#E8F1FE' : theme.palette.dev.custom05 //TODO: Color not in pallette
        },
    }
));
