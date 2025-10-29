# 🔐 Google Sign-In SHA-1 Configuration

## ⚠️ WAŻNE: SHA-1 Fingerprint dla Android

Google Sign-In wymaga dodania SHA-1 fingerprint w Firebase Console dla aplikacji Android.

## 📋 Kroki konfiguracji

### 1. Wygeneruj SHA-1 fingerprint

```bash
cd android
./gradlew signingReport
```

### 2. Znajdź SHA-1 w wynikach

Poszukaj sekcji podobnej do tej:

```
Variant: debug
Config: debug
Store: ~/.android/debug.keystore
Alias: AndroidDebugKey
MD5: XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX:XX
SHA1: AA:BB:CC:DD:EE:FF:00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD  ← SKOPIUJ TEN!
SHA-256: ...
```

**Skopiuj cały ciąg SHA1** (20 bajtów oddzielonych dwukropkami)

### 3. Dodaj SHA-1 do Firebase

1. **Firebase Console** → https://console.firebase.google.com/
2. **Wybierz swój projekt** "kocham-zagle"
3. **⚙️ Project Settings** → **Your apps**
4. **Znajdź aplikację Android** 
5. **Kliknij "Add fingerprint"**
6. **Wklej SHA-1** i zapisz

### 4. Pobierz nowy google-services.json

⚠️ **KRYTYCZNE**: Po dodaniu SHA-1 musisz pobrać NOWY `google-services.json`!

1. W Firebase Console → **Your apps** → **Android app**
2. **📥 Download google-services.json**
3. **Zastąp** plik w `android/app/google-services.json`

### 5. Wyczyść cache i rebuild

```bash
cd android
./gradlew clean
cd ..
npx react-native start --reset-cache
npx react-native run-android
```

## 🛠 Skrypty pomocnicze

Dodaj do `package.json`:

```json
{
  "scripts": {
    "android:sha1": "cd android && ./gradlew signingReport | grep -A 3 -B 3 SHA1",
    "android:clean": "cd android && ./gradlew clean"
  }
}
```

Użycie:
```bash
npm run android:sha1
```

## 🔍 Troubleshooting

### ❌ Google Sign-In nie działa
- ✅ Sprawdź czy SHA-1 jest w Firebase Console
- ✅ Pobierz nowy google-services.json po dodaniu SHA-1
- ✅ Clean + rebuild aplikacji
- ✅ Testuj na fizycznym urządzeniu (nie emulatorze)

### ❌ Nie widzę SHA-1 w wynikach
```bash
# Upewnij się że debug keystore istnieje
ls -la ~/.android/debug.keystore

# Jeśli nie istnieje, wygeneruj go:
keytool -genkey -v -keystore ~/.android/debug.keystore -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -storepass android -keypass android
```

### ❌ Błąd "DEVELOPER_ERROR" w Google Sign-In
- Nieprawidłowy SHA-1 fingerprint
- Stary google-services.json (pobierz nowy!)
- Testowanie na emulatorze (użyj fizycznego urządzenia)

## 📱 Testowanie

1. **Uruchom na fizycznym urządzeniu Android**
2. **Kliknij Google Sign-In**
3. **Sprawdź logi**:
```bash
npx react-native log-android
```

## 🚀 Production

Dla wersji produkcyjnej wygeneruj osobny keystore:

```bash
keytool -genkey -v -keystore release-key.keystore -alias release-alias -keyalg RSA -keysize 2048 -validity 10000
```

Dodaj jego SHA-1 również do Firebase Console!

---

**🎯 Po wykonaniu tych kroków Google Sign-In powinien działać poprawnie!**