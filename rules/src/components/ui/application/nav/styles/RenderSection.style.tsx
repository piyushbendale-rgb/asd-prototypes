// PROTOTYPE: modified from management-console@01ecf895d — minHeight instead of a fixed height, and the
// title wraps beside the arrow, so the long "Recommendation rules & settings" title fits on two lines.
// One-line section titles render exactly as before.
import theme from '@/components/theme';
import { styled } from '@mui/material';
import CommonListItemButton from '@/components/ui/common/elements/data-display/List/ListItemButton';

export const ListItemButton = styled(CommonListItemButton)(({ }) => (
    {
        gap: '8px',
        minHeight: '64px',
        padding: '21px 16px',
        color: theme.palette.athos.custom13,
        '& > div:nth-of-type(1)': {
            minWidth: 0,
            margin: 0,
            'span': {
                // The drawer sets white-space: nowrap for its slide transition; let long titles wrap.
                whiteSpace: 'normal',
                fontWeight: 500,
                fontSize: '12px',
                lineHeight: '22px',
                textTransform: 'uppercase'
            }
        },
        '& > svg': {
            flexShrink: 0,
        },
    }
));
