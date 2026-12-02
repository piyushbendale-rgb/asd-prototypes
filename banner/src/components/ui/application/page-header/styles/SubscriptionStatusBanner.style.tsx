import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box,
    {
        shouldForwardProp: (prop) => !['isCancelled', 'isServiceInactive'].includes(prop as string),
    }
)<
    {
        isCancelled?: boolean;
        isServiceInactive?: boolean;
    }
>((
    {
        isCancelled,
        isServiceInactive
    }
) => {
    const isActive = isServiceInactive || isCancelled;
    return {
        gap: '12px',
        height: '45px',
        display: 'flex',
        overflow: 'hidden',
        position: 'relative',
        alignItems: 'center',
        opacity: isActive ? 1 : 0,
        width: 'calc(100%)',
        maxHeight: isActive ? '200px' : '0px',
        padding: isActive ? '2px 24px' : '0 24px',
        background: isCancelled ? '#DADADA' : '#FFF4E5',      //TODO: Color not available in palette
        transform: isActive ? 'translateY(-2px)' : 'translateY(-10px)',
        transition: 'max-height 0.5s ease, opacity 0.4s ease, transform 0.8s ease',
    };
});

export const Text = styled(Box)({
    gap: '4px',
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '21px',
    display: 'inline-flex',
    color: theme.palette.text.primary,
});
