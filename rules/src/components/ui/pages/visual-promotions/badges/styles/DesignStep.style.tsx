import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';
import ListSubheader from '@/components/ui/common/elements/data-display/List/ListSubheader';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.athos.custom06,
    },
});

export const MultiFieldContainer = styled(Box)({
    gap: '24px',
    display: 'flex',
    padding: '0 32px',
    alignItems: 'center',
});

export const BadgeStepDetailsContainer = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '16px 32px',
    flexDirection: 'column',
    p: {
        fontSize: '14px',
        color: theme.palette.greyColor.dark
    }
});

export const SubHeader = styled(ListSubheader)({
    fontSize: '12px !important',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`,
    span: {
        opacity: '0.5'
    }
});
