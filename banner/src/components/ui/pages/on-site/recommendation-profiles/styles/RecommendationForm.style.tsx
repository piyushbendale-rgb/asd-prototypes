import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const StepTitle = styled(Typography)({
    fontWeight: 600,
    padding: '24px 0px',
    display: 'inline-block',
    color: theme.palette.athos.custom02
});

export const StepValue = styled(Typography)({
    fontWeight: 600,
    marginLeft: '4px',
    display: 'inline-block',
    color: theme.palette.athos.custom03
});

export const StepContainer = styled(Box)({
    display: 'flex',
    marginBlock: '16px',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const Container = styled(Box)({
    paddingInline: '24px'
});

export const BodyWrapper = styled(Box)({
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
});

export const StyledBody = styled(Box)({
    flex: 1,
    minHeight: 0,
    display: 'flex',
    overflow: 'hidden',
    flexDirection: 'column',
    '[data-dialog="body"]': {
        flex: 1,
        minHeight: 0,
        height: 'auto',
        maxHeight: 'none',
        overflow: 'hidden',
        paddingInline: '0px'
    }
});
