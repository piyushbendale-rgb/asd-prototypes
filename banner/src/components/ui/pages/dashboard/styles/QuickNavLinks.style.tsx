import theme from '@/components/theme';
import { styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    gap: '16px',
    display: 'flex',
    margin: '0 auto',
    maxWidth: '1980px',
    alignItems: 'center',
    justifyContent: 'space-between',
    '@media(max-width: 1145px)': {
        flexWrap: 'wrap'
    },
    a: {
        width: '100%',
        '@media(max-width: 1145px)': {
            width: '48.5%'
        },
    }
});

export const IconBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'name',
    }

)
    <
        {
            name?: string;
        }
    >
    (({ theme, name }) => {
        const styles: Record<string, { background: string; fill: string }> = {
            campaigns: {
                background: '#FEF5EE', //TODO: Not available in pallete
                fill: theme.palette.orange.dark2,
            },
            synonyms: {
                background: '#F2FBF8', //TODO: Not available in pallete
                fill: theme.palette.teal.light,
            },
            redirects: {
                background: '#FEF2F3', //TODO: Not available in pallete
                fill: theme.palette.pink.accent4,
            },
            filtering: {
                background: '#F2F3FB', //TODO: Not available in pallete
                fill: '#0057B2', //TODO: Not available in pallete
            },
        };

        return {
            background: styles[name || '']?.background || 'transparent',
            '& svg': {
                fill: styles[name || '']?.fill || theme.palette.grey[500],
            },
        };
    });

export const Card = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    cursor: 'pointer',
    minHeight: '91px',
    borderRadius: '8px',
    alignItems: 'center',
    padding: '8px 16px 8px 12px',
    justifyContent: 'flex-start',
    border: '1px solid transparent',
    background: theme.palette.primary.contrastText,
    '&:hover': {
        border: '1px solid #D2DEEB'//TODO: Not available in pallete
    },
    '& > div:nth-of-type(1)': {
        minWidth: '58px',
        height: '58px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '8px',
        marginRight: '8px',
        '& svg': {
            width: '24px',
            height: '24px',
        },
    },
    '& > div:nth-of-type(2)': {
        padding: '0 0 0 16px',
        '&  p:nth-of-type(1)': {
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '22px',
            color: theme.palette.athos.main
        },
        '&  p:nth-of-type(2)': {
            fontSize: '12px',
            fontWeight: '400',
            lineHeight: '18px',
            color: theme.palette.athos.custom02
        }
    }
});
