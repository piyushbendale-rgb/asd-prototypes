import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

// PROTOTYPE: the tweak panel's own chrome. Dark so it never reads as part of the console UI.

export const Dock = styled(Box)({
    right: '16px',
    // Clear of the 68px action bar at the bottom of the Add/Edit Banner page.
    bottom: '80px',
    // Above the app bar and drawers (1100–1200), below MUI menus and dialogs (1300) so the selects' menus open on top.
    zIndex: 1250,
    gap: '8px',
    display: 'flex',
    position: 'fixed',
    alignItems: 'flex-end',
    flexDirection: 'column',
});

export const Toggle = styled('button')({
    gap: '6px',
    border: 0,
    height: '36px',
    cursor: 'pointer',
    padding: '0 14px',
    fontSize: '13px',
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '999px',
    color: theme.palette.common.white,
    backgroundColor: theme.palette.primary.main,
    boxShadow: '0 4px 12px rgba(40, 62, 87, 0.3)',
    '& svg': { fontSize: '18px' },
    '&:focus-visible': { outline: `2px solid ${theme.palette.athos.custom03}`, outlineOffset: '2px' },
});

export const Panel = styled(Box)({
    width: '300px',
    display: 'flex',
    overflow: 'hidden',
    borderRadius: '10px',
    flexDirection: 'column',
    backgroundColor: theme.palette.common.white,
    border: `1px solid ${theme.palette.athos.custom08}`,
    boxShadow: '0 12px 32px rgba(40, 62, 87, 0.22)',
});

export const PanelHeader = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '12px 16px',
    alignItems: 'center',
    color: theme.palette.common.white,
    backgroundColor: theme.palette.primary.main,
    '& h2': { flex: 1, margin: 0, fontSize: '14px', fontWeight: 600 },
    '& p': { margin: 0, fontSize: '12px', opacity: 0.8 },
    '& button': { color: theme.palette.common.white },
});

export const PanelBody = styled(Box)({
    gap: '16px',
    display: 'flex',
    padding: '16px',
    flexDirection: 'column',
});

export const Control = styled(Box)({
    gap: '6px',
    display: 'flex',
    flexDirection: 'column',
    '& > label': { fontSize: '12px', fontWeight: 500, color: theme.palette.athos.custom02 },
    '& .MuiInputBase-root': { height: '36px', fontSize: '14px' },
});

export const SwitchRow = styled(Box)({
    gap: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > label': { fontSize: '14px', color: theme.palette.primary.main },
});

export const Hint = styled('p')({
    margin: 0,
    fontSize: '12px',
    lineHeight: 1.5,
    color: theme.palette.athos.custom02,
});

// Shown on the Prototype button while any control differs from its default.
export const ActiveDot = styled('span')({
    width: '8px',
    height: '8px',
    marginLeft: '2px',
    borderRadius: '50%',
    backgroundColor: theme.palette.orange.main,
    boxShadow: `0 0 0 2px ${theme.palette.primary.main}`,
});
