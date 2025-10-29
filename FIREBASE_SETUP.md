# Konfiguracja Firebase dla Kocham Żagle

## 🔥 Firebase Setup - Instrukcje krok po kroku

### 1. Stwórz projekt Firebase
1. Idź do [Firebase Console](https://console.firebase.google.com/)
2. Kliknij "Create a project" lub "Dodaj projekt"
3. Nazwij projekt: `kocham-zagle` (lub dowolnie)
4. Włącz Google Analytics (opcjonalne)
5. Kliknij "Create project"

### 2. Konfiguracja Authentication
1. W Firebase Console, idź do **Authentication**
2. Kliknij **Get started**
3. Przejdź do zakładki **Sign-in method**
4. Włącz **Email/Password** authentication
5. Zapisz zmiany

### 3. Konfiguracja Firestore Database
1. W Firebase Console, idź do **Firestore Database**
2. Kliknij **Create database**
3. Wybierz **Start in test mode** (na początek)
4. Wybierz lokalizację (np. europe-west3 dla Polski)
5. Kliknij **Done**

### 4. Dodaj aplikację iOS
1. W Firebase Console, kliknij ikonę iOS (⚪)
2. **iOS bundle ID**: `com.kochamzagle` (lub zmień w ios/KochamZagle.xcodeproj)
3. **App nickname**: `Kocham Żagle iOS`
4. Pobierz plik `GoogleService-Info.plist`
5. **WAŻNE**: Skopiuj `GoogleService-Info.plist` do `ios/KochamZagle/`

### 5. Dodaj aplikację Android
1. W Firebase Console, kliknij ikonę Android (🤖)
2. **Android package name**: `com.kochamzagle`
3. **App nickname**: `Kocham Żagle Android`
4. Pobierz plik `google-services.json`
5. **WAŻNE**: Skopiuj `google-services.json` do `android/app/`

### 6. Zbuduj aplikację
```bash
# iOS
cd ios && pod install && cd ..
npx react-native run-ios

# Android
npx react-native run-android
```

## 📱 Test Authentication
1. Uruchom aplikację
2. Spróbuj zarejestrować nowe konto
3. Sprawdź w Firebase Console -> Authentication czy użytkownik został dodany
4. Sprawdź w Firebase Console -> Firestore czy zostały utworzone dokumenty

## 🔒 Bezpieczeństwo (Produkcja)
Przed wdrożeniem na produkcję:

### Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can only read/write their own sailing logs
    match /sailing_logs/{logId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### Firebase Authentication Settings
1. W Firebase Console -> Authentication -> Settings
2. Ustaw **Authorized domains** tylko na swoje domeny
3. Skonfiguruj **Email templates** (welcome, reset password)
4. Włącz **Email enumeration protection**

## 🚀 Następne kroki
- [ ] Dodaj email verification
- [ ] Dodaj profile photos (Firebase Storage)
- [ ] Dodaj push notifications (Firebase Messaging)
- [ ] Dodaj analytics (Firebase Analytics)
- [ ] Dodaj crashlytics (Firebase Crashlytics)

## 🆘 Troubleshooting

### iOS Build Issues
```bash
# Wyczyść cache
cd ios
rm -rf build/ Pods/ Podfile.lock
pod install
cd ..
npx react-native clean
```

### Android Build Issues
```bash
# Wyczyść cache
cd android
./gradlew clean
cd ..
npx react-native clean
```

### Firebase Connection Issues
1. Sprawdź czy pliki konfiguracyjne są w odpowiednich lokalizacjach
2. Sprawdź bundle ID / package name
3. Sprawdź czy Firebase projekt ma włączone odpowiednie usługi
4. Sprawdź logi: `npx react-native log-ios` lub `npx react-native log-android`