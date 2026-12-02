import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import CommonPopover from '@/components/ui/common/elements/utils/Popover';

export const Popover = styled(CommonPopover)({
    '& .MuiPopover-paper': {
        border: '1px solid ' + theme.palette.athos.custom08,
        marginTop: '30px',
        '& .MuiIconButton-root': {
            position: 'absolute',
            right: 24,
            top: 16,
            width: '32px',
            height: '32px',
            color: theme.palette.greyColor.dark4
        }
    }
});

export const Actions = styled(Box)({
    padding: '0px 24px 24px 24px',
    display: 'flex',
    justifyContent: 'flex-end',
});
