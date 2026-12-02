import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonListItemButton from '@/components/ui/common/elements/data-display/List/ListItemButton';

export const ListItemButton = styled(CommonListItemButton)(({ }) => (
    {
        height: '64px',
        padding: '22px 16px',
        color: theme.palette.athos.custom13,
        '& > div:nth-of-type(1)': {
            'span': {
                fontWeight: 500,
                fontSize: '12px',
                lineHeight: '22px',
                textTransform: 'uppercase'
            }
        },
    }
));
