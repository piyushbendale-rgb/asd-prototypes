
export type Palette = {
    accent1: PaletteColor,
    accent2: PaletteColor,
    elevation: PaletteColor,
    red: PaletteColor,
    pink: PaletteColor,
    purple: PaletteColor,
    deepPurple: PaletteColor,
    indigo: PaletteColor,
    blue: PaletteColor,
    lightBlue: PaletteColor,
    cyan: PaletteColor,
    teal: PaletteColor,
    green: PaletteColor,
    lightGreen: PaletteColor,
    lime: PaletteColor,
    yellow: PaletteColor,
    amber: PaletteColor,
    orange: PaletteColor,
    deepOrange: PaletteColor,
    brown: PaletteColor,
    blueGrey: PaletteColor,
    greyColor: PaletteColor,
    black: PaletteColor,
    dev: PaletteColor,
    athos: PaletteColor
}

// Use this for passing configuration into createTheme
export type PaletteOptions = {
    accent1: PaletteColorOptions,
    accent2: PaletteColorOptions,
    elevation: PaletteColorOptions,
    red: PaletteColorOptions,
    pink: PaletteColorOptions,
    purple: PaletteColorOptions,
    deepPurple: PaletteColorOptions,
    indigo: PaletteColorOptions,
    blue: PaletteColorOptions,
    lightBlue: PaletteColorOptions,
    cyan: PaletteColorOptions,
    teal: PaletteColorOptions,
    green: PaletteColorOptions,
    lightGreen: PaletteColorOptions,
    lime: PaletteColorOptions,
    yellow: PaletteColorOptions,
    amber: PaletteColorOptions,
    orange: PaletteColorOptions,
    deepOrange: PaletteColorOptions,
    brown: PaletteColorOptions,
    blueGrey: PaletteColorOptions,
    greyColor: PaletteColorOptions,
    black: PaletteColorOptions,
    dev: PaletteColorOptions,
    athos: PaletteColorOptions,
}

export type PaletteColor = {
    main: string;
    accent1: string,
    light: string;
    light2: string;
    light3: string;
    light4: string;
    light5: string;
    dark: string;
    dark2: string;
    dark3: string;
    dark4: string;
    dark5: string;
    accent: string;
    accent2: string;
    accent3: string;
    accent4: string;
    contrastText: string;
    darkContrastText: string;
    custom01?: string;
    custom02?: string;
    custom03?: string;
    custom04?: string;
    custom05?: string;
    custom06?: string;
    custom07?: string;
    custom08?: string;
    custom09?: string;
    custom10?: string;
    custom11?: string;
    custom12?: string;
    custom13?: string;
}

export type PaletteColorOptions = {
    main: string;
    accent1?: string,
    light?: string;
    light2?: string;
    light3?: string;
    light4?: string;
    light5?: string;
    dark?: string;
    dark2?: string;
    dark3?: string;
    dark4?: string;
    dark5?: string;
    accent?: string;
    accent2?: string;
    accent3?: string;
    accent4?: string;
    contrastText?: string;
    darkContrastText?: string;
    custom01?: string;
    custom02?: string;
    custom03?: string;
    custom04?: string;
    custom05?: string;
    custom06?: string;
    custom07?: string;
    custom08?: string;
    custom09?: string;
    custom10?: string;
    custom11?: string;
    custom12?: string;
    custom13?: string;
}
