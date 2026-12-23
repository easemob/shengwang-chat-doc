# 使用 CallTokenProvider 自行提供 RTC 凭证

如果你已有声网 RTC App ID，并希望通过自己的应用服务端签发 RTC Token、维护 IM 用户 ID（`userId`）与 RTC 用户 ID（`uid`）的映射，可以通过 `CallTokenProvider` 接入 CallKit。

使用该方式时，IM SDK 仍负责 IM 登录和通话信令，呼叫、接听、挂断等 API 保持不变；RTC App ID、Token、uid 及用户 ID 映射由应用提供。

**本功能仅支持 Swift。** 相关初始化方法标记为 `@nonobjc`，Objective-C 无法通过该方法传入 `CallTokenProvider`。

完整可运行示例见示例项目中的 `Example/EaseCallUIKit/TokenProviderViewController.swift`。

## 选择凭证提供方式

CallKit 支持以下两种 RTC 凭证提供方式。请在应用启动时选择其中一种。

| 对比项 | 默认方式 | CallTokenProvider 方式 |
| --- | --- | --- |
| IM SDK 初始化 | 使用 IM App ID 初始化 | 使用 IM App ID 初始化 |
| CallKit 初始化 | `setup(config)` | `setup(config, tokenProvider:)` |
| RTC App ID | 登录 IM 后从 IM SDK 的 `options.appId` 读取 | 通过 `getAppId()` 提供 |
| RTC Token 和 uid | 由 IM SDK 提供 | 通过 `getRTCToken(withChannel:)` 提供 |
| RTC uid 到 IM userId 的映射 | 由 IM SDK 提供 | 通过 `getRelations(rtc:)` 提供 |

**两种初始化方式需二选一，请在 RTC 引擎创建前确定凭证来源。** RTC 引擎创建后，不支持更换 RTC App ID 或切换凭证来源。如果引擎已通过默认方式创建，再调用 `setup(config, tokenProvider:)` 会直接返回。如需改用 `CallTokenProvider`，请重启应用，并在 RTC 引擎创建前调用该方法完成初始化。

### RTC Token 过期与续期

**默认方式下，CallKit 不根据 IM SDK 返回的 RTC Token 过期时间进行本地过期判断或定时续期，而是依赖 RTC SDK 的回调触发刷新：**

- `rtcEngine(_:tokenPrivilegeWillExpire:)`：RTC Token 即将过期时，CallKit 从 IM SDK 获取新凭证，并调用 RTC SDK 的 `renewToken(_:)`。
- `rtcEngineRequestToken(_:)`：RTC Token 已过期时，CallKit 从 IM SDK 获取新凭证，并尝试重新加入当前频道。RTC 连接状态回调中的 `.reasonTokenExpired` 也会触发同一处理流程。

这不表示应用需要自行接管默认方式的续期流程；CallKit 已实现上述 RTC SDK 回调。RTC Token 与 IM 用户 Token 是两套独立凭证，IM 用户 Token 的续期仍按 IM SDK 的流程处理。

**自定义 `CallTokenProvider` 方式有独立的凭证管理逻辑。** 当前实现会使用 Provider 返回的 `expiration` 判断凭证有效期，并在非空 Token 过期前约 5 分钟请求续期，同时响应 RTC SDK 的 Token 回调。下文关于 `expiration` 和提前续期的说明仅适用于此方式，不能用于默认从 IM SDK 获取凭证的方式。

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
| `getAppId()` | 初始化 CallKit、创建 RTC 引擎时 | 返回声网 RTC App ID。同一 RTC 引擎生命周期内必须保持不变，需与签发 RTC Token 所用项目的 App ID 一致。 |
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

### 1. 实现 CallTokenProvider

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

### 2. 初始化 CallKit

创建 Provider 后，通过 `setup(config, tokenProvider:)` 初始化 CallKit。请在应用启动时完成此步骤，避免先调用默认的 `setup(config)`。

```swift
let config = CallKitConfig()
config.enablePIPOn1V1VideoScene = true

let tokenProvider = ExampleCallTokenProvider(appId: "你的声网 RTC App ID")
CallKitManager.shared.setup(config, tokenProvider: tokenProvider)
```

如需设置用户资料提供者或通话事件监听器，仍可使用原有的 `profileProvider` 和 `addListener(_:)` API。

### 3. 登录 IM 并发起通话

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

### 4. 登出时清理缓存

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

## 常见问题

### 初始化时提示 RTC App ID 为空，如何处理？

使用 `CallTokenProvider` 时，请检查 `getAppId()` 是否返回非空、有效的声网 RTC App ID，并确认它与签发 RTC Token 所用项目的 App ID 一致。CallKit 会在调用 `setup(config, tokenProvider:)` 时读取该值并创建 RTC 引擎，不会回退到 IM SDK 获取 App ID。

如果提示 `App ID is not set`，请检查是否先通过默认方式 `setup(config)` 初始化了 CallKit。如需使用 Provider，请按本文的初始化顺序接入。同一 RTC 引擎生命周期内，`getAppId()` 的返回值必须保持不变。

### 收到凭证无效或 UID 为 0 的错误，如何排查？

收到 `RTC credential source returned an invalid credential` 或 `RTC credential source returned UID 0` 时，请检查 `getRTCToken(withChannel:)` 返回的 `CallRTCTokenInfo`：

- `uid` 必须大于 `0`。
- `token` 必须为非空字符串，除非已将 `CallKitConfig.disableRTCTokenValidation` 设为 `true`。
- `expiration` 必须为以秒为单位的 Unix 时间戳；`0` 表示不过期，大于 `0` 时必须晚于当前时间，不能填写剩余有效秒数或毫秒时间戳。

配置 Provider 后，RTC 凭证由 Provider 提供。如果方法抛出错误或返回无效数据，CallKit 不会改为向 IM SDK 请求凭证。请同时检查业务接口的鉴权、网络响应和数据解析结果。

### 能发送通话邀请，但无法加入 RTC 频道，如何处理？

IM 通话信令与 RTC 入会使用不同的凭证。能发送邀请并不代表 RTC 凭证有效，请逐项检查：

- 签发 Token 使用的 RTC App ID 与 `getAppId()` 返回的 App ID 是否一致。
- 签发 Token 使用的 uid 与 `CallRTCTokenInfo.uid` 是否一致。
- Token 是否仍在实际有效期内，`expiration` 是否与服务端签发结果一致。
- Token 是否为对所有频道有效的应用级 Token。当前 `getRTCToken(withChannel:)` 的 `channelName` 固定为 `nil`，不要签发仅对某个频道有效的 Token。

### 已有声网 RTC 项目，如何接入 CallKit？

通过 `getAppId()` 返回原声网项目的 RTC App ID，通过 `getRTCToken(withChannel:)` 返回应用服务端签发的 RTC Token 和 uid，并通过 `getRelations(rtc:)` 返回 RTC uid 到 IM userId 的映射。然后使用 `setup(config, tokenProvider:)` 初始化 CallKit。

IM SDK 仍负责 IM 登录和通话信令。不要将 RTC Token 用于 IM 登录，也不要将 IM 用户 Token 作为 RTC Token。声网 App 证书应保存在应用服务端。

### 多人通话中头像、昵称不正确，或出现 `uid-N` 占位符、重复用户，如何排查？

先检查 `getRelations(rtc:)` 返回的字典是否包含所有请求的 RTC uid，并确保每个 uid 对应正确的 IM userId。字典的键为 `UInt32`，值为非空的 `String`；uid 为 `0` 或 userId 为空的映射会被丢弃。再检查 `CallUserProfileProvider` 是否能根据这些 IM userId 返回正确的头像和昵称。

**使用 Provider 时，缺失的映射不会回退到 IM SDK 查询。** 解析失败的 uid 会被缓存 30 秒，其间不再重复请求；修复服务端映射后，需要在该时间过后再次触发解析。出现 `uid-N` 占位符或重复用户时，应优先检查映射是否缺失、错误或前后不一致。

### 通话过程中 Token 续期失败，或加入频道后很快断连，如何处理？

对于非空 Token 且 `expiration > 0` 的凭证，CallKit 会按过期时间调度续期，通常在过期前约 5 分钟调用 `getRTCToken(withChannel:)`。RTC SDK 的 Token 即将过期回调也会触发凭证刷新；这与 CallKit 的定时续期是不同的触发方式。

请确保 Provider 及时返回新的有效 Token，并保持 uid 不变。续期请求若重复返回原 Token，会被视为未完成更新；如果原凭证仍未过期，CallKit 可暂时继续使用原凭证，但这不代表续期成功。Token 已过期时，CallKit 会获取新凭证并尝试重新加入频道。

请检查服务端签发结果、网络请求和实际错误日志。不要通过修改 `expiration` 将已过期的 Token 标记为有效；`expiration = 0` 也不会使 RTC 服务端判定已过期的 Token 重新有效。

### 更换 RTC App ID 或 Provider 后配置未生效，如何处理？

RTC 引擎创建后，不能直接更换 App ID、Provider 实例或凭证来源。再次调用 `setup(config, tokenProvider:)` 尝试切换时，方法会直接返回，并记录 `RTC credential source cannot switch after the RTC engine is created`。

请在应用启动时确定配置。如需调整，建议结束通话后重启应用，并在 RTC 引擎创建前完成新的初始化。仅调用 `hangup()` 或 `cleanUserDefaults()` 不会销毁 RTC 引擎，不能据此切换配置。

### 切换 IM 账号后出现 Token 失效或 UID 变化，如何处理？

切换账号前，请结束当前通话，并在登出流程中调用 `CallKitManager.shared.cleanUserDefaults()` 清理凭证和用户映射缓存。新账号登录后，Provider 应按当前 IM userId 获取对应的 RTC 凭证，不能复用上一个账号的 Token 或 uid。

同一用户续期时必须保持 uid 一致，否则会收到 `RTC provider returned a different UID while renewing`。不同 IM 账号可以使用各自的 uid。

`cleanUserDefaults()` 用于清理缓存，不会释放 RTC 引擎或移除 Provider。如需完全释放 CallKit 资源，可调用 `tearDown()`；之后再次使用 CallKit 前，需要重新初始化并配置 Provider、用户资料提供者及监听器。

### 收到凭证请求与当前通话不匹配的错误，如何处理？

`RTC credential request no longer matches the active call` 表示异步请求返回时，其所属的 App ID、IM 账号、通话或请求状态已发生变化，结果不能再用于当前场景。例如，请求期间切换了账号、结束了原通话，或较新的凭证请求已取代旧请求。

请检查 Provider 是否始终按当前登录用户获取凭证，并正确处理请求取消和账号切换。不要将旧请求的结果写回当前账号的缓存，也不要将这类错误一律当作 Token 过期或 uid 变化；应结合错误信息分别排查。
