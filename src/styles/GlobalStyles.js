import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Kolory globalne
export const Colors = {
  // Kolory główne - motyw żeglarski
  primary: '#1e40af',        // Głęboki niebieski
  primaryLight: '#3b82f6',   // Jasny niebieski
  primaryDark: '#1e3a8a',    // Ciemny niebieski
  
  // Kolory żeglarskie
  oceanBlue: '#0369a1',      // Niebieski ocean
  seaGreen: '#059669',       // Zielony morski
  sandBeige: '#f3f4f6',      // Beżowy piasek
  sunsetOrange: '#ea580c',   // Pomarańczowy zachód
  
  // Kolory neutralne
  white: '#ffffff',
  black: '#000000',
  gray100: '#f3f4f6',
  gray200: '#e5e7eb',
  gray300: '#d1d5db',
  gray400: '#9ca3af',
  gray500: '#6b7280',
  gray600: '#4b5563',
  gray700: '#374151',
  gray800: '#1f2937',
  gray900: '#111827',
  
  // Kolory dark mode
  darkBackground: '#0f172a',
  darkSurface: '#1e293b',
  darkText: '#cbd5e1',
  darkTextSecondary: '#94a3b8',
  
  // Kolory systemowe
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
};

// Typografia
export const Typography = {
  // Rozmiary czcionek
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  
  // Wagi czcionek
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  
  // Wysokości linii
  lineHeight: {
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
};

// Odstępy
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
  '4xl': 80,
  '5xl': 96,
};

// Border radius
export const BorderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

// Cienie
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 8,
  },
};

// Style globalne
export const GlobalStyles = StyleSheet.create({
  // Kontenery
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  
  containerDark: {
    flex: 1,
    backgroundColor: Colors.darkBackground,
  },
  
  safeArea: {
    flex: 1,
  },
  
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  centeredWithPadding: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  
  // Sekcje
  section: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  
  sectionHeader: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  
  // Karty
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    margin: Spacing.md,
    ...Shadows.md,
  },
  
  cardDark: {
    backgroundColor: Colors.darkSurface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    margin: Spacing.md,
    ...Shadows.lg,
  },
  
  // Przyciski
  button: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  
  buttonPrimary: {
    backgroundColor: Colors.primary,
  },
  
  buttonSecondary: {
    backgroundColor: Colors.gray200,
    borderWidth: 1,
    borderColor: Colors.gray300,
  },
  
  buttonDanger: {
    backgroundColor: Colors.error,
  },
  
  buttonDisabled: {
    backgroundColor: Colors.gray300,
    opacity: 0.6,
  },
  
  // Tekst przycisków
  buttonText: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.white,
    textAlign: 'center',
  },
  
  buttonTextSecondary: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.gray700,
    textAlign: 'center',
  },
  
  // Pola tekstowe
  input: {
    borderWidth: 1,
    borderColor: Colors.gray300,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    fontSize: Typography.fontSize.base,
    backgroundColor: Colors.white,
    minHeight: 48,
  },
  
  inputFocused: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  
  inputError: {
    borderColor: Colors.error,
    borderWidth: 2,
  },
  
  inputDark: {
    backgroundColor: Colors.darkSurface,
    borderColor: Colors.gray600,
    color: Colors.darkText,
  },
  
  // Etykiety
  label: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.gray700,
    marginBottom: Spacing.xs,
  },
  
  labelDark: {
    color: Colors.darkText,
  },
  
  // Tytuły
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.gray900,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  
  titleDark: {
    color: Colors.white,
  },
  
  subtitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.gray600,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  
  subtitleDark: {
    color: Colors.darkTextSecondary,
  },
  
  // Tekst zwykły
  text: {
    fontSize: Typography.fontSize.base,
    color: Colors.gray700,
    lineHeight: Typography.lineHeight.normal * Typography.fontSize.base,
  },
  
  textDark: {
    color: Colors.darkText,
  },
  
  textCenter: {
    textAlign: 'center',
  },
  
  textSmall: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray500,
  },
  
  textSmallDark: {
    color: Colors.darkTextSecondary,
  },
  
  // Linki
  link: {
    color: Colors.primary,
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.medium,
  },
  
  linkUnderline: {
    textDecorationLine: 'underline',
  },
  
  // Komunikaty o błędach
  errorText: {
    color: Colors.error,
    fontSize: Typography.fontSize.sm,
    marginTop: Spacing.xs,
  },
  
  successText: {
    color: Colors.success,
    fontSize: Typography.fontSize.sm,
    marginTop: Spacing.xs,
  },
  
  // Separatory
  separator: {
    height: 1,
    backgroundColor: Colors.gray200,
    marginVertical: Spacing.md,
  },
  
  separatorDark: {
    backgroundColor: Colors.gray700,
  },
  
  // Nawigacja
  header: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    ...Shadows.sm,
  },
  
  headerTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.white,
    textAlign: 'center',
  },
  
  // Row/Column layouts
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  rowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  column: {
    flexDirection: 'column',
  },
  
  // Marginesy
  mt: {
    marginTop: Spacing.md,
  },
  
  mb: {
    marginBottom: Spacing.md,
  },
  
  mv: {
    marginVertical: Spacing.md,
  },
  
  mh: {
    marginHorizontal: Spacing.md,
  },
  
  // Padding
  pt: {
    paddingTop: Spacing.md,
  },
  
  pb: {
    paddingBottom: Spacing.md,
  },
  
  pv: {
    paddingVertical: Spacing.md,
  },
  
  ph: {
    paddingHorizontal: Spacing.md,
  },
});

// Styl specjalny dla żeglarzy
export const SailingTheme = StyleSheet.create({
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
    minHeight: 400,
  },
  
  sailIcon: {
    fontSize: Typography.fontSize['4xl'],
    marginBottom: Spacing.md,
  },
  
  welcomeTitle: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  
  welcomeSubtitle: {
    fontSize: Typography.fontSize.lg,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  
  welcomeDescription: {
    fontSize: Typography.fontSize.base,
    textAlign: 'center',
    maxWidth: 300,
  },
  
  oceanGradient: {
    background: `linear-gradient(135deg, ${Colors.oceanBlue} 0%, ${Colors.primary} 100%)`,
  },
});

export default {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  GlobalStyles,
  SailingTheme,
};