import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

// Same label style as the Badges form fields (badges/styles/DesignStep.style FormControl).
export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& > label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.athos.custom06,
    },
});

export const Section = styled(Box)({
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: `1px solid ${theme.palette.athos.custom08}`,
});

// Heading + subtitle, as in the campaign editor's schedule section (CampaignSchedule.style SectionHead).
export const SectionHead = styled(Box)({
    '& p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '150%',
        paddingBottom: '4px',
        whiteSpace: 'normal',
        color: theme.palette.primary.main
    },
    '& p:nth-of-type(2)': {
        whiteSpace: 'normal',
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '150%',
        color: theme.palette.athos.custom02
    }
});

export const SwitchRow = styled(Box)({
    display: 'flex',
    marginTop: '8px',
    alignItems: 'center',
    '& .MuiFormControlLabel-root': {
        marginLeft: 0,
        gap: '8px',
    },
    '& .MuiFormControlLabel-label': {
        fontSize: '14px',
        color: theme.palette.primary.main,
    }
});

export const HelpText = styled(Box)({
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02,
});

export const ErrorText = styled(Box)({
    fontSize: '12px',
    marginTop: '4px',
    lineHeight: '18px',
    color: theme.palette.dev.custom03,
});

export const PreviewHead = styled(Box)({
    display: 'flex',
    marginBottom: '8px',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& > p': {
        fontSize: '14px',
        fontWeight: '500',
        color: theme.palette.primary.main,
    },
    '& .MuiButton-root': {
        height: '28px',
        minWidth: 0,
        fontSize: '12px',
        padding: '0 10px',
        lineHeight: '28px',
    }
});

export const PreviewCaption = styled(Box)({
    fontSize: '12px',
    marginTop: '8px',
    textAlign: 'center',
    color: theme.palette.athos.custom02,
});

// The banner area: wide for desktop, phone-shaped for mobile. Colours as the campaign editor's preview box.
export const PreviewFrame = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'device' && prop !== 'large' && prop !== 'editor' && prop !== 'fill'
    }
)<
    {
        device: 'desktop' | 'mobile';
        large?: boolean;
        editor?: boolean;
        fill?: boolean;
    }
>(
    (
        {
            device,
            large,
            editor,
            fill
        }
    ) => (
        {
            display: 'flex',
            overflow: 'hidden',
            fontSize: '14px',
            fontWeight: '500',
            borderRadius: '4px',
            textAlign: 'center',
            alignItems: 'center',
            position: 'relative',
            justifyContent: 'center',
            color: theme.palette.athos.custom02,
            background: theme.palette.dev.custom05,
            width: device === 'desktop' ? '100%' : (large ? '240px' : '168px'),
            height: device === 'desktop' ? (large ? '220px' : '140px') : (large ? '420px' : '300px'),
            // The editor's preview has the page's whole right side.
            ...(editor
                ? {
                    width: device === 'desktop' ? '100%' : '280px',
                    height: device === 'desktop' ? '280px' : '520px',
                }
                : {}),
            margin: device === 'desktop' ? 0 : '0 auto',
            border: device === 'mobile' ? `6px solid ${theme.palette.athos.custom08}` : 'none',
            // The editor's search page preview: the banner fills its placement (fitted, never cropped).
            ...(fill
                ? { width: '100%', height: '100%', margin: 0, border: 'none' }
                : {}),
            img: {
                width: '100%',
                height: '100%',
                objectFit: 'contain',
            },
            iframe: {
                border: 0,
                width: '100%',
                height: '100%',
            }
        }
    )
);

export const VideoTile = styled(Box)({
    gap: '4px',
    display: 'flex',
    padding: '12px',
    alignItems: 'center',
    flexDirection: 'column',
    svg: {
        width: '32px',
        height: '32px',
        color: theme.palette.athos.custom01,
    },
    '& > span:first-of-type': {
        color: theme.palette.primary.main,
    },
    '& > span:last-of-type': {
        fontSize: '12px',
        fontWeight: 400,
    }
});

export const PlacementCheck = styled(Box)({
    display: 'inline-flex',
    marginRight: '6px',
    svg: {
        width: '16px',
        height: '16px',
    }
});

export const InlineLabel = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
});

export const InlineHint = styled('span')({
    display: 'block',
    fontSize: '12px',
    fontWeight: 400,
    marginTop: '4px',
    color: theme.palette.athos.custom02,
});

// Keyboard focus ring for the clickable placement tiles.
export const focusableTile = {
    outline: 'none',
    '&:focus-visible': {
        boxShadow: `0 0 0 2px ${alpha(theme.palette.athos.custom03 as string, 0.5)}`,
    }
};

export const WarningBox = styled(Box)({
    gap: '8px',
    display: 'flex',
    margin: '12px 0 4px',
    flexDirection: 'column',
    // WarningNote brings a 40px top margin for page-level use.
    '& > div': {
        marginTop: 0,
        width: '100%',
    }
});

export const PreviewDialogBody = styled(Box)({
    width: '640px',
    padding: '24px 32px',
});

export const PreviewMeta = styled(Box)({
    gap: '4px',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '16px',
    fontSize: '14px',
    alignItems: 'center',
    color: theme.palette.athos.custom02,
});
