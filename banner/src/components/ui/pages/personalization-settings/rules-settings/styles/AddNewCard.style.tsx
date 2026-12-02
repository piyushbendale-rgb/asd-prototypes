import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const StyledCard = styled(Box)({
    height: '336px',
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

export const AddButton = styled(Box)({
    height: '100px',
    width: '100px',
    borderRadius: '50%',
    border: `1px solid ${theme.palette.athos.custom07}`,
    display: 'flex',
    fontSize: '36px',
    justifyContent: 'center',
    alignItems: 'center',
});
