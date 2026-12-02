import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    zIndex: '9',
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    position: 'absolute',
    justifyContent: 'center',
    '&::after': {
        content: '""',
        position: 'absolute',
        width: '100%',
        height: '100%',
        backdropFilter: 'blur(3px)',
    }
});

export const ProgressBox = styled(Box)({
    zIndex: '999',
    width: '100%',
    display: 'flex',
    position: 'relative',
    justifyContent: 'center',
    svg:{
        cricle:{
            stroke: theme.palette.athos.custom03
        }
    }
});
