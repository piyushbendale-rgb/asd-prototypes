import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';

export const Options = styled(ListItem,
    {
        shouldForwardProp: (prop) => prop !== 'selected' && prop !== 'noWrap',
    }
)<{
    selected: boolean
}>((
    {
        selected
    }
) => (
    {
        '&&&': {
            padding: '16px',
            display: 'flex',
            fontSize: '14px',
            fontWeight: '400',
            overflow: 'hidden',
            lineHeight: '28px',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            justifyContent: 'space-between',
            margin: selected ? '0 8px' : '',
            borderRadius: selected ? '4px' : '',
            pointerEvents: selected ? 'none' : 'all',
            width: selected ? 'calc(100% - 16px) !important' : '',
            color: selected ? theme.palette.primary.main : theme.palette.athos.custom02,
            background: selected ? `${alpha(theme.palette.info.main, 0.12)} !important` : '',
            '> span:nth-of-type(2)': {
                fontSize: '14px',
                fontWeight: '600'
            },
        }
    }
));

export const Group = styled(Typography)({
    fontSize: '12px',
    fontWeight: '400',
    margin: 'inherit',
    lineHeight: '20px',
    letterSpacing: '0.4px',
    padding: '12px 16px 4px 16px',
    color: theme.palette.blueGrey.light2
});
