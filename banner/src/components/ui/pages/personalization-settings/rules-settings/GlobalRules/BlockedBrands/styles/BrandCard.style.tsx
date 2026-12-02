import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const StyledCard = styled(Box)({
    height: '337px',
    width: '216px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    justifyContent: 'space-',
    alignItems: 'center',
    background: '#fff',
    borderRadius: '4px',
    paddingBottm: '8px',
    border: `1px solid ${theme.palette.greyColor.light3}`,
});

export const ProductImageMediaContainer = styled(Box)({
    flexShrink: 0,
    maxWidth: '200px',
    borderRadius: '4px',
    img: {
        height: '164px'
    },
    marginBottom: '36px'
});

export const DeleteButton = styled(IconButton)({
    position: 'absolute',
    top: '0px',
    right: '0px'
});
