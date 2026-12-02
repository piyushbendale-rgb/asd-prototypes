import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const ButtonContainer = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '16px',
    marginTop: 'auto',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderTop: `1px solid ${theme.palette.greyColor.light3}`
});

export const Note = styled(Box)({
    padding: '8px 24px',
    fontSize: '14px',
    lineHeight: '20px',
    marginBottom: '16px',
    color: '#3F2500', //TODO: Color is not in palette
    backgroundColor: '#FFF4E5' //TODO: Color is not in palette
});
