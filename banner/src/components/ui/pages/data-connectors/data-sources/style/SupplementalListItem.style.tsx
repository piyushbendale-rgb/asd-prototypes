import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Connectors = styled(Box)({
    gap: '21px',
    padding: '8px',
    display: 'flex',
    borderRadius: '4px',
    marginBottom: '10px',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    border: `1px solid ${theme.palette.athos.custom08}`,
    'img': {
        width: '40px',
        padding: '6px',
        height: '40px',
        borderRadius: '4px',
        objectFit: 'contain',
        border: `1px solid ${theme.palette.athos.custom08}`
    },
    'div': {
        gap: '35px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        'div': {
            gap: '0px',
            display: 'flex',
            flexDirection: 'column',
            'p:first-of-type': {
                fontSize: '14px',
                fontWeight: '500',
                color: theme.palette.primary.main,
                button: {
                    height: 'auto',
                    borderRadius: '0',
                    fontWeight: '500',
                    lineHeight: 'normal',
                    backgroundColor: 'transparent',
                    color: theme.palette.primary.main
                }
            },
            'p:last-of-type': {
                fontSize: '14px',
                fontWeight: '400',
                color: theme.palette.primary.main,
            }
        }
    },
    button: {
        borderRadius: '8px',
        backgroundColor: 'rgba(33, 150, 243, 0.08)', //TODO: Color not available in palette
        'svg': {
            width: '16px',
            height: '16px'
        }
    },
    '> div:last-of-type': {
        alignItems: 'center'
    }
});
