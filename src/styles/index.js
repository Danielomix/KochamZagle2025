// Główny plik stylów dla aplikacji Kocham Żagle
// Importuje i eksportuje wszystkie style z jednego miejsca

export {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  GlobalStyles,
  SailingTheme,
} from './GlobalStyles';

export { AuthStyles } from './AuthStyles';

// Re-export domyślny export z GlobalStyles
export { default as Styles } from './GlobalStyles';