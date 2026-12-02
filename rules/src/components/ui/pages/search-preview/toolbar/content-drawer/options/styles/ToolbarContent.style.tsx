import theme from '@/components/theme';
import { styled, FormControlLabel } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiTextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiRadioGroup from '@/components/ui/common/elements/input/RadioGroup';
import MuiIconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const Wrapper = styled(Box)({
    '& > div:last-child': {
        paddingBottom: '30px'
    }
});

export const Container = styled(Box)({
    width: '100%',
    padding: '16px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const Title = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    lineHeight: '24px',
    marginBottom: '8px',
    color: theme.palette.primary.main
});

export const RadioGroup = styled(MuiRadioGroup, {
    shouldForwardProp: (prop) => prop !== 'isDisabled'
})<
    {
        isDisabled?: boolean
    }
>((
    {
        isDisabled = false
    }
) => (
    {
        margin: '0px',
        padding: '6px',
        background: theme.palette.athos.custom12,
        ...(isDisabled && {
            opacity: 0.5,
            pointerEvents: 'none',
            cursor: 'not-allowed',
        })
    }
));

export const RadioLabel = styled(FormControlLabel, {
    shouldForwardProp: (prop) => prop !== 'isSelected'
})<
    {
        isSelected: boolean
    }
>((
    {
        theme,
        isSelected
    }
) => (
    {
        width: '50%',
        margin: '0px',
        padding: '0px',
        height: '40px',
        justifyContent: 'center',
        ...(isSelected ? { background: theme.palette.athos.custom03, borderRadius: '4px' } : {}),
        '& > span:nth-of-type(1)': {
            display: 'none'
        },
        '& > span:nth-of-type(2)': {
            width: '70%',
            fontSize: '14px',
            fontWeight: '500',
            overflow: 'hidden',
            textAlign: 'center',
            WebkitLineClamp: '1',
            textOverflow: 'ellipsis',
            ...(isSelected
                ? { color: theme.palette.primary.contrastText }
                : { color: theme.palette.athos.custom10 }
            )
        }
    }
));

export const FeatureSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isVisible'
})<
    {
        isVisible?: boolean
    }
>((
    {
        theme,
        isVisible = true
    }
) => (
    {
        gap: '8px',
        width: '100%',
        height: '40px',
        padding: '0px',
        display: 'flex',
        cursor: 'pointer',
        borderRadius: '4px',
        alignItems: 'center',
        marginBottom: '8px',
        opacity: isVisible ? 1 : 0.5,
        border: `1px solid ${isVisible ? theme.palette.greyColor.light : theme.palette.blueGrey.light3}`,
    }
));

export const FeatureSectionLabel = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isVisible'
})<
    {
        isVisible?: boolean
    }
>((
    {
        theme,
        isVisible = true
    }
) => (
    {
        flexGrow: 1,
        padding: '8px',
        display: 'flex',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        overflow: 'hidden',
        WebkitLineClamp: '1',
        alignItems: 'center',
        justifyContent: 'start',
        textOverflow: 'ellipsis',
        color: isVisible ? theme.palette.greyColor.dark2 : theme.palette.blueGrey.light3,
    }
));

export const IconButton = styled(MuiIconButton, {
    shouldForwardProp: (prop) => prop !== 'isVisible'
})<
    {
        isVisible?: boolean
    }
>((
    {
        theme,
        isVisible = true
    }
) => (
    {
        width: '32px',
        height: '32px',
        background: 'none',
        color: isVisible ? theme.palette.greyColor.dark2 : theme.palette.blueGrey.light3,
        svg: {
            width: '20px',
            height: '20px',
            fill: isVisible ? theme.palette.greyColor.dark2 : theme.palette.blueGrey.light3
        }
    }
));

export const SecondaryTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '8px',
    color: theme.palette.primary.main
});

export const TextField = styled(MuiTextField)({
    marginTop: '12px',
    svg: {
        padding: 0,
        fill: theme.palette.athos.custom10
    }
});

export const AdminTitle = styled(Typography)({
    display: 'flex',
    padding: '16px',
    fontWeight: '500',
    alignItems: 'center',
    justifyContent: 'space-between',
    color: theme.palette.primary.main,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    svg: {
        width: '16px',
        marginLeft: '5px',
        color: theme.palette.pink.accent4
    }
});

export const SectionLabel = styled(Typography)({
    fontSize: '14px',
    fontWeight: '400',
    marginBottom: '8px',
    color: theme.palette.greyColor.dark2
});
