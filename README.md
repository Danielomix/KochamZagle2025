# Kocham Żagle 🚢⛵

Aplikacja mobilna React Native do nauki żeglarstwa i zarządzania kursami, napisana w TypeScript.

## 🎯 Cel aplikacji

Aplikacja umożliwia naukę żeglarstwa poprzez:
- **Część teoretyczną**: materiały edukacyjne, testy, quizy
- **Część praktyczną**: rezerwacje kursów i szkoleń żeglarskich

### Role użytkowników:
- **👑 Admin**: Zarządza kursami, testami i raportami
- **🧭 Instruktor**: Prowadzi kursy i monitoruje postęp uczestników  
- **⛵ Klient**: Uczestniczy w kursach, rozwiązuje testy

# 🏄‍♂️ Kocham Żagle - React Native Sailing App

Aplikacja mobilna React Native do nauki żeglarstwa i zarządzania kursami, z podziałem na część teoretyczną i praktyczną.

## 🎯 Opis projektu

Aplikacja dla miłośników żeglarstwa oferująca:
- **Część teoretyczną**: materiały edukacyjne, testy, quizy
- **Część praktyczną**: rezerwacje kursów i szkoleń
- **System ról**: admin, instruktor, klient
- **Autoryzacja Google** + email/hasło
- **Panel administracyjny** z raportami Excel

## � Role użytkowników

### 👑 Admin
- Tworzy i edytuje kursy teoretyczne i praktyczne
- Tworzy testy i quizy
- Przegląda statystyki i raporty
- Eksportuje raporty do Excel

### 🧭 Instruktor
- Widzi przydzielone kursy i zapisanych kursantów
- Oznacza postęp uczestników
- Komunikuje się z klientami

### ⛵ Klient
- Loguje się przez Google lub email/hasło
- Widzi listę kursów praktycznych i teoretycznych
- Dokonuje rezerwacji (jeśli ma dostęp)
- Rozwiązuje testy i quizy

## ⚙️ Technologie

- **React Native CLI** (bez Expo)
- **TypeScript**
- **Firebase (Firestore + Auth + Storage)**
- **Google Authentication**
- **React Navigation**
- **React Hook Form + Zod**
- **Victory Native** (wykresy)
- **xlsx** (eksport Excel)

## 🛠 Instalacja

### Wymagania wstępne

- Node.js >= 16
- React Native CLI
- Xcode (macOS)
- Android Studio
- CocoaPods (iOS)

### 1. Klonowanie repozytorium

```bash
git clone https://github.com/your-username/kocham_zagle.git
cd kocham_zagle
```

### 2. Instalacja zależności

```bash
npm install
```

### 3. Konfiguracja Firebase

#### 3.1 Utwórz projekt Firebase
1. Idź do [Firebase Console](https://console.firebase.google.com/)
2. Utwórz nowy projekt "kocham-zagle"
3. Włącz Authentication i Firestore Database

#### 3.2 Konfiguracja Android
1. Dodaj aplikację Android w Firebase Console
2. Pobierz `google-services.json`
3. Umieść w `android/app/google-services.json`

#### 3.3 Konfiguracja iOS
1. Dodaj aplikację iOS w Firebase Console
2. Pobierz `GoogleService-Info.plist`
3. Dodaj do projektu Xcode w `ios/KochamZagle/`

### 4. Uruchomienie

```bash
# Metro Bundler
npm start

# iOS
npm run ios

# Android
npm run android
```

## 🚀 Status funkcjonalności

### ✅ Zaimplementowane
- [x] Konfiguracja TypeScript
- [x] Firebase Authentication
- [x] Google Sign-In
- [x] AuthContext z systemem ról
- [x] Modele danych TypeScript

### 🔄 W trakcie
- [ ] React Navigation
- [ ] Ekrany autoryzacji
- [ ] Dashboard administracyjny

**Powodzenia w żeglarstwie! ⛵🌊**

### Uruchamianie

#### Metro Bundler
```bash
npm start
# lub
npx react-native start
```

#### iOS (wymaga macOS i Xcode)
```bash
npm run ios
# lub
npx react-native run-ios
```

#### Android (wymaga Android Studio i emulatora/urządzenia)
```bash
npm run android
# lub
npx react-native run-android
```

## 📱 Funkcjonalności

- [x] Ekran powitalny z motywem żeglarskim
- [ ] Nawigacja między ekranami
- [ ] Informacje o pogodzie dla żeglarzy
- [ ] Kalendarz regatowych wydarzeń
- [ ] Słownik terminów żeglarskich

## 🛠️ Technologie

- React Native 0.82.1
- React 19.1.1
- Metro Bundler
- JavaScript (JSX)

## 📋 Struktura Projektu

```
kocham_zagle/
├── App.jsx              # Główny komponent aplikacji
├── index.js             # Punkt wejścia aplikacji
├── package.json         # Zależności i skrypty
├── babel.config.js      # Konfiguracja Babel
├── metro.config.js      # Konfiguracja Metro bundler
└── .github/
    └── copilot-instructions.md
```

## 🔧 Konfiguracja Środowiska

### iOS Setup
1. Zainstaluj Xcode z App Store
2. Zainstaluj Xcode Command Line Tools:
```bash
xcode-select --install
```
3. Zainstaluj CocoaPods:
```bash
sudo gem install cocoapods
```

### Android Setup
1. Zainstaluj Android Studio
2. Skonfiguruj Android SDK
3. Utwórz wirtualne urządzenie (AVD)
4. Ustaw zmienne środowiskowe:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

## 🚨 Rozwiązywanie Problemów

### Metro Bundler nie uruchamia się
```bash
npx react-native start --reset-cache
```

### Problemy z zależnościami
```bash
rm -rf node_modules
npm install --legacy-peer-deps
```

### Problemy z iOS
```bash
cd ios && pod install && cd ..
```

## 🤝 Wkład w Projekt

1. Utwórz fork projektu
2. Stwórz branch dla nowej funkcjonalności
3. Zatwierdź zmiany
4. Wyślij Pull Request

## 📄 Licencja

Ten projekt jest licencjonowany na licencji MIT.

## 🧭 Planowane Funkcjonalności

- [ ] Integracja z OpenWeatherMap API
- [ ] Mapa z markerami portów
- [ ] System oceny warunków wiatrowych
- [ ] Społeczność żeglarzy
- [ ] Logowanie rejsów