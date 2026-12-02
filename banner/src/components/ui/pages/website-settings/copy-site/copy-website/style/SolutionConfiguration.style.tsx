import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const Container = styled(Box)({
    maxWidth: '920px',
    margin: '0 auto'
});

export const TitleBox = styled(Box)({
    marginBottom: '8px',
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const CardTitle = styled(Box)({
    display: 'flex',
    padding: '8px 16px',
    marginBottom: '8px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > div': {
        '& > p:nth-of-type(1)': {
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '20px',
            color: theme.palette.athos.main,
        },
        '& > p:nth-of-type(2)': {
            fontSize: '12px',
            fontWeight: '400',
            lineHeight: '150%',
            color: theme.palette.athos.custom03
        }
    },
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%',
        color: theme.palette.athos.custom03
    }
});

export const WebsiteInfo = styled(Box)({
    maxWidth: '100%',
    borderRadius: '4px',
    margin: '0 0 20px 0',
    border: `1px solid ${theme.palette.athos.custom08}`,
});

export const Content = styled(Box)({
    gap: '20px',
    padding: '16px',
    display: 'flex',
    flexWrap: 'wrap',
});

export const Item = styled(Box)({
    width: '31%',
    '& > p:nth-of-type(1)': {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '150%',
        textTransform: 'uppercase',
        color: theme.palette.athos.custom13
    },
    '& > p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%',
        color: theme.palette.athos.custom02
    }
});

export const SubSection = styled(Box)({
    gap: '10px',
    display: 'flex',
    flexWrap: 'wrap',
    margin: '8px 14px',
});

export const FieldBox = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'checked',

}
)<
    {
        checked?: boolean
    }
>((
    {
        checked = false
    }
) => (
    {
        width: '49%',
        display: 'flex',
        minHeight: '40px',
        alignSelf: 'stretch',
        alignItems: 'center',
        padding: '0 8px 0 4px',
        ...(checked
            ? {
                borderRadius: '4px',
                background: theme.palette.dev.custom05,
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
            }
        ),
        '&:hover': {
            cursor: 'pointer',
            background: theme.palette.dev.custom05
        },
    }
));

export const FieldBoxLabel = styled(Typography)({
    flexGrow: 1,
    display: 'flex',
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '150%',
    textTransform: 'capitalize',
    justifyContent: 'space-between',
    color: theme.palette.athos.main
});

export const MandatoryTypo = styled(Typography)({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '150%',
    textTransform: 'capitalize',
    color: theme.palette.athos.main
});

export const InputLabel = styled(Typography)({
    display: 'flex',
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '150%',
    marginBottom: '4px',
    alignItems: 'center',
});

export const FormControl = styled(MuiFormControl)({
    width: '48%',
    marginBottom: '8px',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.athos.custom02,
    },
    '& .MuiFormHelperText-root': {
        marginTop: 0,
    }
});
