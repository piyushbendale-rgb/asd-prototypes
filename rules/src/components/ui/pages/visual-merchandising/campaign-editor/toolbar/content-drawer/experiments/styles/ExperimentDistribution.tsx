import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiSlider from '@mui/material/Slider';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    width: '93%',
    height: '34px',
    position: 'relative',
    margin: '16px 0px 30px 0px'
});

export const VariationLabel = styled(Box)<
    {
        left: number;
    }
>(
    (
        {
            left
        }
    ) => (
        {
            zIndex: 2,
            padding: '4px',
            fontSize: '10px',
            left: `${left}%`,
            fontWeight: '400',
            borderRadius: '4px',
            position: 'absolute',
            whiteSpace: 'nowrap',
            transform: 'translateX(-50%)',
            color: theme.palette.athos.custom02
        }
    )
);

export const TrackSegment = styled(Box)<
    {
        left: number;
        width: number;
        backgroundColor: string;
    }
>(
    (
        {
            left,
            width,
            backgroundColor
        }
    ) => (
        {
            top: '50%',
            height: '23px',
            backgroundColor,
            left: `${left}%`,
            width: `${width}%`,
            borderRadius: '4px',
            position: 'absolute',
            transform: 'translateY(-50%)'
        }
    )
);

export const Slider = styled(MuiSlider)({
    color: 'transparent',
    '& .MuiSlider-track': {
        border: 'none'
    },
    '& .MuiSlider-rail': {
        backgroundColor: 'transparent'
    },
    '& .MuiSlider-thumb': {
        width: '15px',
        height: '40px',
        cursor: 'e-resize',
        borderRadius: '4px',
        backgroundColor: theme.palette.greyColor.light4,
        border: `2px solid ${theme.palette.greyColor.light2}`,
        '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
            boxShadow: 'inherit'
        },
        '&::before': {
            display: 'none'
        },
    },
});

export const Section = styled(Box)({
    padding: '16px',
    borderColor: theme.palette.greyColor.light2,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    button: {
        display: 'flex',
        margin: '4px auto'
    },
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '500',
    paddingBottom: '8px',
    color: theme.palette.primary.main
});

export const SectionSubtitle = styled(Typography)({
    fontSize: '12px',
    fontWeight: '400',
    whiteSpace: 'normal',
    paddingBottom: '16px',
    color: theme.palette.athos.custom02
});
