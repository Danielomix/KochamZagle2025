# 🔍 Jak sprawdzić SHA-1 w Firebase Console

## 📋 Krok po kroku weryfikacja

### 1. **Wejdź do Firebase Console**
```
🌐 https://console.firebase.google.com/
```

### 2. **Wybierz swój projekt**
- Kliknij na projekt **"kocham-zagle"** (lub jak nazwałeś swój projekt)

### 3. **Przejdź do ustawień projektu**
- Kliknij **⚙️ ikona koła zębatego** (Project Settings)
- Lub przejdź bezpośrednio: `Project Settings` w lewym menu

### 4. **Sprawdź aplikacje**
- W zakładce **"General"** znajdź sekcję **"Your apps"**
- Powinieneś zobaczyć:
  - 📱 **iOS app**: `org.reactjs.native.example.KochamZagle`
  - 🤖 **Android app**: `com.kochamzagle` (lub twój package name)

### 5. **Sprawdź SHA-1 dla Android**
- Kliknij na **Android app**
- W sekcji **"SHA certificate fingerprints"** powinieneś zobaczyć:

```
✅ SHA-1: 5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25
```

### 6. **Jeśli SHA-1 nie ma - dodaj go**

#### A) Kliknij **"Add fingerprint"**
#### B) Wklej SHA-1:
```
5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25
```
#### C) Kliknij **"Save"**

### 7. **WAŻNE: Pobierz nowy google-services.json**
⚠️ **Po dodaniu SHA-1 MUSISZ pobrać nowy plik!**

1. W sekcji Android app kliknij **📥 "google-services.json"**
2. Pobierz plik
3. Zastąp stary plik w `android/app/google-services.json`

## 🔍 Co sprawdzić jeśli Google Sign-In nie działa

### Sprawdź logi aplikacji Android:
```bash
npx react-native log-android
```

### Typowe błędy i rozwiązania:

#### ❌ **"DEVELOPER_ERROR"**
```
Przyczyna: Brak SHA-1 lub nieprawidłowy
Rozwiązanie: Dodaj poprawny SHA-1 do Firebase
```

#### ❌ **"SIGN_IN_CANCELLED"**
```
Przyczyna: Użytkownik anulował logowanie
Rozwiązanie: To normalne zachowanie
```

#### ❌ **"NETWORK_ERROR"**
```
Przyczyna: Brak internetu
Rozwiązanie: Sprawdź połączenie
```

#### ❌ **"SIGN_IN_FAILED"**
```
Przyczyna: Nieprawidłowa konfiguracja
Rozwiązanie: Sprawdź google-services.json i SHA-1
```

## 🧪 Test konfiguracji

### 1. **Sprawdź SHA-1 lokalnie**
```bash
npm run android:sha1
```

### 2. **Porównaj z Firebase Console**
- Lokalny SHA-1: `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25`
- Firebase Console: powinien być identyczny

### 3. **Sprawdź google-services.json**
```bash
cat android/app/google-services.json | grep project_id
```
Powinno pokazać twój project_id z Firebase.

### 4. **Test aplikacji**
```bash
# Clean rebuild
npm run android:clean
npm run android

# Sprawdź logi w czasie rzeczywistym
npx react-native log-android
```

## 📱 Screenshot lokalizacji w Firebase

```
Firebase Console
├── 🏠 Project Overview
├── ⚙️ Project Settings  ← TUTAJ!
│   ├── General
│   │   └── Your apps
│   │       ├── 📱 iOS app
│   │       └── 🤖 Android app  ← SPRAWDŹ SHA-1
│   ├── Users and permissions
│   └── Service accounts
├── 🔐 Authentication
└── 🗄️ Firestore Database
```

## ✅ Checklist weryfikacji

- [ ] Projekt istnieje w Firebase Console
- [ ] Android app dodana do projektu
- [ ] SHA-1 fingerprint dodany do Android app
- [ ] Nowy google-services.json pobrany i zastąpiony
- [ ] Aplikacja przebudowana po zmianie pliku
- [ ] Test Google Sign-In na fizycznym urządzeniu

---

**🎯 Po sprawdzeniu tych punktów Google Sign-In powinien działać!**