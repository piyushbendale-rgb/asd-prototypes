import styled from '@emotion/styled';
import { alpha } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    marginTop: '20px'
});

export const Section = styled(Box)({
    padding: '16px',
    color: theme.palette.primary.main,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& .MuiFormControlLabel-root': {
        padding: '0px 16px'
    },
    '& .MuiCheckbox-root': {
        marginRight: '10px'
    },
});

export const SectionHead = styled(Box)({
    '& p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '150%',
        paddingBottom: '8px',
        whiteSpace: 'normal',
        color: theme.palette.primary.main
    },
    '& p:nth-of-type(2)': {
        whiteSpace: 'normal',
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '150%',
        color: theme.palette.athos.custom02
    }
});


export const DateTimeContainer = styled(Box)({
    display: 'block',
    padding: '16px 0 0 0',
    '& .MuiTextField-root': {
        display: 'block',
    },
    '&&& .MuiOutlinedInput-root': {
        maxWidth: '100%',
    },
    p: {
        fontSize: '12px',
        fontWeight: '400',
        margin: '8px 0px',
        textAlign: 'center',
        whiteSpace: 'break-spaces',
        color: theme.palette.athos.custom02
    }
});

export const NoteBox = styled(Box)<{}>(({ }) => (
    {
        margin: '16px 0',
        gap: '8px',
        width: '100%',
        borderRadius: '4px',
        marginBottom: '10px',
        padding: '12px 22px',
        alignSelf: 'stretch',
        display: 'inline-flex',
        alignItems: 'flex-start',
        backgroundColor: alpha(theme.palette.red.dark2, 0.08),
        p: {
            fontWeight: 400,
            fontSize: '12px',
            lineHeight: '18px',
            whiteSpace: 'normal',
            wordBreak: 'break-word',
            overflowWrap: 'break-word',
            color: theme.palette.athos.custom02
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
