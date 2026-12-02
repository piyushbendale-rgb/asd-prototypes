import styled from '@emotion/styled';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import SearchSpringBG from '@/assets/images/nlp-background.png';

export const Content = styled(Box)({
    width: '447px',
    display: 'flex',
    height: '244px',
    padding: '8px 24px',
    marginBottom: '20px',
    alignItems: 'center',
    flexDirection: 'column',
    backgroundSize: 'cover',
    justifyContent: 'center',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundImage: `url(${SearchSpringBG.src})`,
    backgroundColor: theme.palette.deepPurple.accent1,
    svg: {
        display: 'flex',
        margin: '0 auto',
        marginTop: '40px'
    },
    'p:first-of-type': {
        fontWeight: 500,
        fontSize: '32px',
        lineHeight: '28px',
        padding: '16px 0px 8px 0px',
        color: theme.palette.greyColor.dark3,
    },
    'p:last-of-type': {
        fontWeight: 400,
        fontSize: '14px',
        lineHeight: '20px',
        padding: '16px 0px 16px 0px',
        color: theme.palette.greyColor.dark3,
    },
});
