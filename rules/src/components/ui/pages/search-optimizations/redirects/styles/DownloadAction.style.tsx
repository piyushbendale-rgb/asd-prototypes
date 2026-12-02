import theme from '@/components/theme';
import { styled } from '@mui/material';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const DownloadIconButton = styled(IconButton)({
    height: '40px',
    padding: '16px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom03}`,
    '& svg': {
        color: theme.palette.athos.custom03
    }
});
