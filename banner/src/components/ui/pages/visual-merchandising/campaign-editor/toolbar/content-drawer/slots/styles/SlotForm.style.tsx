import { styled } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';

export const EditIcon = styled(Icons.EditOutlined)({
    fontSize: '16px',
    cursor: 'pointer',
    marginRight: '8px'
});

export const ConfirmIcon = styled(Icons.CheckCircleOutline)({
    width: '16px',
    color: 'green',
    height: '16px',
    cursor: 'pointer',
    marginRight: '8px'
});

export const CancelIcon = styled(Icons.CancelOutlined)({
    color: 'red',
    width: '16px',
    height: '16px',
    cursor: 'pointer',
    marginRight: '8px'
});
