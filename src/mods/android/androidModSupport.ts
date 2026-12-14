// src/mods/android/androidModSupport.ts
// 桌面端专属、安卓端核心功能无法使用的模组清单：只用于“安装前提示”。
// 判定依据：这些模组依赖 Windows 任务栏 / macOS 菜单栏、独立桌面悬浮窗（BrowserWindow）、
// Wallpaper Engine 原生联动、系统媒体桥（SMTC/MPRIS）、全局快捷键、桌面全屏影院窗口、
// 透明视频导出（render.export）或系统 Python 等安卓上不具备的能力。
// 仅作提示，不阻止安装；模组源码不做任何改动。

const ANDROID_UNSUPPORTED_MOD_IDS: ReadonlySet<string> = new Set([
    // Windows 任务栏 / macOS 菜单栏
    'taskbar-lyrics',
    'taskbar-lyrics-compact',
    'splayer-taskbar-lyrics',
    'taskbar-controls',
    'taskbar-player',
    'menubar-lyrics',
    // 独立桌面 / 悬浮歌词窗（BrowserWindow）
    'desktop-lyric',
    'folia-desktop-lyric',
    'amll-desktop-lyric',
    'cloud-lyric-float',
    'lyric-float',
    'enhanced-remote-widget',
    // Wallpaper Engine（Windows 原生 / GPU 捕获）
    'wallpaper-engine-bg',
    'we-wallpaper',
    // 系统媒体 / 桌面集成
    'smtc-bridge',
    'global-hotkeys',
    'alternative-discord-presence',
    'just-enough-setting',
    'remote-window-edge',
    // 桌面全屏影院窗口
    'bili-mv-cinema',
    'kugou-mv-cinema',
    // 透明视频导出（render.export 不支持）
    'transparent-mov-export',
    // 依赖系统 Python / uv
    'mic-lyric-sync',
]);

/** 该模组在安卓端是否核心功能不可用（桌面端专属）。 */
export const isAndroidUnsupportedMod = (modId: string): boolean => ANDROID_UNSUPPORTED_MOD_IDS.has(modId);
