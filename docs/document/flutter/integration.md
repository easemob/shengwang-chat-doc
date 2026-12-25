# 添加依赖

本文介绍如何将即时通讯 IM SDK 集成到你的 Flutter 项目中。

## 开发环境要求

```yaml
environment:
  sdk: '>=3.3.0 <4.0.0'
  flutter: '>=3.3.0'
```

### 使用命令创建项目

```shell
flutter create quick_start
```

### 设置 Android

1. 打开文件 `quick_start/android/app/build.gradle`，设置 `compileSdkVersion` 和 `minSdkVersion`：

```gradle
android {
    compileSdkVersion 34

    defaultConfig {
        minSdkVersion 21
    }
}
```

如果项目使用 Kotlin DSL，文件名为 `quick_start/android/app/build.gradle.kts`，对应配置如下：

```kotlin
android {
    compileSdk = 34

    defaultConfig {
        minSdk = 21
    }
}
```

:::tip
Android 原生 SDK 5.x 的 AndroidX 传递依赖要求应用模块使用 Android API 34 或以上版本编译。较新的 Flutter 项目通常已满足该要求；旧项目需将 `compileSdkVersion` 升级至 34 或以上。
:::

2. Flutter 插件已声明网络、网络状态和唤醒锁权限，构建时会自动合并到应用清单，通常无需重复添加。若自定义构建未合并这些声明，请在 `quick_start/android/app/src/main/AndroidManifest.xml` 的 `<manifest>` 节点下、`<application>` 节点外补充以下权限：

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<uses-permission android:name="android.permission.WAKE_LOCK" />
```

### 设置 iOS

iOS 需要 iOS 13.0 或以上版本。

使用 Xcode 打开 `quick_start/ios/Runner.xcodeproj`，依次选择 **TARGETS > General > Deployment Info**，将 iOS 部署版本设置为 **13.0**。

iOS 支持 CocoaPods 和 Swift Package Manager 两种集成方式，可根据 Flutter 项目的配置选择，无需额外操作。

### 添加依赖

```shell
cd quick_start
flutter pub add im_flutter_sdk
flutter pub get
```

:::tip
如果项目从 Flutter SDK 4.x 升级至 5.x，更新依赖后必须重新执行 `flutter pub get` 并重新编译。iOS 使用 CocoaPods 集成时，还需在 `ios` 目录中显式执行一次 `pod install`，避免继续链接旧版本的原生 SDK。
:::

#### 鸿蒙平台支持

Flutter SDK 的鸿蒙（HarmonyOS）版本在 [im_flutter_sdk](https://github.com/easemob/im_flutter_sdk) 仓库的 `ohos` 分支中独立维护。由于鸿蒙版 Flutter 与官方 Flutter 存在兼容性差异，鸿蒙版本目前与 Android/iOS 的 `5.x` 主线分别维护和发布：

- **Android/iOS**：使用 pub.dev 发布的版本，通过 `flutter pub add im_flutter_sdk` 添加依赖。
- **鸿蒙**：通过 Git tag 引入 `ohos` 分支发布的版本。版本号跟随鸿蒙原生 SDK `@easemob/chatsdk`，采用 `X.Y.Z-ohos` 格式，例如 `1.16.0-ohos`。

在鸿蒙平台集成 SDK，请完成以下配置：

1. 安装支持鸿蒙的 Flutter，详见 [鸿蒙 Flutter 文档](https://gitee.com/harmonycommando_flutter/flutter)。设备系统需为 HarmonyOS 5.0.0（API 12）或以上版本。

2. 在项目的 `pubspec.yaml` 中通过 Git tag 添加依赖。以下以 `1.16.0-ohos` 为例，请以仓库实际发布的 tag 为准：

   ```yaml
   dependencies:
     im_flutter_sdk:
       git:
         url: https://github.com/easemob/im_flutter_sdk.git
         ref: 1.16.0-ohos
         path: im_flutter_sdk
   ```

   主包会自动引入对应版本的鸿蒙实现包 `im_flutter_sdk_ohos` 和接口包 `im_flutter_sdk_interface`，无需手动添加。

3. 使用鸿蒙版 Flutter 执行以下命令，获取依赖：

   ```bash
   flutter pub get
   ```
