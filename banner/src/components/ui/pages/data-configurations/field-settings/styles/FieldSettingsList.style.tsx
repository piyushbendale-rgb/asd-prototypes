import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';
import MuiTextField from '@/components/ui/common/elements/input/TextField';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import MuiStandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';

export const StandardSelect = styled(MuiStandardSelect)({
    fontSize: '12px',
    height: '26px !important',
    background: theme.palette.primary.contrastText
});

export const CustomMenuItem = styled(MenuItem)({
    fontWeight: 400,
    padding: '3px 10px',
    fontSize: '12px !important'
});

export const TextField = styled(MuiTextField)({
    '&& .MuiInputBase-root': {
        height: '26px',
        background: theme.palette.primary.contrastText,
        input: {
            fontSize: '12px',
            padding: '2px 6px'
        }
    }
});

export const Grid = styled(MuiGrid,
    {
        shouldForwardProp: (prop) => prop !== 'isEditing',
    }
)<
    {
        isEditing?: boolean,
    }
>((
    {
        isEditing,
    }
) => (
    {
        width: '100%',
        margin: 0,
        '& > :first-of-type': {
            width: '100%',
            padding: '0 16px 0 24px',
        },
        '.MuiTableContainer-root': {
            margin: '0',
            maxWidth: ' calc(100% - 10px)',
            maxHeight: 'calc(100vh - 368px)',
            tr: {
                ...(!isEditing
                    ? { 'div, input': { cursor: 'default' } }
                    : {})
            },
            td: {
                fontSize: '12px',
                minHeight: '20px',
                padding: '6px 12px'
            },
        },
        '&& .MuiTablePagination-root': {
            maxHeight: '40px',
            padding: '22px 0 !important',
            '@media(max-width: 1470px)': {
                padding: '10px 0 0 0 !important',
            },
            '.MuiInputBase-root.MuiInput-root': {
                height: '30px'
            }
        }
    }
));

export const OptionsHeader = styled(Box)({
    gap: 1,
    display: 'flex',
    alignItems: 'center',
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    }
});
