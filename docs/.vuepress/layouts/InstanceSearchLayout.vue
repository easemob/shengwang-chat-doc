<template>
  <navbar />
  <main class="instance-search-layout">
    <ClientOnly>
      <Suspense>
        <SearchContent />
        <template #fallback>
          <div class="search-loading">
            <div class="search-loading-spinner"></div>
            <p>搜索加载中...</p>
          </div>
        </template>
      </Suspense>
    </ClientOnly>
  </main>
</template>

<script>
import Navbar from "../components/Navbar.vue";
import { defineAsyncComponent } from "vue";

export default {
  name: "InstanceSearchLayout",
  components: {
    Navbar,
    SearchContent: defineAsyncComponent(() =>
      import("../components/SearchContent.vue")
    )
  }
};
</script>

<style lang="scss">
.search-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  color: #4a5568;
  font-size: 16px;
}

.search-loading-spinner {
  width: 36px;
  height: 36px;
  border: 3px solid #e2e8f0;
  border-top-color: var(--theme-color, #409eff);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

body {
  height: 100%;
}

.ais-Hits-item a {
  color: #242f3d;
}

.ais-Hits-item a:hover {
  color: var(--theme-color);
}

.ais-SearchBox {
  width: 100%;
}

.ais-SearchBox-input {
  height: 40px;
}

.ais-SearchBox-input:focus {
  outline: none;
  border-color: var(--theme-color);
  box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
}

.ais-RefinementList {
  width: 100%;
  margin: 10px 0;
}

.ais-RefinementList-list {
  display: flex;
  flex-flow: row wrap;
}

.ais-Highlight-highlighted,
.ais-Snippet-highlighted {
  background-color: unset !important;
  color: var(--theme-color) !important;
}

.search-box {
  display: flex;
  align-items: center;
  flex-flow: row nowrap;
}

.powered-by {
  margin-left: 20px;
  flex-shrink: 0;
}

.search-box-container {
  font-family: sans-serif;
  padding: 1em;
  max-width: 1080px;
  margin: 75px auto 20px;
  padding: 1em;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.search-category {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.search-container {
  flex: 7;
}

.ais-Hits-list {
  margin-top: 0;
  margin-bottom: 1em;
}

.ais-Hits-item {
  width: calc(100% - 1rem) !important;
  border-radius: 8px;
}

.ais-HierarchicalMenu-count,
.ais-Menu-count,
.ais-RefinementList-count,
.ais-ToggleRefinement-count {
  margin-left: 0.3em;
}

.content-snippet {
  color: #505e72;
}

.content-snippet .ais-Snippet-highlighted {
  font-size: 14px;
}

.ais-ClearRefinements {
  height: 100%;
}

.refinement-list-item {
  padding: 10px 15px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
  font-size: 15px;
  font-weight: 500;
  color: #242f3d;
  background-color: #f7fafc;
  user-select: none;
  margin: 0 15px 10px 0;
}

.refinement-list-item:hover {
  background-color: var(--theme-color);
  color: #fff;
}

.ais-Pagination-item--selected .ais-Pagination-link {
  background-color: var(--theme-color) !important;
  color: #fff !important;
  border-color: var(--theme-color) !important;
}

.ais-Breadcrumb-link,
.ais-HierarchicalMenu-link,
.ais-Menu-link,
.ais-Pagination-link,
.ais-RatingMenu-link {
  color: var(--theme-color) !important;
}

.refinement-list-item--selected {
  background-color: var(--theme-color);
  color: #ffffff;
}

.search-tabs .el-tabs__item {
  pointer-events: none;
}

.no-results {
  text-align: center;
  color: #4a5568;
  font-size: 1em;
  margin-top: 2em;
  padding: 1.5em;
  border-radius: 0.5em;
}

.no-results p {
  margin-bottom: 0;
  font-weight: 500;
  color: #2d3748;
}

.ais-tab-item {
  color: #303133;
  font-size: 15px !important;
  height: 100%;
  line-height: 40px;
  pointer-events: all;
}

.ais-tab-item--active {
  color: #409eff;
}

.instance-search-layout {
  box-sizing: border-box;
  min-height: 100vh;
  padding-top: var(--navbar-height) !important;
  background: #fbfaf7;
  color: #0e0f12;
  font-family: var(--font-family);

  .search-box-container {
    box-sizing: border-box;
    width: calc(100% - 48px);
    max-width: 1008px;
    margin: 32px auto 48px;
    padding: 24px;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    font-family: inherit;
  }

  .search-box {
    width: 100%;
    min-width: 0;
    gap: 16px;
  }

  .ais-SearchBox {
    flex: 1;
    min-width: 0;
    width: auto;
  }

  .ais-SearchBox-input {
    box-sizing: border-box;
    width: 100%;
    height: 44px;
    border: 1px solid #e8e6e1;
    border-radius: 8px;
    background: #fefcf8;
    color: #0e0f12;
    font-family: inherit;
    font-size: 14px;
  }

  .ais-SearchBox-input:focus {
    border-color: #c8c9cc;
    box-shadow: 0 0 0 3px rgb(14 15 18 / 6%);
  }

  .powered-by {
    flex: none;
    margin-left: 0;
  }

  .search-tabs { margin-top: 24px; }
  .search-tabs .el-tabs__nav-wrap::after { background: #e8e6e1; }
  .search-tabs .el-tabs__active-bar { background: #0e0f12; }

  .ais-tab-item {
    color: #5b606b;
    font-size: 13.5px !important;
    font-weight: 500;
  }

  .ais-tab-item--active {
    color: #0e0f12;
    font-weight: 600;
  }

  .refinement-list-item {
    margin: 0 8px 8px 0;
    padding: 7px 12px;
    border: 1px solid #e8e6e1;
    border-radius: 7px;
    background: #f4f3ef;
    color: #5b606b;
    font-size: 13px;
    font-weight: 500;
  }

  .refinement-list-item:hover,
  .refinement-list-item--selected {
    border-color: #c8c9cc;
    background: #e8e7e4;
    color: #0e0f12;
  }

  .ais-Hits-list { margin-top: 16px; }

  .ais-Hits-item {
    box-sizing: border-box;
    width: 100% !important;
    margin-bottom: 12px;
    padding: 16px 20px;
    border: 1px solid #e8e6e1;
    border-radius: 10px;
    background: #fefcf8;
    box-shadow: none;
  }

  .ais-Hits-item p {
    margin: 0 0 8px;
    line-height: 1.5;
  }

  .ais-Hits-item a {
    color: #0e0f12;
    font-size: 15px;
    font-weight: 600;
  }

  .content-snippet {
    color: #5b606b;
    font-size: 14px;
    line-height: 1.7;
  }
}

@media (max-width: 719px) {
  .instance-search-layout {
    padding-top: 96px !important;
  }

  .instance-search-layout .search-box-container {
    width: calc(100% - 32px);
    margin-top: 24px;
    padding: 0;
  }

  .instance-search-layout .search-box {
    flex-wrap: wrap;
  }

  .instance-search-layout .ais-SearchBox {
    flex: 1 0 100%;
  }

  .instance-search-layout .powered-by {
    margin-left: auto;
  }

  .instance-search-layout .ais-Hits-item {
    padding: 14px;
  }
}
</style>
