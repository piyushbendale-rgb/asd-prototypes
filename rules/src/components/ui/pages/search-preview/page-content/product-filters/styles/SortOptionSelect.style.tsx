import { styled } from '@mui/material';
import theme from '@/components/theme';
import MuiMenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import MuiStandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';

export const StandardSelect = styled(MuiStandardSelect)({
    width: '240px',
    background: theme.palette.primary.contrastText
});

export const MenuItem = styled(MuiMenuItem)({
    width: '240px',
    height: 'auto',
    padding: '6px 14px',
    lineBreak: 'anywhere',
    whiteSpace: 'pre-wrap',
});
