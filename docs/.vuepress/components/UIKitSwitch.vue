<script lang="ts" setup>
import { ref, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getLandingSidebarRoot } from './breadcrumbSidebarContext'
import { MENU_PAGE } from './sidebarBreadcrumb'

const PLATFORM_ICON_MAP = {
  android: {
    icon: "/icon-Android.svg",
    activeIcon: "/icon-Android-hover.svg",
  },
  ios: {
    icon: "/icon-iOS.svg",
    activeIcon: "/icon-iOS-hover.svg",
  },
  web: {
    icon: "/icon-web.svg",
    activeIcon: "/icon-web-hover.svg",
  },
  windows: {
    icon: "/icon-windows.svg",
    activeIcon: "/icon-windows-hover.svg",
  },
  ["react-native"]: {
    icon: "/icon-ReactNative.svg",
    activeIcon: "/icon-ReactNative-hover.svg",
  },
  flutter: {
    icon: "/icon-flutter.svg",
    activeIcon: "/icon-flutter-hover.png",
  },
  unity: {
    icon: "/icon-unity.svg",
    activeIcon: "/icon-unity-hover.svg",
  },
  applet: {
    icon: "/icon-mini-program.svg",
    activeIcon: "/icon-mini-program-hover.svg",
  },
  ["server-side"]: {
    icon: "/icon-platform.svg",
    activeIcon: "/icon-platform-hover.svg",
  },
};

const allOptions = [
  {
    label: "平台",
    options: [
      {
        value: "android",
        label: "Android",
      },
      {
        value: "ios",
        label: "iOS",
      },
      {
        value: "web",
        label: "Web",
      },
    ],
  },
  {
    label: "框架",
    options: [
      {
        value: "react-native",
        label: "React Native",
      },
      {
        value: "flutter",
        label: "Flutter",
      },
    ],
  },
];

const platform = ref("android");
const kitType = ref("chatuikit");
const kitVersion = ref("v2");
const versionOptions = computed(() => {
  if (kitType.value !== 'chatuikit' || !['v4', 'v5'].includes(kitVersion.value)) return [];
  return ['v4', 'v5'].filter(version => version !== 'v5' || platform.value !== 'web');
});
const versionLabel = computed(() => kitVersion.value ? `${kitVersion.value.slice(1)}.x` : '');
const options = computed(() => {
  if (kitVersion.value === 'v5') {
    return [{ label: '平台', options: allOptions[0].options.filter(item => item.value !== 'web') }];
  }
  return kitVersion.value === 'v4'
    ? allOptions.filter(group => group.label === '平台')
    : allOptions;
});
const platformIcon = computed(
  () => PLATFORM_ICON_MAP[platform.value]?.icon
);
const route = useRoute();
const router = useRouter();
const getCurrentPath = (): string =>
  getLandingSidebarRoot(route.path, route.query.sidebar) ??
  (route.path === MENU_PAGE && typeof route.query.sidebar === 'string'
    ? route.query.sidebar : route.path)
watch(
  () => route.fullPath,
  () => {
    const currentPath = getCurrentPath();
    if (currentPath.indexOf("/uikit") == 0 || currentPath.indexOf("/docs/uikit") == 0) {
      const splitRoute = currentPath.split("/");
      if (splitRoute[1] === "docs") splitRoute.splice(1, 1);
      kitType.value = splitRoute[2];
      if (kitType.value === "chatuikit" && ["v2", "v4", "v5"].includes(splitRoute[3])) {
        kitVersion.value = splitRoute[3];
        platform.value = splitRoute[4];
      } else {
        kitVersion.value = "";
        platform.value = splitRoute[3];
      }
    }
  },
  { immediate: true }
);

const getRoutePaths = (routes: typeof router.options.routes, parentPath = ''): string[] =>
  routes.flatMap(item => {
    const path = item.path.startsWith('/') ? item.path : `${parentPath}/${item.path}`;
    return [path, ...(item.children ? getRoutePaths(item.children, path) : [])];
  });

// 切换平台，如果有相同路径的route就直接跳转
const onChange = (platform) => {
  // Web v4 contains two frameworks; entering Web starts with Vue.
  if (kitType.value === 'chatuikit' && kitVersion.value === 'v4' && platform === 'web') {
    router.push('/docs/uikit/chatuikit/v4/web/vue_overview.html');
    return;
  }

  const nextPlatformDocRouters = getRoutePaths(router.options.routes);

  let newPath = getCurrentPath().split("/");
  if (newPath[1] !== "docs") newPath.splice(1, 0, "docs");
  if (kitType.value === "chatuikit") {
    newPath[4] = kitVersion.value || "v2";
    newPath[5] = platform;
  } else {
    newPath[4] = platform;
  }
  const nextPathPath = newPath.join("/");

  if (nextPlatformDocRouters.indexOf(nextPathPath) > -1) {
    router.push(nextPathPath);
  } else {
    if (kitType.value == "chatuikit") {
      router.push(
        `/docs/uikit/${kitType.value}/${kitVersion.value || "v2"}/${platform}/chatuikit_overview.html`
      );
    }
    if (kitType.value == "chatroomuikit") {
      router.push(
        `/docs/uikit/${kitType.value}/${platform}/roomuikit_overview.html`
      );
    }
  }
};

// 与 SDK 一致，切换版本后进入当前平台对应版本的快速开始。
const onVersionChange = (version: string) => {
  if (!versionOptions.value.includes(version)) return;
  router.push(`/docs/uikit/chatuikit/${version}/${platform.value}/chatuikit_quickstart.html`);
};
</script>

<template>
  <div class="platform-version-switch">
    <el-select v-model="platform" :class="{ 'platform-select': versionLabel }" @change="onChange" placeholder="请选择" placement="bottom-end" popper-class="platform-select-dropdown">
      <template #prefix>
        <img width="20" height="20" :src="platformIcon" />
      </template>
      <el-option-group
        v-for="group in options"
        :key="group.label"
        :label="group.label"
      >
        <el-option
          v-for="item in group.options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
          class="option-content"
        >
          <span class="label-icon">
            <img
              class="default"
              width="20"
              height="20"
              :src="PLATFORM_ICON_MAP[item.value]?.icon"
            />
            <img
              class="active"
              width="20"
              height="20"
              :src="PLATFORM_ICON_MAP[item.value]?.activeIcon"
            />
          </span>
          <span>{{ item.label }}</span>
        </el-option>
      </el-option-group>
    </el-select>
    <el-dropdown
      v-if="versionOptions.length > 1"
      class="version-dropdown"
      trigger="click"
      popper-class="version-dropdown-menu"
      @command="onVersionChange"
    >
      <button type="button" class="version-trigger" aria-label="选择 UIKit 文档版本">
        <span>{{ versionLabel }}</span>
        <i class="version-trigger-arrow" aria-hidden="true" />
      </button>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item
            v-for="version in versionOptions"
            :key="version"
            :command="version"
            :class="{ 'is-active-version': version === kitVersion }"
          >
            {{ version.slice(1) }}.x
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
    <span v-else-if="versionLabel" class="version-fixed">{{ versionLabel }}</span>
  </div>
</template>

<style lang="scss" scope>
.option-content:hover .default,
.option-content.is-selected .default {
  display: none;
}

.option-content .active {
  display: none;
}

.option-content:hover .active,
.option-content.is-selected .active {
  display: inline-block;
}

.label-icon {
  vertical-align: sub;
  padding-right: 5px;
}

.el-select {
  .el-select__wrapper {
    min-height: 2.125rem;
    .el-select__icon {
      width: 0.88rem;
      height: 0.88rem;
      background: url(/icon-arrow-down.svg) no-repeat center center;
      svg {
        display: none;
      }
    }

    &.is-focused {
      .el-select__icon {
        background-image: url(/icon-arrow-down-hover.svg);
      }
    }
  }
}

.platform-select-dropdown {
  width: 16rem;

  .el-select-group__wrap {
    position: relative;
    padding-bottom: .5rem;
    margin-bottom: .5rem;

    .el-select-group__title {
      display: flex;
      align-items: center;
      height: 2rem;
      padding-left: 1.25rem;
      align-self: stretch;
      color: var(--text-color-light);
      font-size: 0.75rem;
      font-style: normal;
      font-weight: 400;
      line-height: 1.25rem;
    }

    .el-select-group {
      .el-select-dropdown__item {
        height: 2rem;
        padding-left: .75rem;
        color: var(--text-color);
        font-size: 0.875rem;
        font-style: normal;
        font-weight: 400;

        .label-icon {
            padding-right: .62rem;
        }

        &:hover,
        &.is-selected,
        &.is-hovering {
          color: var(--theme-color);
          background-color: transparent;
        }
        &:hover {
          background-color: var(--switch-hover-bg-color);
        }
      }
    }

    &::after {
      content: '';        
      position: absolute; 
      bottom: 0;          
      left: 1.5rem;
      width: calc(100% - 3rem);        
      height: 1px;       
      background-color: var(--border-color); 
    }

    &:last-child {
      padding-bottom: 0;
      margin-bottom: 0;

      &::after {
        display: none;
      }
    }
  }
}
</style>
