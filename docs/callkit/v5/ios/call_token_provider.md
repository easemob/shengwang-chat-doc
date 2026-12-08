# 使用 CallTokenProvider 自行提供 RTC 凭证

如果你已有声网 RTC App ID，并希望通过自己的应用服务端签发 RTC Token、维护 IM 用户 ID（`userId`）与 RTC 用户 ID（`uid`）的映射，可以通过 `CallTokenProvider` 接入 CallKit。

使用该方式时，IM SDK 仍负责 IM 登录和通话信令，呼叫、接听、挂断等 API 保持不变；RTC App ID、Token、uid 及用户 ID 映射由应用提供。

**本功能仅支持 Swift。** 相关初始化方法标记为 `@nonobjc`，Objective-C 无法通过该方法传入 `CallTokenProvider`。

完整可运行示例见示例项目中的 `Example/EaseCallUIKit/TokenProviderViewController.swift`。

## 选择凭证提供方式

CallKit 支持以下两种 RTC 凭证提供方式。请在应用启动时选择其中一种。

| 对比项 | 默认方式 | CallTokenProvider 方式 |
| --- | --- | --- |
| IM SDK 初始化 | 使用 IM AppKey 初始化 | 使用 IM AppKey 初始化 |
| CallKit 初始化 | `setup(config)` | `setup(config, tokenProvider:)` |
| RTC App ID | 登录 IM 后从 IM SDK 的 `options.appId` 读取 | 通过 `getAppId()` 提供 |
| RTC Token 和 uid | 由 IM SDK 提供 | 通过 `getRTCToken(withChannel:)` 提供 |
| RTC uid 到 IM userId 的映射 | 由 IM SDK 提供 | 通过 `getRelations(rtc:)` 提供 |

**两种初始化方式需二选一。** RTC 引擎创建后，不支持更换 RTC App ID 或切换凭证来源。如果引擎已通过默认方式创建，再调用 `setup(config, tokenProvider:)` 会直接返回。此时需要重启应用，并在 RTC 引擎创建前通过 `CallTokenProvider` 方式初始化。

## API 说明

### 初始化方法

通过 `CallKitManager.shared.setup(config, tokenProvider: provider)` 初始化 CallKit。其中，`config` 为可选的 `CallKitConfig`，默认值为 `nil`；`provider` 为实现 `CallTokenProvider` 协议的对象。

调用该方法时，CallKit 会立即调用 `getAppId()` 并创建 RTC 引擎。后续所需的 RTC 凭证由 Provider 提供，不再向 IM SDK 请求。

如果 RTC 引擎已通过默认方式 `setup(config)` 创建，再调用此方法会直接返回，不会切换凭证来源。如需改用 `CallTokenProvider`，请重启应用，并在 RTC 引擎创建前调用 `setup(config, tokenProvider: provider)` 完成初始化。

### CallTokenProvider 协议

```swift
public protocol CallTokenProvider: AnyObject {
    func getAppId() -> String
    func getRTCToken(withChannel channelName: String?) async throws -> CallRTCTokenInfo
    func getRelations(rtc uids: [UInt32]) async throws -> [UInt32: String]
}
```

| 方法 | 调用时机 | 返回值与要求 |
| --- | --- | --- |
| `getAppId()` | 初始化 CallKit、创建 RTC 引擎时 | 返回声网 RTC App ID。同一 RTC 引擎生命周期内必须保持不变，不能使用 IM AppKey 代替。 |
| `getRTCToken(withChannel:)` | 加入 RTC 频道前、Token 即将过期或应用回到前台需要更新凭证时 | 返回当前用户的 RTC uid、Token 和过期时间。当前 `channelName` 固定为 `nil`，服务端需签发对所有频道有效的应用级 Token。 |
| `getRelations(rtc:)` | 远端用户加入 RTC 频道后 | 返回 RTC uid 到 IM userId 的映射，供 CallKit 获取用户头像和昵称。uid 为 `0` 或 `userId` 为空的映射会被丢弃。 |

### CallRTCTokenInfo

`getRTCToken(withChannel:)` 通过 `CallRTCTokenInfo` 返回 RTC 凭证。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `uid` | `UInt32` | 当前用户的 RTC uid，必须大于 `0`。同一用户应尽量使用稳定的 uid，续期时必须与原 uid 一致。 |
| `token` | `String` | RTC Token。除非将 `CallKitConfig.disableRTCTokenValidation` 设为 `true`，否则不能为空。 |
| `expiration` | `Int64` | Token 的过期时间，使用以秒为单位的 Unix 时间戳；`0` 表示不过期。大于 `0` 时，CallKit 会在过期前约 5 分钟请求续期。 |

## 接入步骤

### 1. 初始化 IM SDK

使用 IM AppKey 初始化 IM SDK。RTC App ID 由后续的 `getAppId()` 提供，不要将其填入 IM `Options`。

```swift
let option = ChatSDKOptions(appkey: AppKey)
option.enableConsoleLog = true
option.isAutoLogin = false
ChatClient.shared().initializeSDK(with: option)
```

### 2. 实现 CallTokenProvider

在 Provider 中返回声网 RTC App ID，并从应用服务端获取 RTC Token 和用户 ID 映射。**声网 App 证书必须保存在服务端，不能写入客户端。**

以下示例使用两个业务接口，你需要将地址替换为实际服务端地址，并按业务需求补充接口鉴权：

- `POST /rtc/token`：接收 IM userId 和频道参数，返回 `uid`、`token`、`expiration`。其中，`expiration` 为 Token 的实际过期时间，不能使用固定的历史时间戳。
- `POST /rtc/relations`：接收 RTC uid 数组，返回映射对象，例如 `{"123456": "userA", "234567": "userB"}`。

```swift
import Foundation

final class ExampleCallTokenProvider: CallTokenProvider {
    private let appId: String

    init(appId: String) {
        self.appId = appId
    }

    func getAppId() -> String {
        appId
    }

    func getRTCToken(withChannel channelName: String?) async throws -> CallRTCTokenInfo {
        guard let userId = ChatClient.shared().currentUsername, !userId.isEmpty else {
            throw ProviderError.notLoggedIn
        }

        var request = URLRequest(url: URL(string: "https://your-server.com/rtc/token")!)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")

        // channelName 当前为 nil，编码为 JSON null。
        // 服务端需签发对所有频道有效的应用级 Token。
        let channelValue: Any = channelName.map { $0 as Any } ?? NSNull()
        request.httpBody = try JSONSerialization.data(withJSONObject: [
            "userId": userId,
            "channelName": channelValue
        ])

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        let credential = try JSONDecoder().decode(TokenResponse.self, from: data)

        return CallRTCTokenInfo(
            uid: credential.uid,
            token: credential.token,
            expiration: credential.expiration
        )
    }

    func getRelations(rtc uids: [UInt32]) async throws -> [UInt32: String] {
        var request = URLRequest(url: URL(string: "https://your-server.com/rtc/relations")!)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: [
            "uids": uids.map { NSNumber(value: $0) }
        ])

        let (data, response) = try await URLSession.shared.data(for: request)
        try validateResponse(response)
        let relations = try JSONDecoder().decode([String: String].self, from: data)

        return relations.reduce(into: [UInt32: String]()) { result, item in
            guard let uid = UInt32(item.key), uid > 0, !item.value.isEmpty else { return }
            result[uid] = item.value
        }
    }

    private func validateResponse(_ response: URLResponse) throws {
        guard let httpResponse = response as? HTTPURLResponse,
              (200..<300).contains(httpResponse.statusCode) else {
            throw ProviderError.invalidResponse
        }
    }

    private struct TokenResponse: Decodable {
        let uid: UInt32
        let token: String
        let expiration: Int64
    }

    private enum ProviderError: Error {
        case notLoggedIn
        case invalidResponse
    }
}
```

该示例会将网络请求和数据解析错误向上抛出。服务端应返回符合 [CallRTCTokenInfo](#callrtctokeninfo) 要求的凭证；续期时应返回新的有效 Token，并保持 uid 不变。

### 3. 初始化 CallKit

创建 Provider 后，通过 `setup(config, tokenProvider:)` 初始化 CallKit。请在应用启动时完成此步骤，避免先调用默认的 `setup(config)`。

```swift
let config = CallKitConfig()
config.enablePIPOn1V1VideoScene = true

let tokenProvider = ExampleCallTokenProvider(appId: "你的声网 RTC App ID")
CallKitManager.shared.setup(config, tokenProvider: tokenProvider)
```

如需设置用户资料提供者或通话事件监听器，仍可使用原有的 `profileProvider` 和 `addListener(_:)` API。

### 4. 登录 IM 并发起通话

使用 IM 用户 Token 登录 IM。IM 用户 Token 与 RTC Token 用途不同：前者用于 IM 登录，后者由 `CallTokenProvider` 在加入 RTC 频道或续期等需要凭证时按需提供，无需在 IM 登录代码中手动请求。

```swift
ChatClient.shared().login(withUsername: userId, token: imToken) { userId, error in
    if error == nil, !userId.isEmpty {
        let profile = CallUserProfile()
        profile.id = userId
        profile.nickname = "\(userId)昵称"
        CallKitManager.shared.currentUserInfo = profile
    }
}
```

登录成功后，可通过原有 API 发起单人或群组通话：

```swift
// 单人语音通话。
CallKitManager.shared.call(with: peerUserId, type: .singleAudio)

// 群组通话。
CallKitManager.shared.groupCall(groupId: groupId)
```

### 5. 登出时清理缓存

登出 IM 时，调用以下方法清理 CallKit 的本地缓存：

```swift
CallKitManager.shared.cleanUserDefaults()
```

## 注意事项

- **凭证来源不能混用**：`setup(config)` 与 `setup(config, tokenProvider:)` 需二选一。RTC 引擎创建后，不能更换 App ID 或切换凭证来源。
- **使用应用级 Token**：当前 `channelName` 固定为 `nil`，服务端应签发对所有频道有效的 Token，不要限定为单个频道。
- **保持 uid 一致**：uid 必须大于 `0`。续期时返回不同的 uid，会导致凭证校验失败。
- **正确处理续期**：`expiration > 0` 时，CallKit 会在过期前约 5 分钟再次调用 `getRTCToken(withChannel:)`。请返回新的有效 Token，避免重复返回已过期的 Token。
- **确保系统来电接听前能获取凭证**：使用 VoIP 或 LiveCommunicationKit 时，CallKit 会在接听系统来电前获取 RTC 凭证。若 `getRTCToken(withChannel:)` 失败，接听也会失败。
- **用户 ID 映射与资料获取各有用途**：`getRelations(rtc:)` 仅负责将 RTC uid 映射为 IM `userId`；头像和昵称仍通过原有的 `CallUserProfileProvider` 获取。
- **区分本地调试与正式接入**：本地调试时，可在示例项目的 `PublicDefines.swift` 中临时填写 `agoraAppId`、`agoraRTCUid` 和 `agoraRTCToken`。正式上线前，必须改为从应用服务端获取 Token 和用户 ID 映射。
