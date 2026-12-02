import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const SwitchBorder = styled(Box)({
    gap: '10px',
    display: 'flex',
    textWrap: 'wrap',
    borderRadius: '4px',
    padding: '8px 12px',
    marginBottom: '10px',
    alignItems: 'center',
    border: `1px solid ${theme.palette.athos.custom03}`,
    backgroundColor: '#F6FBFF', //TODO: Color not available in palette
    '> div': {
        'p:first-of-type': {
            fontSize: '14px',
            fontWeight: '500',
            color: theme.palette.primary.main
        },
        'p:last-of-type': {
            fontSize: '12px',
            fontWeight: '400',
            color: theme.palette.athos.custom02
        }
    }
});
