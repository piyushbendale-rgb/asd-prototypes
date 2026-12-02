import styled from '@emotion/styled';
import theme from '@/components/theme';
import { Box, Typography } from '@mui/material';

export const Container = styled(Box)(
    {
        padding: '8px 32px',
        gap: '8px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        div: {
            marginBottom: '8px',
            p: {
                fontSize: '14px'
            }
        }
    }
);

export const Title = styled(Typography)({
    fontSize: '12px',
    margin: '8px 0px',
    fontWeight: '400',
    lineHeight: '150%',
    color: theme.palette.primary.main
});

export const SectionTitle = styled(Typography)({
    fontSize: '14px',
    margin: '8px 0px',
    fontWeight: '500',
    lineHeight: '150%',
    color: theme.palette.primary.main
});

export const ProfileBox = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '8px 16px',
    borderRadius: '4px',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
    background: theme.palette.primary.contrastText,
    border: '1px solid ' + theme.palette.athos.custom07,
    'p': {
        fontWeight: '500',
        color: theme.palette.athos.custom02
    },
    'span': {
        color: theme.palette.primary.main
    },
    'svg': {
        color: theme.palette.primary.contrastText
    }
});

export const NoProfilesContainer = styled(Box)(
    {
        gap: '16px',
        height: '100%',
        display: 'flex',
        fontSize: '14px',
        fontWeight: '400',
        padding: '0 80px',
        margin: '24px 0px',
        textAlign: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center',
        color: theme.palette.athos.custom02,
        background: theme.palette.dev.custom05,
        'div': {
            display: 'inline'
        }
    }
);
