# Build Guide for AI App Builder

This guide explains how to build the Android APK for AI App Builder.

## Prerequisites

Building Android applications requires a proper development environment. You cannot build APKs directly from Termux on Android.

### Required Software

1. **Operating System**:
   - Windows 10/11
   - macOS 10.14+
   - Linux (Ubuntu 20.04+ recommended)

2. **Java Development Kit (JDK)**:
   - JDK 17 or higher
   - Download from: https://www.oracle.com/java/technologies/downloads/

3. **Node.js**:
   - Version 20 or higher
   - Download from: https://nodejs.org/

4. **Android Studio**:
   - Latest version
   - Download from: https://developer.android.com/studio
   - Required components:
     - Android SDK Platform 34
     - Android SDK Build-Tools
     - Android SDK Platform-Tools
     - Android SDK Command-line Tools
     - Android Emulator (optional, for testing)

5. **Git**:
   - For cloning the repository
   - Download from: https://git-scm.com/

## Environment Setup

### 1. Install Java

#### Windows:
```powershell
# Download and install from Oracle website
# Then add to PATH in System Environment Variables
```

#### macOS:
```bash
brew install openjdk@17
```

#### Linux:
```bash
sudo apt update
sudo apt install openjdk-17-jdk
```

Verify installation:
```bash
java -version
```

### 2. Install Android Studio

1. Download Android Studio from the official website
2. Run the installer
3. During setup, select:
   - Android SDK
   - Android SDK Platform
   - Android Virtual Device (optional)

### 3. Configure Android SDK

Set environment variables:

#### Windows (PowerShell):
```powershell
$env:ANDROID_HOME = "C:\Users\YourUsername\AppData\Local\Android\Sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools"
$env:PATH += ";$env:ANDROID_HOME\tools"
```

#### macOS/Linux (Bash/Zsh):
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk  # macOS
# OR
export ANDROID_HOME=$HOME/Android/Sdk  # Linux

export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
```

Add these to your shell profile (.bashrc, .zshrc, etc.)

### 4. Install Node.js Dependencies

```bash
cd AIAppBuilder
npm install
```

## Building the APK

### Debug Build (for testing)

```bash
cd android
./gradlew assembleDebug
```

Output: `android/app/build/outputs/apk/debug/app-debug.apk`

### Release Build (for distribution)

#### Step 1: Generate a Signing Key

You need a keystore to sign the release APK:

```bash
keytool -genkeypair -v -storetype PKCS12 \
  -keystore my-release-key.keystore \
  -alias my-key-alias \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

**Important**: Keep your keystore file and passwords safe! You'll need them for all future releases.

#### Step 2: Configure Gradle

Edit `android/gradle.properties` and add:

```properties
MYAPP_RELEASE_STORE_FILE=my-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=my-key-alias
MYAPP_RELEASE_STORE_PASSWORD=your_keystore_password
MYAPP_RELEASE_KEY_PASSWORD=your_key_password
```

Then edit `android/app/build.gradle`:

```gradle
android {
    ...
    signingConfigs {
        release {
            if (project.hasProperty('MYAPP_RELEASE_STORE_FILE')) {
                storeFile file(MYAPP_RELEASE_STORE_FILE)
                storePassword MYAPP_RELEASE_STORE_PASSWORD
                keyAlias MYAPP_RELEASE_KEY_ALIAS
                keyPassword MYAPP_RELEASE_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            ...
            signingConfig signingConfigs.release
        }
    }
}
```

#### Step 3: Build Release APK

```bash
cd android
./gradlew assembleRelease
```

Output: `android/app/build/outputs/apk/release/app-release.apk`

#### Step 4: Verify APK

```bash
# Check APK signature
jarsigner -verify -verbose -certs android/app/build/outputs/apk/release/app-release.apk

# Get APK info
aapt dump badging android/app/build/outputs/apk/release/app-release.apk
```

## Building AAB (Android App Bundle)

For Google Play Store distribution, build an AAB instead:

```bash
cd android
./gradlew bundleRelease
```

Output: `android/app/build/outputs/bundle/release/app-release.aab`

## Troubleshooting

### Common Issues

#### 1. ANDROID_HOME not set
```
Error: ANDROID_HOME is not set
```
Solution: Set ANDROID_HOME environment variable as shown above

#### 2. SDK not found
```
Error: SDK location not found
```
Solution: Create `android/local.properties`:
```
sdk.dir=/path/to/Android/Sdk
```

#### 3. Gradle daemon issues
```bash
cd android
./gradlew --stop
./gradlew clean
./gradlew assembleRelease
```

#### 4. Out of memory
Edit `android/gradle.properties`:
```
org.gradle.jvmargs=-Xmx4096m -XX:MaxPermSize=1024m -XX:+HeapDumpOnOutOfMemoryError
```

#### 5. Build tools version
If build fails, check `android/build.gradle` for:
```gradle
buildToolsVersion "34.0.0"
compileSdkVersion 34
```

### Clean Build

If you encounter persistent issues:

```bash
cd android
./gradlew clean
cd ..
rm -rf node_modules
npm install
cd android
./gradlew assembleRelease
```

## Installing the APK

### On Physical Device

```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

### On Emulator

1. Start Android Emulator
2. Drag and drop APK file onto emulator

### Manual Installation

1. Copy APK to device
2. Enable "Unknown Sources" in device settings
3. Tap APK file to install

## APK Optimization

### ProGuard (Code Minification)

Edit `android/app/build.gradle`:

```gradle
buildTypes {
    release {
        minifyEnabled true
        shrinkResources true
        proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
    }
}
```

### APK Splitting

Reduce APK size by creating separate APKs per architecture:

```gradle
splits {
    abi {
        enable true
        reset()
        include "armeabi-v7a", "arm64-v8a", "x86", "x86_64"
        universalApk true
    }
}
```

## CI/CD Build (GitHub Actions)

Create `.github/workflows/build.yml`:

```yaml
name: Build APK

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3

    - name: Set up JDK 17
      uses: actions/setup-java@v3
      with:
        java-version: '17'
        distribution: 'temurin'

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '20'

    - name: Install dependencies
      run: npm install

    - name: Build APK
      run: |
        cd android
        ./gradlew assembleRelease

    - name: Upload APK
      uses: actions/upload-artifact@v3
      with:
        name: app-release
        path: android/app/build/outputs/apk/release/app-release.apk
```

## Distribution

### Direct Distribution
- Upload APK to your website
- Share via Google Drive, Dropbox, etc.
- Use GitHub Releases

### Google Play Store
1. Create developer account ($25 one-time fee)
2. Prepare store listing
3. Upload AAB (not APK)
4. Submit for review

### F-Droid
Submit app to F-Droid repository for open source distribution

## Additional Resources

- [React Native Docs - Publishing](https://reactnative.dev/docs/signed-apk-android)
- [Android Developer Guide](https://developer.android.com/studio/publish)
- [Gradle Build Guide](https://docs.gradle.org/current/userguide/userguide.html)

## Questions?

If you encounter build issues:
1. Check this guide thoroughly
2. Review error messages carefully
3. Search GitHub issues
4. Create a new issue with details
