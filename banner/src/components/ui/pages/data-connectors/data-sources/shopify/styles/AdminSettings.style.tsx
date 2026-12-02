import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const Section = styled(Box)({
    borderRadius: '4px',
    marginBottom: '16px',
    border: `1px solid ${theme.palette.athos.custom07}`
});

export const TitleBox = styled(Box)({
    gap: '10px',
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch'
});

export const Title = styled(Typography)({
    flexGrow: 1,
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main
});

export const CollapseButton = styled(IconButton)({
});

export const SubTitle = styled(Typography)({
    fontSize: '14px',
    maxWidth: '864px',
    fontWeight: '400',
    lineHeight: '22px',
    color: theme.palette.athos.custom02
});

export const HelperText = styled(Typography)({
    fontSize: '12px',
    fontWeight: '400',
    lineHeight: '14px',
    color: theme.palette.athos.custom01
});

export const SubSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked',
}
)<
    {
        shadow?: boolean,
        checked?: boolean
    }
>((
    {
        shadow = false,
        checked = false
    }
) => (
    {
        margin: '8px 20px',
        '& .MuiFormHelperText-root': {
            minHeight: 'auto'
        },
        '& .MuiOutlinedInput-root': {
            background: theme.palette.primary.contrastText
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom07}`
            })
            : {}
        )
    }
));

export const SubSectionSwatch = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked',
}
)<
    {
        shadow?: boolean,
        checked?: boolean
    }
>((
    {
        shadow = false,
        checked = false
    }
) => (
    {
        margin: 0,
        padding: '8px',
        borderBottom: `1px solid ${theme.palette.athos.custom07}`,
        '& .MuiFormHelperText-root': {
            minHeight: 'auto'
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom07}`
            })
            : {}
        )
    }
));

export const InputLabel = styled(Typography)({
    display: 'flex',
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '150%',
    marginBottom: '4px',
    alignItems: 'center',
    span: {
        marginLeft: '5px',
        color: theme.palette.red.dark2
    }
});

export const FieldBox = styled(Box)({
    display: 'flex',
    borderRadius: '4px',
    alignSelf: 'stretch',
    alignItems: 'center',
    padding: '0 8px 0 4px'
});

export const FieldBoxLabel = styled(Typography)({
    flexGrow: 1,
    display: 'flex',
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '150%',
    color: theme.palette.athos.main
});

export const InnerWrapper = styled(Typography)({
    padding: '8px',
    margin: '8px 20px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`
});
