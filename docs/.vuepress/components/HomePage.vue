<template>
  <HopeHomePage>
    <template #center>
      <div class="im-overview">
        <aside class="overview-sidebar" aria-label="IM 文档导航">
          <div class="sidebar-panel" :class="{ 'is-expanded': sidebarExpanded }">
            <button type="button" class="sidebar-toggle" :aria-expanded="sidebarExpanded" aria-controls="home-document-navigation" @click="sidebarExpanded = !sidebarExpanded">文档导航</button>
            <nav id="home-document-navigation">
              <RouterLink class="sidebar-link sidebar-current" to="/" aria-current="page">即时通讯IM 概览</RouterLink>
              <RouterLink class="sidebar-link" to="/docs/product/product_dynamics.html">发版说明</RouterLink>
              <details class="sidebar-billing">
                <summary>计费说明</summary>
                <RouterLink class="sidebar-link" to="/docs/product/pricing_policy.html">计费策略</RouterLink>
                <RouterLink class="sidebar-link" to="/docs/product/product_package_feature.html">功能对比</RouterLink>
              </details>
              <div v-for="group in navigationGroups" :key="group.title" class="sidebar-group">
                <p>{{ group.title }}</p>
                <template v-for="item in group.items" :key="item.text">
                  <button v-if="item.download" type="button" class="sidebar-link" @click="downloadDialogVisible = true">{{ item.text }}</button>
                  <a v-else-if="item.external" class="sidebar-link" :href="item.href" target="_blank" rel="noopener noreferrer">{{ item.text }}</a>
                  <RouterLink v-else-if="item.href" class="sidebar-link" :to="item.href">{{ item.text }}</RouterLink>
                </template>
              </div>
            </nav>
          </div>
        </aside>
        <main ref="contentElement" class="overview-content">
          <header class="overview-header">
            <h1>即时通讯IM 概览</h1>
            <p class="overview-updated"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2.7 7M3 4v7h7"/><path d="M12 7v5l3 2"/></svg>更新时间 <time datetime="2026-12-03T06:03:59+08:00">2026/12/03 06:03:59</time></p>
            <p>了解即时通讯IM 的核心能力、适用场景、接入路径和相关参考资源。</p>
          </header>

          <section aria-labelledby="what-is-im" class="overview-section">
            <h2 id="what-is-im">IM 是什么？</h2>
            <p class="intro-text">即时通讯（Instant Message）是适用于社交单群聊、客服会话、社群运营、AI对话场景，面向社交关系链的全功能消息产品，为开发者提供高可靠、低时延、高并发、安全且覆盖全球的通信能力。</p>

            <section aria-labelledby="related-products" class="section-group product-boundaries">
              <h3 id="related-products">与相关产品的定位边界</h3>
              <p class="section-description">在实时互动架构中，可根据传输内容形态与会话关系选择或组合使用以下产品：</p>
              <div class="scene-table-wrap product-table-wrap" role="region" aria-labelledby="related-products" tabindex="0">
                <table>
                  <thead>
                    <tr><th scope="col">产品</th><th scope="col">核心定位</th><th scope="col">典型承载内容</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">即时通讯 IM</th>
                      <td>面向社交关系链的全功能消息产品，覆盖社交、客服、社群与 AI 对话场景</td>
                      <td>多类型聊天消息（文字/图片/语音/视频等）、AI 流式回复、会话记录、好友与群组管理和离线推送</td>
                    </tr>
                    <tr>
                      <th scope="row">实时互动 RTC</th>
                      <td>超低延迟实时音频与视频媒体流传输</td>
                      <td>语音通话、视频连麦、屏幕共享、互动直播及远程监控音视频流</td>
                    </tr>
                    <tr>
                      <th scope="row">实时消息 RTM</th>
                      <td>低延迟实时信令、消息数据通道与多端状态协同基础设施</td>
                      <td>直播弹幕与礼物、语聊房麦位与连麦控制、远程驾驶/机器人操控指令与 IoT 设备状态、多人游戏坐标与白板笔迹同步</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="product-guidance">
                <p>常见搭配与选型方式：</p>
                <ul>
                  <li><strong>IM + RTC（互补搭配）</strong>：RTC 负责传输音视频流，IM 提供消息聊天、好友关系、会话与群组管理，适用于 1v1 社交、社群互动等需要同时提供聊天与音视频通话的场景。可参考 <a href="https://docs.shengwang.cn/solutions/one-to-one-live" target="_blank" rel="noopener noreferrer">1v1 私密房解决方案</a>。</li>
                  <li><strong>IM 与 RTM（按需选型或并存）</strong>：若业务聚焦低延迟实时信令、设备操控或高频状态同步，选择 RTM。在大型互动应用中二者也可并存，由 IM 承接房外私聊与社交关系，RTM 承接房内低延迟控制信令与高频状态同步。</li>
                </ul>
              </div>
            </section>
          </section>

          <section aria-labelledby="start-building" class="overview-section">
            <h2 id="start-building">开始构建</h2>

            <div class="section-group">
              <h3 id="platform-docs">平台文档</h3>
              <p class="section-description">选择开发平台，直接进入对应 SDK 的快速开始。</p>
              <div class="platform-grid">
                <RouterLink v-for="platform in platforms" :key="platform.name" class="platform-card" :to="platform.href">
                  <img :src="platform.icon" alt="" width="28" height="28" />
                  <span>{{ platform.name }}</span>
                </RouterLink>
              </div>
            </div>

            <div class="section-group">
              <p id="more-entries" class="more-label"><strong>更多入口</strong></p>
              <div class="entry-grid">
                <button type="button" class="entry-card" @click="downloadDialogVisible = true">
                  <span class="entry-title">下载 SDK</span>
                  <span class="entry-description">按平台选择 IM SDK 和可用历史版本。</span>
                  <svg class="entry-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
                <RouterLink class="entry-card" to="/docs/uikit/chatuikit/v5/android/beginner_guide.html">
                  <span class="entry-title">单群聊 UIKit</span>
                  <span class="entry-description">使用即时通讯 UI 组件库实现单群聊。</span>
                  <svg class="entry-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </RouterLink>
                <RouterLink class="entry-card" to="/docs/callkit/v5/android/beginner_guide.html">
                  <span class="entry-title">CallKit</span>
                  <span class="entry-description">使用 Call 组件库实现 1v1 视频通话。</span>
                  <svg class="entry-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </RouterLink>
                <RouterLink v-for="entry in additionalEntries" :key="entry.title" class="entry-card" :to="entry.href">
                  <span class="entry-title">{{ entry.title }}</span>
                  <span class="entry-description">{{ entry.description }}</span>
                  <svg class="entry-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                </RouterLink>
              </div>
            </div>
            <section aria-labelledby="try-online" class="section-group demo-section">
              <h3 id="try-online">立即体验</h3>
              <div class="demo-grid">
                <div class="demo-card">
                  <img class="demo-image" src="/home-page/web-demo.png" alt="声网即时通讯 IM 在线体验" />
                  <div class="demo-content">
                    <h4>Web Demo</h4>
                    <p>在浏览器中在线体验文字、图片、语音、视频等消息收发，支持好友单聊和群组聊天。</p>
                    <a href="https://webim.shengwang.cn/login?redirect=/chat" target="_blank" rel="noopener noreferrer">
                      Web Demo
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </section>

          <section aria-labelledby="scenes-and-features" class="overview-section">
            <h2 id="scenes-and-features">场景与功能</h2>
            <div class="scene-table-wrap">
              <table>
                <thead>
                  <tr><th scope="col">场景</th><th scope="col">描述</th><th scope="col">功能</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td>AI 实时互动</td>
                    <td>
                      <ul>
                        <li>灵活管理会话与上下文，支持持久记忆、场景化人设和人工接管，助力 AI 角色与AI 客服高效融入真实业务场景</li>
                        <li>丰富的国内外头部 AI 应用接入经验，提供端到端完整解决方案，配备专属技术支持，满足定制化业务需求，与客户共创共赢</li>
                      </ul>
                    </td>
                    <td>
                      <ul>
                        <li>收发流式消息</li>
                        <li>消息回调</li>
                        <li>历史消息</li>
                        <li>用户属性</li>
                        <li>会话管理</li>
                      </ul>
                    </td>
                  </tr>
                  <tr v-for="scene in scenes" :key="scene.name">
                    <td>{{ scene.name }}</td>
                    <td>
                      <ul><li v-for="description in scene.descriptions" :key="description">{{ description }}</li></ul>
                    </td>
                    <td>
                      <ul><li v-for="feature in scene.features" :key="feature">{{ feature }}</li></ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="pricing" class="overview-section">
            <h2 id="pricing">套餐选择</h2>
            <p class="section-description">根据业务规模与功能需求选择合适的 IM 套餐。</p>
            <p class="pricing-note">价格为国内数据中心价格，海外数据中心价格请登录<a href="https://console.shengwang.cn/" target="_blank" rel="noopener noreferrer">声网控制台<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg></a>查看。</p>
            <div class="pricing-grid">
              <article v-for="plan in plans" :key="plan.name" class="pricing-card">
                <h3>{{ plan.name }}</h3>
                <p class="plan-price"><strong>¥{{ plan.price }}</strong><span>/月</span></p>
                <p class="plan-allowance">{{ plan.allowance }}</p>
                <p class="plan-allowance">包含 {{ plan.storageDays }} 天单群聊消息云存储配额</p>
                <h4>套餐配额</h4>
                <dl class="plan-quotas">
                  <div v-for="(label, index) in quotaLabels" :key="label"><dt>{{ label }}</dt><dd>{{ plan.quotas[index] }}</dd></div>
                </dl>
                <h4>{{ plan.summary }}</h4>
                <ul><li v-for="feature in plan.features" :key="feature">{{ feature }}</li></ul>
                <a class="plan-action" href="https://console.shengwang.cn/" target="_blank" rel="noopener noreferrer">{{ plan.action }}</a>
              </article>
            </div>
            <div class="pricing-links entry-grid">
              <RouterLink v-for="entry in pricingEntries" :key="entry.title" class="entry-card" :to="entry.href">
                <span class="entry-title">{{ entry.title }}</span>
                <span class="entry-description">{{ entry.description }}</span>
                <svg class="entry-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
              </RouterLink>
            </div>
          </section>
          <section aria-labelledby="legacy-docs" class="overview-section">
            <h2 id="legacy-docs">历史文档</h2>
            <p>如果你使用的是早期版本的 SDK 或组件库，请选择对应的版本查看文档。</p>
            <div class="entry-grid legacy-grid">
              <RouterLink v-for="entry in legacyEntries" :key="entry.href" class="entry-card" :to="entry.href">
                <span class="entry-title">{{ entry.title }}</span>
                <span class="entry-description">{{ entry.description }}</span>
                <svg class="entry-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
              </RouterLink>
            </div>
          </section>
        </main>

        <aside class="overview-toc" aria-label="本页目录">
          <nav>
            <p>本页目录</p>
            <a v-for="heading in headings" :key="heading.id" :href="`#${heading.id}`" :class="{ 'is-active': activeHeading === heading.id, 'is-nested': heading.level === 3 }" :aria-current="activeHeading === heading.id ? 'location' : undefined">{{ heading.text }}</a>
          </nav>
        </aside>

        <!-- Dialog teleports to body; mount after SSR hydration. -->
        <ClientOnly>
          <el-dialog v-model="downloadDialogVisible" title="下载 SDK" class="sdk-download-dialog" width="94%" append-to-body destroy-on-close>
            <DownloadSection />
          </el-dialog>
        </ClientOnly>
      </div>
    </template>
  </HopeHomePage>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import HopeHomePage from "vuepress-theme-hope/components/HomePage.js";
import DownloadSection from "./DownloadSection.vue";

const downloadDialogVisible = ref(false);
const sidebarExpanded = ref(false);
const contentElement = ref<HTMLElement | null>(null);
const headings = ref<{ id: string; text: string; level: number }[]>([]);
const activeHeading = ref("");
let headingElements: HTMLElement[] = [];
let headingObserver: MutationObserver | undefined;

function updateActiveHeading() {
  const current = [...headingElements].reverse().find((heading) => heading.getBoundingClientRect().top <= 130);
  activeHeading.value = (current ?? headingElements[0])?.id ?? "";
}

function collectHeadings() {
  headingElements = Array.from(contentElement.value?.querySelectorAll<HTMLElement>("h2, h3[id]") ?? []);
  headings.value = headingElements.map((heading, index) => {
    if (!heading.id) heading.id = `overview-section-${index}`;
    return { id: heading.id, text: heading.textContent?.trim() ?? "", level: Number(heading.tagName.slice(1)) };
  });
  updateActiveHeading();
}

onMounted(() => {
  collectHeadings();
  headingObserver = new MutationObserver(collectHeadings);
  if (contentElement.value) headingObserver.observe(contentElement.value, { childList: true, subtree: true, characterData: true });
  window.addEventListener("scroll", updateActiveHeading, { passive: true });
});
onBeforeUnmount(() => {
  headingObserver?.disconnect();
  window.removeEventListener("scroll", updateActiveHeading);
});

const legacyEntries = [
  { title: "SDK 4.x", description: "按平台查看 IM SDK 集成指南。", href: "/docs/sdk/v4.html" },
  { title: "UIKit 4.x", description: "查看单群聊界面集成与定制指南。", href: "/docs/uikit/chatuikit/v4/" },
  { title: "CallKit 4.x", description: "查看音视频通话组件集成指南。", href: "/docs/callkit/v4/" },
  { title: "SDK 1.x", description: "查看 IM SDK 1.x 文档指引。", href: "/docs/sdk/android/document_index.html" },
  { title: "UIKit 2.x", description: "按平台查看单群聊 UIKit 2.x 文档。", href: "/docs/uikit/chatuikit/v2/" },
];

const additionalEntries = [
  { title: "客户端 API", description: "按平台查找全部 IM 客户端接口。", href: "/docs/document/android/apireference.html" },
  { title: "RESTful API", description: "查看 IM 用户、群组、聊天室等服务端 RESTful API。", href: "/docs/document/server-side/overview.html" },
  { title: "参考信息", description: "查看版本、功能、计费、数据中心和使用限制说明。", href: "/docs/product/product_dynamics.html" },
];

const pricingEntries = [
  { title: "完整计费策略", description: "了解套餐价格、配额及各项服务的计费方式。", href: "/docs/product/pricing_policy.html" },
  { title: "套餐对比", description: "对比免费版、专业版和旗舰版的功能与配额。", href: "/docs/product/product_package_feature.html" },
];

const navigationGroups: { title: string; items: { text: string; href?: string; download?: boolean; external?: boolean }[] }[] = [
  { title: "快速开始", items: [
    { text: "实现收发消息", href: "/docs/document/android/quickstart.html" },
    { text: "UIKit", href: "/docs/uikit/chatuikit/v5/android/beginner_guide.html" },
    { text: "CallKit", href: "/docs/callkit/v5/android/beginner_guide.html" },
  ] },
  { title: "开发与集成", items: [
    { text: "接入准备", href: "/docs/product/enable_im.html" },
    { text: "登录与鉴权", href: "/docs/document/android/login.html" },
    { text: "用户管理", href: "/docs/document/android/user_relationship.html" },
    { text: "消息管理", href: "/docs/document/android/message_overview.html" },
    { text: "会话管理", href: "/docs/document/android/conversation_overview.html" },
    { text: "群组管理", href: "/docs/document/android/group_overview.html" },
    { text: "聊天室管理", href: "/docs/document/android/room_overview.html" },
    { text: "离线消息推送", href: "/docs/document/android/push/push_overview.html" },
  ] },
  { title: "场景实践", items: [
    { text: "1v1 音视频通话场景", href: "https://docs.shengwang.cn/solutions/one-to-one-live", external: true },
  ] },
  { title: "参考", items: [
    { text: "下载", download: true },
    { text: "客户端API", href: "/docs/document/android/apireference.html" },
    { text: "服务端API", href: "/docs/document/server-side/overview.html" },
    { text: "全球数据中心", href: "/docs/product/data_center.html" },
    { text: "使用限制", href: "/docs/product/limitation.html" },
  ] },
];

const scenes = [
  {
    name: "社交聊天",
    descriptions: ["丰富的互动方式，支持文字、图片、表情、语音等全消息类型，满足多样化沟通需求", "完善的用户、好友、群组、聊天室等多人沟通能力，高度灵活定制业务功能"],
    features: ["收发消息", "好友管理", "群组管理", "聊天室管理", "消息表情回复"],
  },
  {
    name: "智能客服",
    descriptions: ["覆盖全类型消息与会话管理，支持消息回调业务后台，打通订单、咨询与售后服务", "成熟 AI 客服接入解决方案，会话上下文无缝转人工，兼得用户体验与人力资源优化"],
    features: ["收发消息", "会话管理", "消息回调", "历史消息", "收发流式消息"],
  },
  {
    name: "社群运营",
    descriptions: ["完善的用户、成员与权限管理，灵活支撑社区、粉丝群和客户群运营", "群公告、群文件、群话题、成员管理和广播通知等能力，提升社群活跃度与用户留存"],
    features: ["群组管理", "群公告", "群文件", "群话题", "成员与权限管理", "广播通知"],
  },
  {
    name: "直播互动",
    descriptions: ["弹幕、上麦下麦、全局广播、礼物和点赞等互动能力，持续提升直播间参与感", "高并发聊天室架构，无人数上限，分布式架构与负载均衡护航百万级直播"],
    features: ["聊天室管理", "聊天室广播", "自定义消息", "透传消息", "聊天室成员管理"],
  },
  {
    name: "互联网医院",
    descriptions: ["患者通过文字、图片、语音、视频消息与医生实时沟通，获取精准便捷的医疗服务", "消息加密传输、持久存储，多项合规认证，保障患者隐私安全，符合医疗信息合规要求"],
    features: ["收发消息", "历史消息", "消息已读回执", "离线推送", "数据安全"],
  },
  {
    name: "在线教育",
    descriptions: ["小班课、大班课、双师课堂，专业的群组和聊天室管理能力灵活实现多教学角色管理", "与互动白板、云端录制无缝衔接，快速搭建丰富的互动教学模式"],
    features: ["群组管理", "聊天室管理", "成员与权限管理", "自定义消息", "消息回调"],
  },
  {
    name: "私有云",
    descriptions: ["国产化、本地化、定制化，助力政府、企事业单位、金融行业搭建可信可靠的即时通讯 IM 服务", "联系销售，立即申请解决方案演示。"],
    features: ["私有化部署", "本地数据存储", "定制化集成", "安全与权限管理"],
  },
];

const quotaLabels = ["注册用户数", "群组数和聊天室数（总数及新增）", "聊天室成员数", "单个群成员数", "服务端会话数"];
const plans = [
  {
    name: "IM 免费版", price: "0", allowance: "包含 100 日活配额", storageDays: 3,
    quotas: ["100", "100", "100", "100", "100"], summary: "免费体验 IM 基础能力",
    features: ["支持消息、会话、群组和聊天室等基础功能", "适合接入验证与小规模体验", "可升级至专业版或旗舰版"], action: "免费试用",
  },
  {
    name: "IM 专业版", price: "1299", allowance: "包含 10000 日活配额", storageDays: 7,
    quotas: ["无限制", "无限制", "无限制", "300", "100"], summary: "即时通讯 IM 通用功能",
    features: ["用户、好友、会话、群组、聊天室管理", "发送后回调（全量消息和各类事件回调）", "全球加速网络"], action: "立即开通",
  },
  {
    name: "IM 旗舰版", price: "2999", allowance: "包含 10000 日活配额", storageDays: 90,
    quotas: ["无限制", "无限制", "无限制", "3,000", "500"], summary: "精细化管理与聊天室互动",
    features: ["包含专业版全部功能", "发送前回调（自定义消息拦截、放行）", "用户在线状态订阅", "群聊已读回执", "聊天室广播"], action: "立即开通",
  },
];

const platforms = [
  { name: "Android", icon: "/sdk/android.svg", href: "/docs/document/android/quickstart.html" },
  { name: "iOS", icon: "/sdk/iOS.svg", href: "/docs/document/ios/quickstart.html" },
  { name: "Web", icon: "/sdk/web.svg", href: "/docs/document/web/quickstart.html" },
  { name: "小程序/Uniapp", icon: "/sdk/applet.svg", href: "/docs/document/web/integration.html" },
  { name: "HarmonyOS", icon: "/sdk/harmonyos.svg", href: "/docs/document/harmonyos/quickstart.html" },
  { name: "Flutter", icon: "/sdk/flutter.svg", href: "/docs/document/flutter/quickstart.html" },
  { name: "React Native", icon: "/sdk/react.svg", href: "/docs/document/react-native/quickstart.html" },
  { name: "Unity", icon: "/sdk/unity.svg", href: "/docs/document/unity/quickstart.html" },
];
</script>

<style scoped>
.im-overview {
  display: grid;
  grid-template-columns: 252px minmax(0, 800px) 180px;
  justify-content: center;
  gap: 36px;
  padding: 0 24px;
  min-height: calc(100vh - 4rem);
  background: #fbfaf7;
  color: #0e0f12;
  font-family: "MiSans", "PingFang SC", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, sans-serif;
}
.overview-sidebar { min-width: 0; border-right: 1px solid #0e0f1213; }
.sidebar-panel { position: sticky; top: 84px; box-sizing: border-box; max-height: calc(100vh - 100px); overflow-y: auto; padding: 32px 24px 24px 0; scrollbar-width: thin; }
.sidebar-toggle { display: none; }
.sidebar-link, .sidebar-billing summary { position: relative; display: block; box-sizing: border-box; width: 100%; min-height: 28px; margin: 0; padding: 4px 12px; border: 0; border-radius: 7px; background: transparent; color: #5b606b; font: 500 13px/1.42857 "MiSans", "PingFang SC", sans-serif; text-align: left; text-decoration: none; cursor: pointer; }
.sidebar-link:hover, .sidebar-billing summary:hover { background: #0e0f1208; color: #0e0f12; }
.sidebar-link.sidebar-current { background: #eae9e7; color: #2a2c33; font-weight: 600; box-shadow: inset 0 0 0 1px #2a2c3338; }
.sidebar-current::before { content: ""; position: absolute; top: 6px; bottom: 6px; left: 4px; width: 2px; border-radius: 2px; background: #2a2c33; }
.sidebar-billing summary { list-style: none; }
.sidebar-billing summary::-webkit-details-marker { display: none; }
.sidebar-billing summary::after { content: ""; position: absolute; right: 12px; top: 10px; width: 5px; height: 5px; border-top: 1.5px solid currentColor; border-right: 1.5px solid currentColor; transform: rotate(45deg); }
.sidebar-billing[open] summary::after { transform: rotate(135deg); }
.sidebar-billing .sidebar-link { width: calc(100% - 16px); margin-left: 16px; }
.sidebar-group { margin-top: 28px; }
.sidebar-group p { margin: 0 0 8px; padding: 0 8px; font-size: 12px; font-weight: 600; line-height: 20px; }
.sidebar-link:focus-visible, .sidebar-billing summary:focus-visible { outline: 2px solid #5b606b; outline-offset: 2px; }
.overview-content {
  min-width: 0;
  box-sizing: border-box;
  width: 100%;
  margin: 0 auto;
  padding: 40px 0 88px;
}
.overview-header {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #0e0f1213;
}
.overview-header h1 {
  margin: 0;
  color: #0e0f12;
  font-size: clamp(32px, 4vw, 38px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.022em;
}
.overview-header p {
  margin: 0;
  color: #5b606b;
  font-size: 16px;
  line-height: 1.7;
}
.overview-header .overview-updated { display: flex; align-items: center; gap: 6px; margin-top: -8px; font-size: 12px; line-height: 18px; }
.overview-updated svg { width: 14px; height: 14px; }
.overview-section { margin-top: 40px; }
.overview-content h2, .overview-content h3[id] { scroll-margin-top: 100px; }
.overview-toc { padding-top: 44px; }
.overview-toc nav { position: sticky; top: 100px; border-left: 1px solid #0e0f121f; }
.overview-toc p { margin: 0 0 12px; padding-left: 16px; font-size: 14px; font-weight: 600; }
.overview-toc a { display: block; margin-left: -1px; padding: 7px 16px; border-left: 2px solid transparent; color: #5b606b; font-size: 13px; line-height: 1.5; text-decoration: none; }
.overview-toc a.is-nested { padding-left: 28px; }
.overview-toc a:hover, .overview-toc a.is-active { color: #0085ff; }
.overview-toc a.is-active { border-left-color: #0085ff; }
.pricing-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.pricing-card { display: flex; flex-direction: column; min-width: 0; padding: 20px 16px; border: 1px solid #0e0f121f; border-radius: 18px; background: #fefcf8; }
.pricing-card h3 { margin: 0 0 12px; font-size: 18px; }
.plan-price { display: flex; align-items: baseline; gap: 6px; margin: 0 0 16px; }
.plan-price strong { font-size: 30px; font-weight: 600; }
.plan-price span { color: #5b606b; font-size: 14px; }
.plan-allowance { margin: 0 0 8px; color: #5b606b; font-size: 13px; line-height: 1.7; }
.pricing-card h4 { margin: 20px 0 12px; font-size: 14px; line-height: 1.7; }
.plan-quotas { margin: 0; font-size: 12px; }
.plan-quotas div { display: flex; justify-content: space-between; gap: 8px; padding: 9px 0; border-bottom: 1px solid #0e0f1213; }
.plan-quotas dt { color: #5b606b; }
.plan-quotas dd { flex-shrink: 0; margin: 0; }
.pricing-card ul { flex: 1; margin: 0 0 24px; padding-left: 18px; color: #5b606b; font-size: 13px; line-height: 1.8; }
.pricing-card li + li { margin-top: 8px; }
.plan-action { display: block; padding: 10px; border: 1px solid #0e0f1226; border-radius: 6px; color: #0e0f12; font-size: 14px; text-align: center; text-decoration: none; }
.plan-action:hover { background: #f1efea; }
.pricing-links { margin-top: 20px; }
.pricing-note { margin: -8px 0 20px; color: #5b606b; font-size: 14px; line-height: 1.7; }
.pricing-note a { color: #0085ff; text-decoration: none; }
.pricing-note a:hover { text-decoration: underline; }
@media (max-width: 1199px) {
  .im-overview { grid-template-columns: 220px minmax(0, 800px); padding: 0 20px; gap: 28px; }
  .overview-toc { display: none; }
}
@media (max-width: 719px) {
  .im-overview { position: relative; grid-template-columns: minmax(0, 800px); gap: 0; }
  .overview-sidebar { position: absolute; top: 0; right: 20px; z-index: 10; width: auto; border: 0; }
  .sidebar-panel { position: static; max-height: none; padding: 0; overflow: visible; }
  .sidebar-toggle { display: flex; align-items: center; gap: 8px; min-height: 32px; width: auto; padding: 4px 8px; border: 1px solid #0e0f1213; border-radius: 7px; background: #fefcf8; color: #5b606b; font-family: inherit; font-size: 12px; font-weight: 600; line-height: 1.5; text-align: left; cursor: pointer; }
  .sidebar-toggle::before { content: ""; width: 5px; height: 5px; border-top: 1.5px solid currentColor; border-right: 1.5px solid currentColor; transform: rotate(45deg); }
  .sidebar-panel.is-expanded .sidebar-toggle::before { transform: rotate(135deg); }
  .sidebar-panel:not(.is-expanded) nav { display: none; }
  .sidebar-panel.is-expanded nav { position: absolute; top: 36px; right: 0; box-sizing: border-box; width: min(300px, calc(100vw - 40px)); max-height: calc(100dvh - 148px); overflow-y: auto; padding: 16px; border: 1px solid #0e0f1213; border-radius: 10px; background: #fefcf8; box-shadow: 0 8px 24px #0e0f121a; }
  .pricing-grid { grid-template-columns: 1fr; }
}
.overview-section h2 {
  display: block;
  width: auto;
  margin: 0 0 20px;
  padding: 0;
  border: 0;
  color: #0e0f12;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.333333;
}
.intro-text, .section-description {
  margin: 0;
  color: #2a2c33;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.75;
}
.section-group h3 {
  display: block;
  width: auto;
  margin: 0 0 10px;
  padding: 0;
  border: 0;
  color: #0e0f12;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
}
.section-description { margin-bottom: 20px; }
.platform-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 156px), 1fr));
  gap: 8px;
}
.platform-card {
  box-sizing: border-box;
  display: inline-flex;
  min-width: 0;
  min-height: 56px;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid #0e0f1213;
  border-radius: 8px;
  background: #fbfaf7;
  color: #0e0f12;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  text-decoration: none;
  transition: border-color .18s ease, background-color .18s ease;
}
.platform-card:hover { border-color: #0e0f1233; background: #f7f6f2; color: #0e0f12; }
.platform-card img { flex: none; object-fit: contain; }
.platform-card span { min-width: 0; overflow-wrap: anywhere; }
.more-label { margin: 20px 0; color: #2a2c33; font-size: 16px; line-height: 1.7; }
.more-label strong { font-weight: 500; }
.entry-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.legacy-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.entry-card {
  position: relative;
  box-sizing: border-box;
  display: flex;
  min-width: 0;
  min-height: 108px;
  flex-direction: column;
  align-items: stretch;
  gap: 4px;
  padding: 16px 52px 16px 16px;
  border: 1px solid #0e0f121f;
  border-radius: 18px;
  background: #fefcf8;
  color: #0e0f12;
  font-family: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: border-color .18s ease, background-color .18s ease;
}
.entry-card:hover { border-color: #0e0f123d; background: #faf9f5; color: #0e0f12; }
.entry-title { font-size: 14px; font-weight: 600; line-height: 1.5; }
.entry-description { color: #5b606b; font-size: 14px; font-weight: 400; line-height: 1.7; }
.entry-arrow { position: absolute; top: 16px; right: 16px; width: 16px; height: 16px; color: #5b606b; transition: transform .18s ease, color .18s ease; }
.entry-card:hover .entry-arrow { transform: translateX(3px); color: #0e0f12; }
.platform-card:focus-visible, .entry-card:focus-visible, .demo-content a:focus-visible { outline: 2px solid #5b606b; outline-offset: 3px; }
.demo-section { margin-top: 24px; }
.demo-grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
.demo-card {
  box-sizing: border-box;
  display: grid;
  min-width: 0;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  align-items: start;
  column-gap: 16px;
  padding: 12px;
  border: 1px solid #0e0f121f;
  border-radius: 4px;
  background: #fefcf8;
  color: #0e0f12;
}
.demo-image { display: block; width: 100%; height: auto; border-radius: 4px; }
.demo-content { min-width: 0; }
.demo-content h4 { display: block; width: auto; margin: 0; padding: 0; border: 0; color: #0e0f12; font-size: 18px; font-weight: 600; line-height: 1.7; }
.demo-content p { margin: 8px 0 0; color: #5b606b; font-size: 14px; font-weight: 400; line-height: 1.7; }
.demo-content a { display: inline-flex; align-items: baseline; margin-top: 16px; color: #0085ff; font-size: 14px; font-weight: 500; line-height: 1.5; text-decoration: none; }
.demo-content a:hover { text-decoration: underline; }
.demo-content a svg, .pricing-note a svg { width: 12px; height: 12px; margin-left: .2em; }
.scene-table-wrap { margin: 20px 0; overflow-x: auto; border: 1px solid #0e0f1213; border-radius: 10px; background: #fefcf8; }
.scene-table-wrap table { width: 100%; min-width: 620px; border-collapse: separate; border-spacing: 0; margin: 0; }
.scene-table-wrap th, .scene-table-wrap td { padding: 10px; text-align: left; vertical-align: top; border: 0; border-right: 1px solid #0e0f1213; }
.scene-table-wrap th:last-child, .scene-table-wrap td:last-child { border-right: 0; }
.scene-table-wrap th { background: #f7f5f0; color: #0e0f12; font-size: 14.72px; font-weight: 600; line-height: 1.45; white-space: nowrap; }
.scene-table-wrap td { border-top: 1px solid #0e0f1213; color: #2a2c33; font-size: 15.2px; font-weight: 400; line-height: 1.7; }
.scene-table-wrap th:first-child, .scene-table-wrap td:first-child { width: 18%; }
.scene-table-wrap th:nth-child(2), .scene-table-wrap td:nth-child(2) { width: 48%; }
.scene-table-wrap ul { margin: 0; padding-left: 1.4rem; list-style: outside disc; }
.scene-table-wrap li { margin: 0; }
.product-boundaries { margin-top: 24px; }
.product-table-wrap table { min-width: 620px; table-layout: fixed; }
.product-table-wrap th:first-child, .product-table-wrap td:first-child { width: 15%; }
.product-table-wrap th:nth-child(2), .product-table-wrap td:nth-child(2) { width: 35%; }
.product-table-wrap th:nth-child(3), .product-table-wrap td:nth-child(3) { width: 50%; }
.product-table-wrap tbody th { border-top: 1px solid #0e0f1213; background: transparent; font-size: 15.2px; font-weight: 400; line-height: 1.7; white-space: normal; }
.product-guidance { color: #2a2c33; font-size: 16px; line-height: 1.75; }
.product-guidance strong { font-weight: 400; }
.product-guidance p { margin: 24px 0 16px; }
.product-guidance ul { margin: 0; padding-left: 1.4rem; list-style: outside disc; }
.product-guidance li + li { margin-top: 12px; }
@media (max-width: 740px) {
  .overview-content { padding-top: 32px; padding-bottom: 72px; }
  .entry-grid, .demo-grid { grid-template-columns: 1fr; }
  .pricing-grid { grid-template-columns: 1fr; }
  .demo-card { grid-template-columns: 1fr; gap: 16px; }
}
</style>

<style>
@font-face { font-family: MiSans; font-display: swap; font-style: normal; font-weight: 400; src: url("/home-page/fonts/MiSans-Regular.woff2") format("woff2"); }
@font-face { font-family: MiSans; font-display: swap; font-style: normal; font-weight: 500; src: url("/home-page/fonts/MiSans-Medium.woff2") format("woff2"); }
@font-face { font-family: MiSans; font-display: swap; font-style: normal; font-weight: 600; src: url("/home-page/fonts/MiSans-Semibold.woff2") format("woff2"); }
@font-face { font-family: MiSans; font-display: swap; font-style: normal; font-weight: 700; src: url("/home-page/fonts/MiSans-Bold.woff2") format("woff2"); }
.sdk-download-dialog { max-width: 1180px; font-family: "MiSans", "PingFang SC", -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, sans-serif; }
.sdk-download-dialog .el-dialog__body { max-height: 72vh; overflow: auto; padding-top: 0; }
.sdk-download-dialog .download-section { margin-top: 0; }
</style>
