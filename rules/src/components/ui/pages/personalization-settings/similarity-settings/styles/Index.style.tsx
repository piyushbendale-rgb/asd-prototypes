import theme from '@/components/theme';
import { styled } from '@mui/material';
import MuiLink from '@mui/material/Link';
import Box from '@/components/ui/common/elements/layout/Box';

// PROTOTYPE: new for the Similarity Settings page (Figma 120:2672). Header, breadcrumb, table cells and
// the empty state are shared with the rules home (rules-home/styles) so both pages stay identical.

export const Content = styled(Box)({
    gap: '24px',
    width: '100%',
    display: 'flex',
    padding: '0 24px',
    flexDirection: 'column',
});

// Figma's #D9D9D9 divider is not in palette.ts; greyColor.light2 (#E0E0E0) is the nearest token.
export const Divider = styled('hr')({
    margin: 0,
    border: 0,
    width: '100%',
    height: '1px',
    backgroundColor: theme.palette.greyColor.light2,
});

export const SectionText = styled(Box)({
    flex: 1,
    gap: '4px',
    minWidth: 0,
    display: 'flex',
    lineHeight: 1.5,
    flexDirection: 'column',
});

export const SectionTitle = styled('h2')({
    margin: 0,
    fontSize: '16px',
    fontWeight: 500,
    lineHeight: 1.5,
    color: theme.palette.primary.main,
});

export const SectionDescription = styled('p')({
    margin: 0,
    fontSize: '14px',
    lineHeight: 1.5,
    color: theme.palette.athos.custom02,
});

export const BreadcrumbLink = styled(MuiLink)({
    fontSize: '12px',
    cursor: 'pointer',
    color: theme.palette.athos.custom02,
    textDecorationColor: theme.palette.athos.custom02,
}) as typeof MuiLink;
