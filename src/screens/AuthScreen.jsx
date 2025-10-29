import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  useColorScheme,
  Animated,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Colors, GlobalStyles, SailingTheme } from '../styles';
import AuthStyles from '../styles/AuthStyles';
import { useAuth } from '../contexts/AuthContext';

const AuthScreen = () => {
  const { signInWithEmail, signInWithGoogle, signUp } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const isDarkMode = useColorScheme() === 'dark';
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    
    // Wyczyść błąd dla tego pola
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: null,
      }));
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Google Sign-In failed:', error);
      Alert.alert('Błąd', 'Nie udało się zalogować przez Google');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAuthMode = () => {
    console.log('Toggle auth mode:', isLoginMode ? 'login -> register' : 'register -> login');
    
    // Animacja przejścia
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.7,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    setIsLoginMode(!isLoginMode);
    setErrors({});
    // Zachowaj email, ale wyczyść inne pola
    setFormData(prev => ({
      name: '',
      email: prev.email,
      password: '',
      confirmPassword: '',
    }));
  };

  const handleForgotPassword = async () => {
    if (!formData.email.trim()) {
      setErrors({ email: 'Wprowadź adres email aby zresetować hasło' });
      return;
    }

    if (!authService.isValidEmail(formData.email)) {
      setErrors({ email: 'Wprowadź prawidłowy adres email' });
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      await authService.sendPasswordResetEmail(formData.email);
      
      Alert.alert(
        'Link wysłany!',
        'Link do resetowania hasła został wysłany na Twój email!',
        [{ text: 'OK' }]
      );
    } catch (error) {
      console.error('Błąd resetowania hasła:', error);
      setErrors({ general: error.message || 'Wystąpił błąd. Spróbuj ponownie.' });
    } finally {
      setIsLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Walidacja email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email jest wymagany';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Nieprawidłowy format email';
    }

    // Walidacja hasła
    if (!formData.password) {
      newErrors.password = 'Hasło jest wymagane';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Hasło musi mieć przynajmniej 6 znaków';
    }

    // Walidacja dla rejestracji
    if (!isLoginMode) {
      if (!formData.name.trim()) {
        newErrors.name = 'Imię jest wymagane';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Potwierdź hasło';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Hasła nie są identyczne';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      if (isLoginMode) {
        // Logowanie
        await signInWithEmail(formData.email, formData.password);
        Alert.alert('Sukces!', 'Zalogowano pomyślnie!');
      } else {
        // Rejestracja
        await signUp(formData.email, formData.password, {
          name: formData.name,
          sailingExperience: 'beginner',
          preferences: {
            notifications: true,
            weatherAlerts: true,
          }
        });
        Alert.alert('Sukces!', 'Konto zostało utworzone pomyślnie!');
      }
    } catch (error) {
      console.error('Błąd uwierzytelniania:', error);
      setErrors({ general: error.message || 'Wystąpił nieoczekiwany błąd. Spróbuj ponownie.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[
        AuthStyles.container,
        isDarkMode && AuthStyles.containerDark,
        { backgroundColor: isDarkMode ? Colors.darkBackground : Colors.gray100 }
      ]}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={AuthStyles.keyboardAvoidingView}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 20}
        >
          <ScrollView
            contentContainerStyle={AuthStyles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
            alwaysBounceVertical={false}
          >
            {/* Logo Section - Enhanced */}
            <View style={AuthStyles.logoSection}>
              {/* Logo Container - tu będziesz mógł dodać swoje logo */}
              <View style={AuthStyles.logoContainer}>
                <Text style={AuthStyles.logoText}>⛵</Text>
              </View>
              
              <Text style={[
                AuthStyles.title,
                isDarkMode && AuthStyles.titleDark
              ]}>
                Kocham Żagle
              </Text>
              <Text style={[
                AuthStyles.subtitle,
                isDarkMode && AuthStyles.subtitleDark
              ]}>
                {isLoginMode ? 'Witaj ponownie, żeglarzu!' : 'Dołącz do społeczności żeglarzy'}
              </Text>
            </View>

            {/* Form Section - Modernized */}
            <Animated.View 
              style={[
                AuthStyles.formSection,
                isDarkMode && AuthStyles.formSectionDark,
                { opacity: fadeAnim }
              ]}
            >
              {/* Nazwa (tylko dla rejestracji) */}
              {!isLoginMode && (
                <View style={AuthStyles.inputGroup}>
                  <Text style={[
                    AuthStyles.inputLabel,
                    { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray700 }
                  ]}>
                    Imię
                  </Text>
                  <TextInput
                    style={[
                      AuthStyles.input,
                      isDarkMode && AuthStyles.inputDark,
                      focusedField === 'name' && (isDarkMode ? AuthStyles.inputFocusedDark : AuthStyles.inputFocused),
                      errors.name && (isDarkMode ? AuthStyles.inputErrorDark : AuthStyles.inputError),
                    ]}
                    placeholder="Wpisz swoje imię"
                    placeholderTextColor={isDarkMode ? Colors.gray500 : Colors.gray400}
                    value={formData.name}
                    onChangeText={(text) => handleInputChange('name', text)}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    autoCapitalize="words"
                    returnKeyType="next"
                  />
                  {errors.name && (
                    <Text style={AuthStyles.errorText}>{errors.name}</Text>
                  )}
                </View>
              )}

              {/* Email */}
              <View style={AuthStyles.inputGroup}>
                <Text style={[
                  AuthStyles.inputLabel,
                  { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray700 }
                ]}>
                  Email
                </Text>
                <TextInput
                  style={[
                    AuthStyles.input,
                    isDarkMode && AuthStyles.inputDark,
                    focusedField === 'email' && (isDarkMode ? AuthStyles.inputFocusedDark : AuthStyles.inputFocused),
                    errors.email && (isDarkMode ? AuthStyles.inputErrorDark : AuthStyles.inputError),
                  ]}
                  placeholder="twoj.email@example.com"
                  placeholderTextColor={isDarkMode ? Colors.gray500 : Colors.gray400}
                  value={formData.email}
                  onChangeText={(text) => handleInputChange('email', text)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  returnKeyType="next"
                />
                {errors.email && (
                  <Text style={AuthStyles.errorText}>{errors.email}</Text>
                )}
              </View>

              {/* Hasło */}
              <View style={AuthStyles.inputGroup}>
                <Text style={[
                  AuthStyles.inputLabel,
                  { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray700 }
                ]}>
                  Hasło
                </Text>
                <TextInput
                  style={[
                    AuthStyles.input,
                    isDarkMode && AuthStyles.inputDark,
                    focusedField === 'password' && (isDarkMode ? AuthStyles.inputFocusedDark : AuthStyles.inputFocused),
                    errors.password && (isDarkMode ? AuthStyles.inputErrorDark : AuthStyles.inputError),
                  ]}
                  placeholder="Minimum 6 znaków"
                  placeholderTextColor={isDarkMode ? Colors.gray500 : Colors.gray400}
                  value={formData.password}
                  onChangeText={(text) => handleInputChange('password', text)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  secureTextEntry
                  returnKeyType={isLoginMode ? "done" : "next"}
                />
                {errors.password && (
                  <Text style={AuthStyles.errorText}>{errors.password}</Text>
                )}
              </View>

              {/* Potwierdź hasło (tylko dla rejestracji) */}
              {!isLoginMode && (
                <View style={AuthStyles.inputGroup}>
                  <Text style={[
                    AuthStyles.inputLabel,
                    { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray700 }
                  ]}>
                    Potwierdź hasło
                  </Text>
                  <TextInput
                    style={[
                      AuthStyles.input,
                      isDarkMode && AuthStyles.inputDark,
                      focusedField === 'confirmPassword' && (isDarkMode ? AuthStyles.inputFocusedDark : AuthStyles.inputFocused),
                      errors.confirmPassword && (isDarkMode ? AuthStyles.inputErrorDark : AuthStyles.inputError),
                    ]}
                    placeholder="Powtórz hasło"
                    placeholderTextColor={isDarkMode ? Colors.gray500 : Colors.gray400}
                    value={formData.confirmPassword}
                    onChangeText={(text) => handleInputChange('confirmPassword', text)}
                    onFocus={() => setFocusedField('confirmPassword')}
                    onBlur={() => setFocusedField(null)}
                    secureTextEntry
                    returnKeyType="done"
                  />
                  {errors.confirmPassword && (
                    <Text style={AuthStyles.errorText}>{errors.confirmPassword}</Text>
                  )}
                </View>
              )}

              {/* Błąd ogólny */}
              {errors.general && (
                <Text style={[AuthStyles.errorText, AuthStyles.generalError]}>
                  {errors.general}
                </Text>
              )}

              {/* Przycisk Submit - Enhanced */}
              <TouchableOpacity
                style={[
                  AuthStyles.submitButton,
                  isLoading && AuthStyles.submitButtonDisabled,
                ]}
                onPress={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <ActivityIndicator size="small" color={Colors.white} style={{ marginRight: 8 }} />
                    <Text style={AuthStyles.submitButtonText}>
                      {isLoginMode ? 'Logowanie...' : 'Tworzenie konta...'}
                    </Text>
                  </View>
                ) : (
                  <Text style={AuthStyles.submitButtonText}>
                    {isLoginMode ? 'Zaloguj się' : 'Stwórz konto'}
                  </Text>
                )}
              </TouchableOpacity>
            </Animated.View>

            {/* Google Sign-In Button */}
            <TouchableOpacity
              style={[AuthStyles.googleButton]}
              onPress={handleGoogleSignIn}
              disabled={isLoading}
            >
              <Text style={AuthStyles.googleButtonText}>
                🔑 Zaloguj przez Google
              </Text>
            </TouchableOpacity>

            {/* Forgot Password - Only in login mode */}
            {isLoginMode && (
              <TouchableOpacity 
                onPress={handleForgotPassword}
                style={AuthStyles.forgotPasswordButton}
                disabled={isLoading}
              >
                <Text style={[
                  AuthStyles.forgotPasswordText,
                  { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray600 }
                ]}>
                  Zapomniałeś hasła?
                </Text>
              </TouchableOpacity>
            )}

            {/* Przełączanie trybu - Enhanced */}
            <View style={AuthStyles.switchModeSection}>
              <Text style={[
                AuthStyles.switchModeText,
                { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray600 }
              ]}>
                {isLoginMode ? 'Nie masz jeszcze konta?' : 'Masz już konto?'}
              </Text>
              <TouchableOpacity 
                onPress={toggleAuthMode}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                style={{ padding: 4 }}
              >
                <Text style={[
                  AuthStyles.switchModeButton,
                  { color: isDarkMode ? Colors.primaryLight : Colors.primary }
                ]}>
                  {isLoginMode ? 'Zarejestruj się' : 'Zaloguj się'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Features Section - Only in login mode for space */}
            {isLoginMode && (
              <View style={AuthStyles.featuresSection}>
                <View style={AuthStyles.featureItem}>
                  <Text style={AuthStyles.featureIcon}>🌊</Text>
                  <Text style={[
                    AuthStyles.featureText,
                    { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray600 }
                  ]}>
                    Połącz się z innymi żeglarzami
                  </Text>
                </View>
                <View style={AuthStyles.featureItem}>
                  <Text style={AuthStyles.featureIcon}>⚓</Text>
                  <Text style={[
                    AuthStyles.featureText,
                    { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray600 }
                  ]}>
                    Planuj swoje wyprawy żeglarskie
                  </Text>
                </View>
                <View style={AuthStyles.featureItem}>
                  <Text style={AuthStyles.featureIcon}>🧭</Text>
                  <Text style={[
                    AuthStyles.featureText,
                    { color: isDarkMode ? Colors.darkTextSecondary : Colors.gray600 }
                  ]}>
                    Śledź pogodę i warunki na morzu
                  </Text>
                </View>
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default AuthScreen;