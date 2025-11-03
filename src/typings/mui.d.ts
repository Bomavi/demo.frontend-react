interface Gradietns {
  primary: string;
  secondary: string;
}

interface MuiThemeSizes {
  footer: number;
}

declare type MUIThemeType = 'light' | 'dark';

declare global {
  declare module '@mui/material/styles/createTheme' {
    interface Theme {
      gradients: Gradietns;
      sizes: MuiThemeSizes;
    }
    // allow configuration using `createTheme`
    interface ThemeOptions {
      gradients?: Gradietns;
      sizes?: MuiThemeSizes;
    }
  }
}
