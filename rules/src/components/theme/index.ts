import { inter } from '@/assets/fonts';
import palette from '@/components/theme/palette';
import tab from '@/components/theme/elements/tab';
import { createTheme } from '@mui/material/styles';
import menu from '@/components/theme/elements/menu';
import card from '@/components/theme/elements/card';
import chip from '@/components/theme/elements/chip';
import list from '@/components/theme/elements/list';
import radio from '@/components/theme/elements/radio';
import alert from '@/components/theme/elements/alert';
import table from '@/components/theme/elements/table';
import input from '@/components/theme/elements/input';
import select from '@/components/theme/elements/select';
import dialog from '@/components/theme/elements/dialog';
import slider from '@/components/theme/elements/slider';
import button from '@/components/theme/elements/button';
import drawer from '@/components/theme/elements/drawer';
import checkbox from '@/components/theme/elements/checkbox';
import textfield from '@/components/theme/elements/textfield';
import switchButton from '@/components/theme/elements/switch';
import pagination from '@/components/theme/elements/pagination';
import radioGroup from '@/components/theme/elements/radio-group';
import buttonGroup from '@/components/theme/elements/button-group';
import autoComplete from '@/components/theme/elements/autocomplete';
import dateTimePicker from '@/components/theme/elements/datetimepicker';

declare module '@mui/material/styles' {
    export interface BreakpointOverrides {
        xs: true;
        sm: true;
        md: true;
        tabmin: true,
        tab: true;
        laptop: true;
        laptoplg: true,
        laptopmd: true,
        lg: true;
        xl: true;
    }
}
const theme = createTheme({
    palette: {
        ...palette
    },
    spacing: 8, // Sets the default spacing multiplier to 8px (MUI default is 8px)
    typography: {
        fontFamily: inter.style.fontFamily,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    scrollbarGutter: 'stable',
                    '.recharts-surface:focus': {
                        outline: 'none !important'
                    },
                },
                '*::-webkit-scrollbar-track': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                },
                '*::-webkit-scrollbar': {
                    width: '10px',
                    height: '10px',
                    backgroundColor: 'transparent'
                },
                '*::-webkit-scrollbar-thumb': {
                    backgroundColor: palette.deepPurple.light,
                },
                textarea: {
                    fontFamily: inter.style.fontFamily,
                },
                pre: {
                    fontFamily: inter.style.fontFamily
                },
                '& li.empty-placeholder': {
                    opacity: '0.5'
                },
                a: {
                    cursor: 'pointer',
                    textDecoration: 'none',
                    color: palette.athos.custom03,
                    '&::active': {
                        color: palette.athos.custom03
                    }
                }
            },
        },
        MuiTooltip: {
            styleOverrides: {
                tooltip: () => ({
                    fontSize: 12,
                    maxWidth: 600,
                    maxHeight: 250,
                    fontWeight: 600,
                    overflow: 'auto',
                    padding: '8px 12px',
                    whiteSpace: 'normal',
                    wordBreak: 'break-word',
                    color: palette.red.contrastText,
                    background: palette.blueGrey.dark3
                }),
            },
        },
        ...tab,
        ...list,
        ...menu,
        ...chip,
        ...radio,
        ...alert,
        ...table,
        ...input,
        ...button,
        ...card,
        ...drawer,
        ...select,
        ...dialog,
        ...slider,
        ...checkbox,
        ...textfield,
        ...pagination,
        ...radioGroup,
        ...buttonGroup,
        ...switchButton,
        ...autoComplete,
        ...dateTimePicker,
    },
    breakpoints: {
        values: {
            xs: 0,
            sm: 420,
            md: 769,
            tabmin: 900,
            tab: 1024,
            laptop: 1180,
            laptoplg: 1340,
            laptopmd: 1380,
            lg: 1460,
            xl: 2000,
        },
    },
});

export default theme;
