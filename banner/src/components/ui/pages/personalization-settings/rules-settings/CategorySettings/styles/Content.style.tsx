import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const TopSection = styled(Box)({
    gap: '12px',
    display: 'flex',
    marginBlock: '16px',
    justifyContent: 'flex-end'
});

export const Heading = styled(Typography)({
    fontWeight: 600,
    color: theme.palette.athos.main
});

export const Wrapper = styled(Box)({
    '.MuiTableContainer-root': {
        maxHeight: 'calc(100vh - 410px)'
    }
});

export const CheckboxContainer = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
});

export const Container = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& label': {
        fontSize: '12px'
    },
});

export const DataTableCategoryNameCell = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'center',
    '& > div': {
        width: '30px',
        height: 'auto'
    }
});
