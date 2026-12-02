import styled from '@emotion/styled';
import { alpha } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const SectionContent = styled(Box)({
    gap: '8px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&& .MuiFormControlLabel-label': {
        fontSize: '14px',
        fontWeight: '600',
        color: theme.palette.black.light,
    },
    button: {
        paddingLeft: '16px',
        paddingRight: '16px'
    }
});

export const Section = styled(Box)({
    width: '100%',
    display: 'flex',
    padding: '16px',
    alignItems: 'baseline',
    flexDirection: 'column',
    justifyContent: 'space-between',
    svg: {
        width: '16px',
        height: '16px',
    },
});

export const Container = styled(Box)({
    gap: '8px',
    zIndex: '1',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: theme.palette.primary.contrastText
});

export const NoteBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'isError',
    }
)<
    {
        isError?: boolean
    }
>(
    (
        {
            isError
        }
    ) => (
        {
            gap: '8px',
            width: '100%',
            borderRadius: '4px',
            marginBottom: '10px',
            padding: '12px 22px',
            alignSelf: 'stretch',
            display: 'inline-flex',
            alignItems: 'flex-start',
            backgroundColor: isError ? alpha(theme.palette.red.dark2, 0.08) : theme.palette.dev.custom05,
            p: {
                fontWeight: 400,
                fontSize: '12px',
                lineHeight: '18px',
                whiteSpace: 'normal',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                color: isError ? theme.palette.athos.custom02 : theme.palette.athos.custom02,
            },
            svg: {
                width: '16px',
                height: '16px',
                cursor: 'pointer',
            },
            a: {
                color: theme.palette.athos.custom03,
                div: {
                    display: 'inline'
                }
            },
        }
    )
);

export const Or = styled(Typography)({
    padding: '4px 8px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '22px',
    borderRadius: '4px',
    marginBottom: '20px',
    marginTop: '10px',
    width: 'max-content',
    whiteSpace: 'normal',
    textTransform: 'uppercase',
    color: theme.palette.primary.main,
    background: theme.palette.athos.custom08,
});
