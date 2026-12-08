<script lang="ts" setup>
import { ref, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getLandingSidebarRoot } from './breadcrumbSidebarContext'
import { MENU_PAGE } from './sidebarBreadcrumb'

const PLATFORM_ICON_MAP = {
  android: {
    icon: "/icon-Android.svg",
    activeIcon: "/icon-Android-hover.svg"
  },
  ios: {
    icon: "/icon-iOS.svg",
    activeIcon: "/icon-iOS-hover.svg"
  },
  web: {
    icon: "/icon-web.svg",
    activeIcon: "/icon-web-hover.svg"
  },
  harmonyos: {
    icon: "/icon-harmonyos.svg",
    activeIcon: "/icon-harmonyos-hover.svg"
  },
  windows: {
    icon: "/icon-windows.svg",
    activeIcon: "/icon-windows-hover.svg"
  },
  ["react-native"]: {
    icon: "/icon-ReactNative.svg",
    activeIcon: "/icon-ReactNative-hover.svg"
  },
  flutter: {
    icon: "/icon-flutter.svg",
    activeIcon: "/icon-flutter-hover.png"
  },
  unity: {
    icon: "/icon-unity.svg",
    activeIcon: "/icon-unity-hover.svg"
  },
  uniapp: {
    icon: "/icon-uni-app.svg",
    activeIcon: "/icon-uni-app-hover.svg"
  },
  applet: {
    icon: "/icon-mini-program.svg",
    activeIcon: "/icon-mini-program-hover.svg"
  },
  ["server-side"]: {
    icon: "/icon-platform.svg",
    activeIcon: "/icon-platform-hover.svg"
  }
};

const allOptions = [
  {
    label: "平台",
    options: [
      {
        value: "android",
        label: "Android"
      },
      {
        value: "ios",
        label: "iOS"
      },
      {
        value: "web",
        label: "Web"
      }
    ]
  }
];

const platform = ref("android");
const kitVersion = ref("v5");
const versionOptions = computed(() =>
  ['v4', 'v5'].filter(version => version !== 'v5' || platform.value !== 'web')
);
const versionLabel = computed(() => `${kitVersion.value.slice(1)}.x`);
const options = computed(() => [{
  ...allOptions[0],
  options: allOptions[0].options.filter(item => kitVersion.value !== 'v5' || item.value !== 'web'),
}]);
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
    if (currentPath.indexOf("/callkit") == 0 || currentPath.indexOf("/docs/callkit") == 0) {
      const splitRoute = currentPath.split("/");
      if (splitRoute[1] === "docs") splitRoute.splice(1, 1);
      kitVersion.value = splitRoute[2];
      platform.value = splitRoute[3];
    }
  },
  { immediate: true }
);

// 切换平台，如果有相同路径的route就直接跳转
const getRoutePaths = (routes: typeof router.options.routes, parentPath = ''): string[] =>
  routes.flatMap(item => {
    const path = item.path.startsWith('/') ? item.path : `${parentPath}/${item.path}`;
    return [path, ...(item.children ? getRoutePaths(item.children, path) : [])];
  });

const onChange = (platform) => {
  const nextPlatformDocRouters = getRoutePaths(router.options.routes);

  let newPath = getCurrentPath().split("/");
  if (newPath[1] !== "docs") newPath.splice(1, 0, "docs");
  newPath[4] = platform;
  const nextPathPath = newPath.join("/");

  if (nextPlatformDocRouters.indexOf(nextPathPath) > -1) {
    router.push(nextPathPath);
  } else {
    router.push(`/docs/callkit/${kitVersion.value}/${platform}/product_overview.html`);
  }
};

// 与 SDK 一致，切换版本后进入当前平台对应版本的快速开始。
const onVersionChange = (version: string) => {
  if (!versionOptions.value.includes(version)) return;
  router.push(`/docs/callkit/${version}/${platform.value}/quickstart.html`);
};
</script>

<template>
  <div class="platform-version-switch">
    <el-select v-model="platform" class="platform-select" @change="onChange" placeholder="请选择" placement="bottom-end" popper-class="platform-select-dropdown">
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
      <button type="button" class="version-trigger" aria-label="选择 CallKit 文档版本">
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
    <span v-else class="version-fixed">{{ versionLabel }}</span>
  </div>
</template>

<style lang="scss" scope>
.option-content:hover .default {
  display: none;
}

.option-content .active {
  display: none;
}

.option-content:hover .active {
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
