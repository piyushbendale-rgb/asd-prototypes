import theme from '@/components/theme';
import { Box, styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)<{}>(({ }) => (
    {
        display: 'flex',
        padding: '16px',
        alignItems: 'baseline',
        flexDirection: 'column',
        '& .MuiSelect-select': {
            width: '162px'
        },
        '& .MuiInputBase-root': {
            height: '40px',
            fontSize: '14px',
            marginTop: '32px',
            paddingRight: '8px',
            color: theme.palette.greyColor.dark2,
            svg: {
                cursor: 'pointer'
            }
        },
        '&&& input': {
            padding: '3px 0px 3px 8px',
        },
        '&&& .MuiOutlinedInput-root:not(.MuiInputBase-multiline)': {
            height: '38px',
            padding: '0 5px',
            margin: '0'
        },
        button: {
            margin: '0 auto'
        }
    }
)
);

export const SectionTitle = styled(Typography)({
    fontSize: '16px',
    fontWeight: '500',
    color: theme.palette.primary.main,
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '12px',
    fontWeight: '400',
    whiteSpace: 'normal',
    padding: '0 0 8px 0',
    color: theme.palette.athos.custom02,
});

export const Note = styled(Box)({
    gap: '6px',
    width: '100%',
    marginTop: '10px',
    padding: '12px 32px',
    height: 'max-content',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    background: '#FFF3E0', // TODO:Color not available in pallette
    '& span': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.primary.main,
    },
    '& p': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        whiteSpace: 'normal',
        color: theme.palette.black.dark5
    }
});

export const ButtonContainer = styled(Box)({
    width: '100%',
    minHeight: '28px',
    textAlign: 'center',
    margin: '16px auto 0 auto'
});

