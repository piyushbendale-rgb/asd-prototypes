import theme from '@/components/theme';
import { styled } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';

export const SlotEditBox = styled(Box)({
    gap: '4px',
    width: '100%',
    display: 'flex',
    alignItems: 'center'
});

export const SlotEditInput = styled(TextField)({
    flex: 1,
    width: '100%'
});

export const SaveIcon = styled(Icons.CheckCircleOutline)({
    cursor: 'pointer',
    color: theme.palette.success.main
});

export const CancelIcon = styled(Icons.CancelOutlined)({
    cursor: 'pointer',
    color: theme.palette.error.main
});
