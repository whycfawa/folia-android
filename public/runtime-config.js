// 运行时音源配置：外部网页音源模块（加载后像内置平台一样注册）。
// 字段约定见 docs/folium/web-sources.md：每项 { module: ES 模块地址, apiBase: 其后端地址 }。
// 模块与后端都指向上线部署的绝对地址：安卓/桌面从本地资源起页、没有同源 /api，只能走绝对地址。
// 网易云的模块随包内置（相对 ./assets/modules/netease.web.mjs），其余两家取线上中转的同源静态文件。
window.__FOLIA_RUNTIME_CONFIG__ = window.__FOLIA_RUNTIME_CONFIG__ || {};
window.__FOLIA_RUNTIME_CONFIG__.webSources = [
  { module: 'https://kakamusic.bbroot.com/kuwo/kuwo-web.mjs', apiBase: 'https://kakamusic.bbroot.com/api/kuwo' },
  { module: './assets/modules/netease.web.mjs', apiBase: 'https://kakamusic.bbroot.com/api/netease' },
  { module: 'https://kakamusic.bbroot.com/qishui/web.mjs', apiBase: 'https://kakamusic.bbroot.com/api/qishui' },
  { module: 'https://kakamusic.bbroot.com/qq/qq-web.mjs', apiBase: 'https://kakamusic.bbroot.com/api/qq' }
];
