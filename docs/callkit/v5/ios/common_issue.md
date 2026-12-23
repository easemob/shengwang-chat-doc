# 常见问题

## 1. 兼容性问题

关于CallKit 与系统电话或其它应用的兼容问题，你可以监听系统电话事件，调用 `CallKitManager.shared.hangup()` 方法判断是否需要挂断当前通话。

## 2. 好友检查

默认情况下，CallKit 支持陌生人之间进行通话，即无需添加好友即可通话。若联系声网商务开启了好友检查，会导致非好友不能通过 CallKit 进行一对一通话，群组音视频通话信令也会受影响（邀请使用群定向消息，其他信令均为单聊消息）。建议不开启好友检查，后续 SDK 迭代会优化。

## 3. 通话无声音/无画面

如果通话无声音或无画面，请检查权限问题。iOS 15 及以上系统需要在 `Info.plist` 中添加`NSMicrophoneUsageDescription` 和 `NSCameraUsageDescription` 描述。若排除权限问题，请联系技术支持查询应用的音视频流状态。

## 4. 退出 IM SDK 账号相关

登出 IM 账号的时候需要调用 `CallKitManager.shared.cleanUserDefaults()` 方法清理 CallKit 相关的持久化数据，这些数据在 app 在后台或者锁屏时供 CallKit 通信加入 RTC 频道使用。

## 5. RTC Token 过期如何处理？

默认从 IM SDK 获取 RTC 凭证时，CallKit 不根据凭证中的过期时间自行判断 RTC Token 是否过期，也不据此启动定时续期。RTC Token 的过期状态仍由 RTC SDK 判断，并通过以下回调通知 CallKit：

- `rtcEngine(_:tokenPrivilegeWillExpire:)`：Token 即将过期，CallKit 请求新凭证并调用 `renewToken(_:)`。
- `rtcEngineRequestToken(_:)`：Token 已过期，CallKit 请求新凭证并尝试重新加入频道；RTC 连接状态中的 `.reasonTokenExpired` 也会触发这一处理。

默认方式已由 CallKit 实现上述回调处理，无需应用根据 IM SDK 返回的过期时间另设续期定时器。排查续期失败时，应检查 RTC SDK 回调、IM 连接状态及凭证获取错误。IM 用户 Token 的续期属于 IM SDK 的鉴权流程，与 RTC Token 分开处理。

若使用自定义 `CallTokenProvider`，当前实现还会根据 Provider 返回的 `expiration` 提前请求新凭证，详见 [RTC Token 过期与续期](call_token_provider.html#rtc-token-过期与续期)。

