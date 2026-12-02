import '@mui/material/styles';
import { PaletteColor, PaletteColorOptions } from '@/components/theme/types';

declare module '@mui/material/styles' {

    // Add custom color shades types
    export interface Palette extends Record<string, PaletteColor> { }

    // Use this for passing configuration into createTheme
    export interface PaletteOptions extends Record<string, PaletteColorOptions> { }

}
