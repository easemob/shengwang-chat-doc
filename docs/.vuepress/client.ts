import { defineClientConfig } from "@vuepress/client";
import { installNavigationRecovery } from "./navigationRecovery";
import Container from "./components/Container.vue";
import Toc from "./components/Toc.vue";
import Link from "./components/Link.vue";
import ImageGallery from "./components/ImageGallery.vue";
import ImageItem from "./components/ImageItem.vue";
import WjxLayout from "./layouts/WjxLayout.vue";
import InstanceSearchLayout from "./layouts/InstanceSearchLayout.vue";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import "instantsearch.css/themes/algolia-min.css";
import InstantSearch from "vue-instantsearch/vue3/es/index.js";
import BiliBiliPlayer from "./components/BiliBili.vue";
import ImageHotspot from "./components/ImageHotspot.vue";
import DemoCard from "./components/DemoCard.vue";
import Step from "./components/Step.vue";
import FeedBack from "./components/Feedback.vue";
import HideSection from "./components/HideSection.vue";

import SidebarMenuPage from './components/SidebarMenuPage.vue';
import SidebarOverviewPage from './components/SidebarOverviewPage.vue';

export default defineClientConfig({
  enhance({ app, router, siteData }) {
    app.component("Container", Container);
    app.component("SidebarMenuPage", SidebarMenuPage);
    app.component("SidebarOverviewPage", SidebarOverviewPage);
    app.use(ElementPlus);
    app.component("Toc", Toc);
    app.component("ImageHotspot", ImageHotspot);
    app.component("Link", Link);
    app.component("ImageGallery", ImageGallery);
    app.component("ImageItem", ImageItem);
    app.component("BiliBiliPlayer", BiliBiliPlayer);
    app.use(InstantSearch);
    app.component("DemoCard", DemoCard);
    app.component("Step", Step);
    app.component("HideSection", HideSection);
    
    if (typeof window !== "undefined") {

      installNavigationRecovery(router, window);
    }
  },
  setup() {},
  layouts: {
    WjxLayout,
    InstanceSearchLayout,
  },
  rootComponents: [FeedBack],
});
