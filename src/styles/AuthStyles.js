import { StyleSheet, Dimensions } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from './GlobalStyles';

const { width, height } = Dimensions.get('window');

export const AuthStyles = StyleSheet.create({
  // Main container
  container: {
    flex: 1,
    backgroundColor: Colors.gray100,
  },

  keyboardAvoidingView: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },

  // Logo section - jeszcze bardziej zmniejszona
  logoSection: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },

  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    ...Shadows.sm,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  logoText: {
    fontSize: 24,
    color: Colors.white,
  },

  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.gray900,
    textAlign: 'center',
    marginBottom: Spacing.xs,
    letterSpacing: -0.2,
  },

  subtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray600,
    textAlign: 'center',
    lineHeight: Typography.lineHeight.normal * Typography.fontSize.sm,
    maxWidth: 260,
    marginBottom: Spacing.xs,
  },

  // Form section - bardziej kompaktowa
  formSection: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
    marginBottom: Spacing.sm,
  },

  // Input groups - bardziej kompaktowe
  inputGroup: {
    marginBottom: Spacing.md,
    position: 'relative',
  },

  inputLabel: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.gray700,
    marginBottom: 4,
    marginLeft: Spacing.xs,
  },

  input: {
    backgroundColor: Colors.gray50,
    borderWidth: 1,
    borderColor: Colors.gray200,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    fontSize: Typography.fontSize.sm,
    color: Colors.gray900,
    fontWeight: Typography.fontWeight.medium,
    minHeight: 44,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0,
    shadowRadius: 2,
    elevation: 0,
  },

  inputFocused: {
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
    shadowOpacity: 0.1,
    elevation: 2,
  },

  inputError: {
    borderColor: Colors.error,
    backgroundColor: '#fef2f2',
  },

  // Error text styling
  errorText: {
    color: Colors.error,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    marginTop: Spacing.xs,
    marginLeft: Spacing.xs,
  },

  generalError: {
    textAlign: 'center',
    marginBottom: Spacing.lg,
    padding: Spacing.md,
    backgroundColor: '#fef2f2',
    borderRadius: BorderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: Colors.error,
  },

  // Submit button - kompaktowy
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    marginTop: Spacing.sm,
    ...Shadows.sm,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },

  submitButtonDisabled: {
    backgroundColor: Colors.gray400,
    shadowOpacity: 0.05,
    elevation: 1,
  },

  submitButtonText: {
    color: Colors.white,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    letterSpacing: 0.2,
  },

  // Google Sign-In button
  googleButton: {
    backgroundColor: '#4285f4',
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    marginTop: Spacing.sm,
    ...Shadows.sm,
    shadowColor: '#4285f4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },

  googleButtonText: {
    color: Colors.white,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    letterSpacing: 0.2,
  },

  // Forgot password button
  forgotPasswordButton: {
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingVertical: Spacing.sm,
  },

  forgotPasswordText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray600,
    textDecorationLine: 'underline',
  },

  // Mode switching section - zawsze widoczna
  switchModeSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.gray50,
    borderRadius: BorderRadius.md,
    marginHorizontal: Spacing.md,
  },

  switchModeText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray600,
    marginRight: Spacing.sm,
  },

  switchModeButton: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    textDecorationLine: 'underline',
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    minHeight: 28,
  },

  // Features section - zoptymalizowana
  featuresSection: {
    marginTop: Spacing.md,
    alignItems: 'center',
    paddingBottom: Spacing.lg,
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },

  featureIcon: {
    fontSize: Typography.fontSize.sm,
    marginRight: Spacing.sm,
  },

  featureText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.gray600,
    fontWeight: Typography.fontWeight.medium,
  },

  // Dark mode variants
  containerDark: {
    backgroundColor: Colors.darkBackground,
  },

  formSectionDark: {
    backgroundColor: Colors.darkSurface,
    borderWidth: 1,
    borderColor: Colors.gray700,
  },

  inputDark: {
    backgroundColor: Colors.gray800,
    borderColor: Colors.gray600,
    color: Colors.darkText,
  },

  inputFocusedDark: {
    borderColor: Colors.primaryLight,
    backgroundColor: Colors.gray700,
  },

  inputErrorDark: {
    borderColor: Colors.error,
    backgroundColor: '#2d1b1b',
  },

  titleDark: {
    color: Colors.darkText,
  },

  subtitleDark: {
    color: Colors.darkTextSecondary,
  },

  // Loading state enhancements
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.xl,
  },

  loadingSpinner: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    ...Shadows.lg,
  },
});

export default AuthStyles;