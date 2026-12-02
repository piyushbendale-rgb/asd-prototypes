import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ContinuousSlider from '@/components/ui/common/elements/input/Slider/ContinuousSlider';

export const StyledContinousSlider = styled(ContinuousSlider)({
    padding: '8px',
    '& .MuiSlider-markLabel': {
        color: theme.palette.athos.custom02
    },
    '& .MuiSlider-track, & .MuiSlider-rail': {
        height: '8px'
    },
    '& .MuiSlider-track, & .MuiSlider-thumb': {
        borderColor: theme.palette.athos.custom03,
        backgroundColor: theme.palette.athos.custom03
    }
});

export const Container = styled(Box)({
    marginTop: '32px',
    padding: '20px',
    color: theme.palette.athos.custom02,
    overflow: 'hidden',
    '& > div:nth-of-type(1)': {
        display: 'flex',
        justifyContent: 'space-between',
        p: {
            fontSize: '12px'
        }
    }
});

export const DescriptionWrapper = styled(Box)({
    marginTop: '60px',
    wordBreak: 'break-word',
    overflowWrap: 'break-word'
});

export const DescriptionTitle = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    wordBreak: 'break-word'
});

export const DescriptionText = styled(Typography)({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '18px',
    whiteSpace: 'normal',
    wordBreak: 'break-word',
    color: theme.palette.athos.custom02
});
