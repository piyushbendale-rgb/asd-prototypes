import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiPopover from '@/components/ui/common/elements/utils/Popover';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const Container = styled(Box)({
    position: 'relative',
    background: theme.palette.athos.custom04
});

export const Title = styled(Box)({
    width: '200px',
    fontWeight: 600,
    fontSize: '12px',
    textAlign: 'left',
    color: theme.palette.athos.main
});

export const SiblingsButton = styled(Button)({
    padding: 0,
    color: theme.palette.athos.custom03,
    '&:hover': {
        background: 'transparent',
        textDecoration: 'underline'
    }
});

export const Card = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '16px',
    minWidth: '216px',
    minHeight: '336px',
    borderRadius: '4px',
    alignItems: 'center',
    position: 'relative',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    background: theme.palette.primary.contrastText,
    border: `1px solid ${theme.palette.greyColor.light3}`,
});

export const AddButton = styled(Box)({
    height: '100px',
    width: '100px',
    display: 'flex',
    fontSize: '36px',
    borderRadius: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    border: `1px solid ${theme.palette.athos.custom07}`,
    svg: {
        fontSize: '36px'
    }
});

export const AddNew = styled(Typography)({
    marginTop: '12px',
    fontWeight: 400,
    textAlign: 'center',
    color: theme.palette.athos.custom02
});

export const MediaContainer = styled(Box)({
    flexShrink: 0,
    marginTop: '10px',
    maxWidth: '200px',
    borderRadius: '4px',
    img: {
        height: '164px',
        minHeight: '164px'
    }
});

export const ImageMediaContainer = styled(Box)({
    gap: '5px',
    display: 'flex',
    alignItems: 'center',
    '& div:nth-of-type(1)': {
        flexShrink: 0,
        maxWidth: '40px',
        img: {
            width: '24px',
            height: '24px',
            borderRadius: '4px'
        }
    },
    p: {
        fontSize: '12px',
        wordWrap: 'break-word',
        color: alpha(theme.palette.red.darkContrastText, 0.57),
    }
});

export const Popover = styled(MuiPopover)({
    '& > .MuiPaper-root': {
        width: 370,
        maxHeight: 400,
        padding: '16px',
        overflowY: 'auto',
        border: `1px solid ${theme.palette.athos.custom08}`
    }
});

export const DragIndicator = styled(Box)({
    top: '8px',
    left: '4px',
    cursor: 'grab',
    position: 'absolute',
    svg: {
        width: '20px'
    }
});

export const DeleteButton = styled(IconButton)({
    top: '0px',
    right: '0px',
    position: 'absolute',
    svg: {
        width: '20px'
    }
});
