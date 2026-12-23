import { hopeTheme, ThemeOptions } from 'vuepress-theme-hope'
import { zhNavbar } from './navbar/index.js'
import { zhSidebar } from './sidebar/index.js'

interface CustomConfig {
  extra_nav?: any[]
}

const footer = `
  <div class="sw-footer-main">
    <section>
      <h2>咨询电话</h2>
      <a href="tel:4006326626">☎&nbsp; 400 632 6626</a>
      <p>上海声网科技有限公司</p>
    </section>
    <nav aria-label="产品与方案">
      <h2>产品与方案</h2>
      <a href="https://www.shengwang.cn/" target="_blank" rel="noopener noreferrer">解决方案</a>
      <a href="https://www.shengwang.cn/usecase/" target="_blank" rel="noopener noreferrer">客户案例</a>
    </nav>
    <nav aria-label="了解声网">
      <h2>了解声网</h2>
      <a href="https://www.shengwang.cn/" target="_blank" rel="noopener noreferrer">声网官网</a>
      <a href="https://www.shengwang.cn/news/" target="_blank" rel="noopener noreferrer">新闻中心</a>
      <a href="https://app.mokahr.com/apply/agora/6334#/" target="_blank" rel="noopener noreferrer">加入我们</a>
    </nav>
    <nav aria-label="开始使用">
      <h2>开始使用</h2>
      <a href="https://console.shengwang.cn/" target="_blank" rel="noopener noreferrer">控制台</a>
      <a href="https://docs.shengwang.cn/" target="_blank" rel="noopener noreferrer">文档中心</a>
      <a href="https://www.shengwang.cn/contact-sales/" target="_blank" rel="noopener noreferrer">联系我们</a>
    </nav>
  </div>
  <div class="sw-footer-bottom">
    <div class="sw-footer-brand">
      <img src="/logo.svg" alt="声网" />
      <span>Copyright © ${new Date().getFullYear()} 声网 · 保留所有权利</span>
    </div>
    <nav aria-label="政策与条款" class="sw-footer-legal">
      <a href="https://www.shengwang.cn/privacy-policy/" target="_blank" rel="noopener noreferrer">隐私政策</a>
      <a href="https://www.shengwang.cn/terms-of-service/" target="_blank" rel="noopener noreferrer">服务条款</a>
      <a href="https://www.shengwang.cn/acceptable-use-policy/" target="_blank" rel="noopener noreferrer">可接受的使用政策</a>
      <a href="https://www.shengwang.cn/compliance/" target="_blank" rel="noopener noreferrer">安全合规</a>
    </nav>
    <div class="sw-footer-records">
      <a href="https://beian.mps.gov.cn/#/query/webSearch?code=31011002006829" target="_blank" rel="noopener noreferrer">沪公网安备31011002006829号</a>
      <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">沪ICP备2024090791号-1</a>
    </div>
  </div>
`

export default hopeTheme(<ThemeOptions & CustomConfig>{
  hostname: 'https://im.shengwang.cn/',
  home: '/',
  locales: {
    '/': {
      metaLocales: { toc: '本页目录' }
    }
  },
  iconAssets: 'iconfont',
  repo: 'easemob/shengwang-chat-doc',
  docsBranch: 'doc-v5',
  docsDir: 'docs',
  darkmode: 'disable',
  pure: true,
  contributors: false,
  // navbar
  navbar: zhNavbar,
  navbarLayout: {
    start: ['Links'],
    center: [],
    end: ['Language', 'Repo', 'Outlook']
  },
  // sidebar
  sidebar: zhSidebar,
  footer,
  displayFooter: true,
  headerDepth: 2,
  editLink: false,
  prevLink: false,
  nextLink: false,
  plugins: {
    mdEnhance: {
      container: true,
      imgSize: true,
      tabs: true
    },
    prismjs: {
      light: "coldark-dark",
      dark: "coldark-dark",
    },
  }
})
