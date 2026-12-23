<template>
  <section class="download-section">
    <h2>即时通讯 IM SDK</h2>
    <p class="description">从下面选项中选择合适的 SDK 下载并集成到你的应用中，以快速接入即时通讯服务。</p>

    <div class="filter-row">
      <label class="filter-control">
        <span>平台 / 框架</span>
        <select v-model="selectedPlatform">
          <option value="">全部平台</option>
          <option v-for="platform in platformOptions" :key="platform" :value="platform">{{ platform }}</option>
        </select>
      </label>
      <label class="filter-control">
        <span>版本类型</span>
        <select v-model="selectedVersion">
          <option value="all">全部版本</option>
          <option value="latest">最新版</option>
          <option value="stable">稳定版</option>
        </select>
      </label>
    </div>

    <div v-if="selectedVersion !== 'stable'" class="sdk-group">
      <h3>SDK 最新版本</h3>
      <div class="sdk-card-grid">
        <article v-for="item in filteredLatest" :key="`latest-${item.platform}-${item.language}`" class="sdk-card">
          <div class="sdk-card-body">
            <div class="sdk-card-header">
              <div class="sdk-card-title">
                <span class="platform-icon"><img :src="platformIcon(item.platform)" alt="" /></span>
                <h4>{{ item.platform }} IM SDK</h4>
              </div>
              <a class="download-action" :href="item.downloadLink" :aria-label="`下载 ${item.platform} IM SDK`" title="下载 SDK" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5"/></svg>
              </a>
            </div>
            <dl class="sdk-details">
              <div><dt>适用平台：</dt><dd>{{ item.platform }}</dd></div>
              <div><dt>语言：</dt><dd>{{ item.language }}</dd></div>
              <div><dt>最新版本：</dt><dd>{{ item.version }}</dd></div>
              <div><dt>包名：</dt><dd class="break-all">{{ item.package }}</dd></div>
              <div class="stacked"><dt>MD5 值：</dt><dd class="checksum">{{ item.md5 }}</dd></div>
              <div><dt>备注：</dt><dd class="remark">{{ item.remark }}</dd></div>
            </dl>
          </div>
          <div class="sdk-card-footer">
            <span>更新日期：{{ item.updateTime }}</span>
            <a v-if="item.releaseNote" :href="item.releaseNote" target="_blank" rel="noopener noreferrer">更新日志 ↗</a>
            <span v-else>更新日志：还未提供</span>
          </div>
        </article>
      </div>
    </div>

    <div v-if="selectedVersion !== 'latest'" class="sdk-group">
      <h3>SDK 稳定版本</h3>
      <div class="sdk-card-grid">
        <article v-for="item in filteredStable" :key="`stable-${item.platform}-${item.language}`" class="sdk-card">
          <div class="sdk-card-body">
            <div class="sdk-card-header">
              <div class="sdk-card-title">
                <span class="platform-icon"><img :src="platformIcon(item.platform)" alt="" /></span>
                <h4>{{ item.platform }} IM SDK</h4>
              </div>
              <a class="download-action" :href="item.downloadLink" :aria-label="`下载 ${item.platform} IM SDK 稳定版本`" title="下载 SDK" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5"/></svg>
              </a>
            </div>
            <dl class="sdk-details">
              <div><dt>适用平台：</dt><dd>{{ item.platform }}</dd></div>
              <div><dt>语言：</dt><dd>{{ item.language }}</dd></div>
              <div><dt>稳定版本：</dt><dd>{{ item.version }}</dd></div>
              <div><dt>包名：</dt><dd class="break-all">{{ item.package }}</dd></div>
              <div class="stacked"><dt>MD5 值：</dt><dd class="checksum">{{ item.md5 }}</dd></div>
            </dl>
          </div>
          <div class="sdk-card-footer">
            <span>更新日期：{{ item.updateTime }}</span>
            <a v-if="item.releaseNote" :href="item.releaseNote" target="_blank" rel="noopener noreferrer">更新日志 ↗</a>
            <span v-else>更新日志：还未提供</span>
          </div>
        </article>
      </div>
    </div>

    <div class="compliance-card">
      <div class="compliance-title">SDK 合规信息公示</div>
      <p><strong>功能介绍：</strong>为开发者提供低延时、高并发、可扩展、高可靠的实时消息及状态同步网络服务。</p>
      <p><strong>基本信息：</strong></p>
      <p>【SDK 名称】即时通讯 SDK；【开发者】北京亿思摩博网络科技有限公司。</p>
      <p>【使用说明】<a href="https://www.easemob.com/news/privacy" target="_blank" rel="noopener noreferrer">《即时通讯 SDK 合规使用说明》</a>；【个人信息处理规则】<a href="https://www.easemob.com/protocol" target="_blank" rel="noopener noreferrer">《SDK个人信息处理规则》</a></p>
    </div>

  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const latestSDKDownloadInfo = [
  ["Android", "Java", "v5.0.0", "com.hyphenate.chat", "a97c03af8b2040dea043b3c401fb361a", "2026-08-12", "/docs/document/android/releasenote.html#v5-0-0-dev-2026-8-12", "https://download-sdk.oss-cn-beijing.aliyuncs.com/downloads/easemob-sdk-5.0.0.zip", "-"],
  ["iOS", "Objective-C/swift", "v5.0.0", "-", "738f559047c0fea40a7cbe82598bcf36", "2026-08-12", "/docs/document/ios/releasenote.html#v5-0-0-dev-2026-8-12", "https://downloadsdk.easesdk.com/downloads/iOS_IM_SDK_V5.0.0.zip", "-"],
   ["Web/小程序/uni-app", "TypeScript", "v5.1.1", "-", "ddd0fc009a6495eefb900056ed186b60", "2026-9-10", "/docs/document/web/releasenote.html#v5-1-1-dev-2026-9-10", "https://downloads.easemob.com/downloads/WEB_SDK/5.1.1/websdk.zip", "-"],
  ["HarmonyOS", "TypeScript", "v1.13.0", "@easemob/chatsdk", "2ec37112f5a080d437821e35943285e2", "2026-06-25", "/docs/document/harmonyos/releasenote.html#v1-13-0-dev-2026-6-24-%E5%BC%80%E5%8F%91%E7%89%88", "https://downloadsdk.easesdk.com/downloads/HarmonySDK/chatsdk-1.13.0.har", "-"],
  ["Flutter", "Dart", "v4.19.3", "-", "-", "2026-06-12", "/docs/document/flutter/releasenote.html#_4-19-3-2026-6-12", "https://pub.dev/packages/im_flutter_sdk", "等同于\n稳定版"],
  ["React Native", "TypeScript", "v1.15.2", "-", "-", "2026-06-02", "/docs/document/react-native/releasenote.html#v1-15-2-2026-06-02", "https://www.npmjs.com/package/react-native-chat-sdk", "等同于\n稳定版"],
  ["Unity", "C-Sharp", "1.4.1", "-", "40b109c90294f288a22e382519bf3696", "2026-04-14", "/docs/document/unity/releasenote.html#v1-4-1-2026-4-14", "https://downloadsdk.easemob.com/downloads/SDK/Unity/Easemob/chat_unity_sdk1.4.1.unitypackage", "等同于\n稳定版"]
].map(([platform, language, version, packageName, md5, updateTime, releaseNote, downloadLink, remark]) => ({ platform, language, version, package: packageName, md5, updateTime, releaseNote, downloadLink, remark }));

const stableSDKDownloadInfo = [
  ["Android", "Java", "v4.16.1", "com.hyphenate.chat", "ac4acfa2647322352dba480373620ce7", "2025-11-12", "/docs/document/android/releasenote.html#v4-16-1-2025-11-12", "https://downloadsdk.easesdk.com/downloads/easemob-sdk-4.16.1.zip"],
  ["iOS", "Objective-C", "v4.16.2", "-", "f1d938dc7400237503c1e3cafaae6230", "2025-11-12", "/docs/document/ios/releasenote.html#v4-16-2-2025-11-12", "https://downloadsdk.easesdk.com/downloads/iOS_IM_SDK_V4.16.2.zip"],
   ["Web", "JavaScript", "v4.17.1", "-", "d049cb596fc4bf26b18023598276bcc8", "2025-12-12", "/docs/v4/web/releasenote.html#_4-17-1-2025-12-12", "https://downloads.easemob.com/downloads/WEB_SDK/4.17.1/websdk.zip"],
  ["HarmonyOS", "TypeScript", "v1.9.1", "@easemob/chatsdk", "7040be1d93257cd42979e38e20b0441c", "2026-07-08", "/docs/document/harmonyos/releasenote.html#v1-9-1", "https://downloadsdk.easesdk.com/downloads/HarmonySDK/chatsdk-1.9.1.har"],
  ["小程序", "TypeScript", "v4.17.1", "-", "5bcecdb40e3b2b2c8aab8c9983bf21a3", "2025-12-12", "/docs/v4/applet/releasenote.html#_4-17-1-2025-12-12", "https://downloads.easemob.com/downloads/WEB_SDK/4.１７．１/miniProgram.zip"],
  ["uni-app", "TypeScript", "v4.15.1", "-", "01bdccf3f9c2197c4822206f8f9b027c", "2025-06-09", "/docs/v4/applet/releasenote.html#_4-17-1-2025-12-12", "https://downloads.easemob.com/downloads/WEB_SDK/4.17.1/uniApp.zip"],
  ["Flutter", "Dart", "v4.19.3", "-", "-", "2026-06-12", "/docs/document/flutter/releasenote.html#_4-19-3-2026-6-12", "https://pub.dev/packages/im_flutter_sdk"],
  ["React Native", "TypeScript", "v1.15.2", "-", "-", "2026-06-02", "/docs/document/react-native/releasenote.html#v1-15-2-2026-06-02", "https://www.npmjs.com/package/react-native-chat-sdk"],
  ["Unity", "C-Sharp", "1.4.1", "-", "40b109c90294f288a22e382519bf3696", "2026-04-14", "/docs/document/unity/releasenote.html#v1-4-1-2026-4-14", "https://downloadsdk.easemob.com/downloads/SDK/Unity/Easemob/chat_unity_sdk1.4.1.unitypackage"]
].map(([platform, language, version, packageName, md5, updateTime, releaseNote, downloadLink]) => ({ platform, language, version, package: packageName, md5, updateTime, releaseNote, downloadLink }));

const platformOptions = ["Android", "iOS", "Web", "小程序", "uni-app", "HarmonyOS", "Flutter", "React Native", "Unity"];
const selectedPlatform = ref("");
const selectedVersion = ref("all");
const matchesPlatform = (platform: string) =>
  !selectedPlatform.value || platform.toLowerCase().includes(selectedPlatform.value.toLowerCase());
const filteredLatest = computed(() => latestSDKDownloadInfo.filter((item) => matchesPlatform(item.platform)));
const filteredStable = computed(() => stableSDKDownloadInfo.filter((item) => matchesPlatform(item.platform)));

const platformIcon = (platform: string): string => {
  if (platform === "Android") return "/sdk/android.svg";
  if (platform === "iOS") return "/sdk/iOS.svg";
  if (platform === "HarmonyOS") return "/sdk/harmonyos.svg";
  if (platform === "Flutter") return "/sdk/flutter.svg";
  if (platform === "React Native") return "/sdk/react.svg";
  if (platform === "Unity") return "/sdk/unity.svg";
  if (platform === "小程序" || platform === "uni-app") return "/sdk/applet.svg";
  return "/sdk/web.svg";
};
</script>

<style scoped>
.download-section { color: #0e0f12; }
.download-section h2 { width: auto; margin: 0 0 8px; border: 0; color: #0e0f12; font-size: 23px; }
.description { margin: 0; color: #5b606b; line-height: 1.6; }
.filter-row { display: flex; flex-wrap: wrap; gap: 16px; margin: 24px 0; }
.filter-control { display: flex; width: min(100%, 260px); flex-direction: column; gap: 7px; color: #5b606b; font-size: 13px; font-weight: 500; }
.filter-control select { height: 40px; padding: 0 12px; border: 1px solid #0e0f121f; border-radius: 6px; background: #fbfaf7; color: #0e0f12; font: inherit; font-size: 14px; }
.filter-control select:focus-visible, .download-action:focus-visible, .sdk-card-footer a:focus-visible { outline: 2px solid #00c2ff; outline-offset: 2px; }
.sdk-group { margin-top: 30px; }
.sdk-group h3 { width: auto; margin: 0 0 16px; padding: 0; border: 0; color: #0e0f12; font-size: 19px; }
.sdk-card-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.sdk-card { display: flex; min-width: 0; flex-direction: column; border: 1px solid #0e0f1213; border-radius: 6px; background: #fbfaf7; }
.sdk-card-body { flex: 1; padding: 20px; }
.sdk-card-header, .sdk-card-title { display: flex; align-items: center; gap: 12px; }
.sdk-card-header { justify-content: space-between; align-items: flex-start; }
.sdk-card-title { min-width: 0; }
.platform-icon { display: flex; width: 36px; height: 36px; flex: none; align-items: center; justify-content: center; border-radius: 8px; background: #f4f2ec; }
.platform-icon img { width: 27px; height: 27px; object-fit: contain; }
.sdk-card h4 { min-width: 0; margin: 0; color: #0e0f12; font-size: 16px; font-weight: 600; overflow-wrap: anywhere; }
.download-action { display: flex; width: 36px; height: 36px; flex: none; align-items: center; justify-content: center; border-radius: 6px; color: #2a2c33; }
.download-action:hover { background: #f4f2ec; color: #0e0f12; }
.download-action svg { width: 20px; height: 20px; }
.sdk-details { display: grid; gap: 8px; margin: 18px 0 0; color: #5b606b; font-size: 14px; line-height: 1.5; }
.sdk-details > div { min-width: 0; }
.sdk-details dt, .sdk-details dd { display: inline; margin: 0; }
.sdk-details dd { color: #5b606b; }
.sdk-details .stacked dt, .sdk-details .stacked dd { display: block; }
.sdk-details .checksum { margin-top: 3px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; overflow-wrap: anywhere; }
.sdk-details .break-all { overflow-wrap: anywhere; }
.sdk-details .remark { white-space: pre-line; }
.sdk-card-footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 14px; padding: 12px 20px; border-top: 1px solid #0e0f1213; color: #5b606b; font-size: 14px; }
.sdk-card-footer a { color: #2a2c33; text-decoration: none; }
.sdk-card-footer a:hover { text-decoration: underline; }
.compliance-card { box-sizing: border-box; margin: 32px 0 0; padding: 20px; border: 1px solid #e1dfda; border-radius: 8px; background: #f4f2ec; color: #2a2c33; line-height: 1.6; }
.compliance-title { margin-bottom: 10px; font-size: 16px; font-weight: 600; }
.compliance-card p { margin: 7px 0; }
.compliance-card a { color: #2364a5; }
@media (max-width: 760px) {
  .sdk-card-grid { grid-template-columns: 1fr; }
  .sdk-card-body { padding: 16px; }
  .sdk-card-footer { padding: 12px 16px; }
}
</style>
