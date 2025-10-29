# 🎨 Jak dodać logo firmy do aplikacji

## 📁 Struktura folderów
```
src/
  assets/
    images/
      logo.png          # Logo główne (dla jasnego tła)
      logo-dark.png     # Logo dla ciemnego trybu (opcjonalne)
      logo@2x.png       # Logo w rozdzielczości 2x
      logo@3x.png       # Logo w rozdzielczości 3x
```

## 📱 Wymagane rozmiary logo

### Dla logo w kole (logoContainer - 120x120px):
- **logo.png** - 80x80px (podstawowy rozmiar)
- **logo@2x.png** - 160x160px (dla wyświetlaczy Retina)
- **logo@3x.png** - 240x240px (dla najwyższej rozdzielczości)

### Dla logo poziomego w nagłówku:
- **logo-horizontal.png** - 200x60px
- **logo-horizontal@2x.png** - 400x120px
- **logo-horizontal@3x.png** - 600x180px

## 🛠️ Jak dodać logo do kodu

### 1. Dodaj pliki logo do folderu `src/assets/images/`

### 2. Zaktualizuj AuthScreen.jsx:

```jsx
import LogoImage from '../assets/images/logo.png';

// W komponencie zamiast:
<Text style={AuthStyles.logoText}>⛵</Text>

// Użyj:
<Image 
  source={LogoImage}
  style={AuthStyles.logoImage}
  resizeMode="contain"
/>
```

### 3. Dodaj style dla Image w AuthStyles.js:

```jsx
logoImage: {
  width: 80,
  height: 80,
  tintColor: Colors.white, // Opcjonalne - dla logo SVG
},
```

## 🌓 Wsparcie dla dark mode

```jsx
// Dla różnych logo w zależności od trybu:
import LogoLight from '../assets/images/logo.png';
import LogoDark from '../assets/images/logo-dark.png';

// W komponencie:
<Image 
  source={isDarkMode ? LogoDark : LogoLight}
  style={AuthStyles.logoImage}
  resizeMode="contain"
/>
```

## 🎯 Formaty plików
- **PNG** - najlepszy dla logo z przezroczystością
- **JPG** - dla logo bez przezroczystości (mniejszy rozmiar)
- **SVG** - trzeba użyć react-native-svg (zalecane dla ikon)

## ⚠️ Uwagi techniczne
1. React Native automatycznie wybiera odpowiednią rozdzielczość (@2x, @3x)
2. Pliki muszą być zaimportowane jako moduły
3. Nazwa pliku nie może zawierać spacji ani polskich znaków
4. Zalecany format: logo.png, logo-dark.png, itp.

## 🚀 Przykład implementacji

```jsx
// src/components/Logo.jsx
import React from 'react';
import { Image, useColorScheme } from 'react-native';
import LogoLight from '../assets/images/logo.png';
import LogoDark from '../assets/images/logo-dark.png';

const Logo = ({ style, size = 80 }) => {
  const isDarkMode = useColorScheme() === 'dark';
  
  return (
    <Image 
      source={isDarkMode ? LogoDark : LogoLight}
      style={[{ width: size, height: size }, style]}
      resizeMode="contain"
    />
  );
};

export default Logo;
```

Teraz możesz zastąpić emoji ⛵ swoim prawdziwym logo firmy!