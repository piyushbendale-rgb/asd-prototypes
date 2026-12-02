import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import MuiLink from '@mui/material/Link';
import Box from '@/components/ui/common/elements/layout/Box';

// PROTOTYPE: new for the Recommendation Rules home page (Figma 80:5641).
// Figma's blue-grey/50 (#ECEFF1) is not in palette.ts; greyColor.light3 (#EEEEEE) is the nearest token.

export const Page = styled(Box)({
    width: '100%',
    display: 'flex',
    paddingBottom: '16px',
    flexDirection: 'column',
});

export const UpdatePausedBanner = styled(Box)({
    gap: '10px',
    width: '100%',
    display: 'flex',
    fontSize: '14px',
    padding: '8px 24px',
    alignItems: 'center',
    color: theme.palette.orange.dark4,
    justifyContent: 'space-between',
    backgroundColor: alpha(theme.palette.orange.dark3, 0.08),
});

export const BannerLink = styled(MuiLink)({
    fontSize: '14px',
    cursor: 'pointer',
    color: theme.palette.orange.dark4,
    textDecorationColor: alpha(theme.palette.orange.dark4, 0.4),
}) as typeof MuiLink;

export const Header = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: '16px 24px 16px 24px',
});

export const HeaderText = styled(Box)({
    flex: 1,
    gap: '8px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
});

export const Breadcrumbs = styled(Box)({
    gap: '8px',
    display: 'flex',
    lineHeight: 1.5,
    fontSize: '12px',
    alignItems: 'center',
    color: theme.palette.athos.custom02,
    '& svg': {
        fontSize: '12px',
    },
});

export const Title = styled('h1')({
    margin: 0,
    fontSize: '24px',
    fontWeight: 500,
    lineHeight: '32px',
    color: theme.palette.primary.main,
});

export const SubTitle = styled('p')({
    margin: 0,
    maxWidth: '641px',
    fontSize: '14px',
    lineHeight: 1.5,
    color: theme.palette.athos.custom02,
});

export const Content = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'flex',
    padding: '0 24px',
    flexDirection: 'column',
});

export const SearchBox = styled(Box)({
    width: '341px',
    // Two classes so it outranks the theme's small-input `padding: 0`.
    '& .MuiOutlinedInput-root.MuiInputBase-sizeSmall': {
        height: '36px',
        fontSize: '12px',
        paddingLeft: '10px',
    },
    '& .MuiInputBase-input': {
        padding: '8px 8px 8px 0',
    },
    '& .MuiInputAdornment-positionStart': {
        marginRight: '8px',
        color: theme.palette.black.dark2,
        '& svg': {
            fontSize: '18px',
        },
    },
});
