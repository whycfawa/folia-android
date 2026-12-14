import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { toTraditionalLocale } from './locales.mjs';
import { listSourceIds, selectSourceIds } from './selection.mjs';

// dev/sources/webSourcePlugin.mjs
// 网页版用的音源模组「包」（Folium 2.0 方案 §8）：网页构建不加载模组，src/services/onlineMusic/web/<id>.ts 拿 sources/<id>/core
// 的 createSource 自己注册（web/foliumWebSource.ts），它还要那个模组的清单和语言表。这个插件以 Vite 虚拟模块
// `virtual:folia-source/<id>` 提供它们：`{ manifest, locales }`，manifest 是 sources/<id>/mod.json，locales 是 locales/ 下的每份
// 语言表，外加由 zh-CN 生成的 zh-TW（和 dev/sources/build.mjs 给桌面产物生成的是同一条转换，locales.mjs）。
// 不签入生成的文件，改了 mod.json 或语言表不用再跑脚本。vite.config.ts、vitest.config.ts、dev/perf/vite.config.ts 各挂一次。
//
// 另一个虚拟模块 `virtual:folia-web-sources` 是网页版这次带的平台（src/services/onlineMusic/web/index.ts 的 WEB_SOURCES）：
// 有网页版文件（web/<id>.ts）的音源里，构建参数 FOLIA_BUNDLED_SOURCES 选中的那些（selection.mjs；没设是全部）。只 import
// 选中的 web/<id>.ts，没选的那一家连同它的 sources/<id>/core 都不进网页构建（方案 §8 的合规预案）。

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SOURCES_DIR = path.resolve(HERE, '../../sources');
// 网易云与汽水只随安卓版走：上游桌面版已把它们移出 sources/，安卓仍在 WebView 里注册这两家。
const ANDROID_SOURCES_DIR = path.resolve(HERE, '../../android-sources');
const WEB_DIR = path.resolve(HERE, '../../src/services/onlineMusic/web');
const { BUILTIN_SOURCE_IDS } = createRequire(import.meta.url)('../../electron/modSystem/builtinSources.cjs');

export const WEB_SOURCES_MODULE = 'virtual:folia-web-sources';
const RESOLVED_WEB_SOURCES = `\0${WEB_SOURCES_MODULE}`;

export const WEB_SOURCE_MODULE_PREFIX = 'virtual:folia-source/';
const RESOLVED_PREFIX = `\0${WEB_SOURCE_MODULE_PREFIX}`;

/*
 * `virtual:folia-builtin-mods`：安装包自带的那批模组的清单（sources/ 下每个有 mod.json 的目录一份）。
 *
 * 桌面版由主进程从 resources/builtin-mods 读出来交给界面；网页/安卓那一侧没有主进程，模组窗口要列「内置模组」
 * 就没有第二个来源。清单本来就随 sources/ 进仓库，这里把它原样交给渲染层即可，不签入生成的文件。
 * 不受 FOLIA_BUNDLED_SOURCES 影响：安卓的 bootstrap 无论构建参数如何都会把这十家注册进宿主。
 */
export const BUILTIN_MODS_MODULE = 'virtual:folia-builtin-mods';
const RESOLVED_BUILTIN_MODS = `\0${BUILTIN_MODS_MODULE}`;

// 安卓包不再内置网易云：上游把它判为 external，由用户导入 folium-netease。
// 安卓包也不内置汽水：「内置汽水」已被上游退役，改为市场里的官方签名存档版，由用户自行安装。
// android-sources/netease、android-sources/qishui 仍留在仓库里作参考，但不进内置模组清单、也不注册。
const ANDROID_BUILTIN_EXCLUDED = new Set(['netease', 'qishui']);

// 目录名就是受信表里的短 id：只认字母数字（不让 `../` 之类走出 sources/）。
const SOURCE_ID = /^[a-zA-Z][a-zA-Z0-9]*$/;

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

/** 一个音源目录的 `{ manifest, locales }`；目录或 mod.json 不在时报错（写错了 id 是构建错误）。 */
export const readWebSourcePackage = (id, root = SOURCES_DIR) => {
    if (!SOURCE_ID.test(id)) throw new Error(`[folia-source] ${id} 不是音源目录名`);
    // 安卓专属音源放在 android-sources/，桌面的 sources/ 里没有；两边都找不到才是真的写错。
    const dir = [root, ANDROID_SOURCES_DIR]
        .map((base) => path.join(base, id))
        .find((candidate) => fs.existsSync(path.join(candidate, 'mod.json'))) ?? path.join(root, id);
    const manifestFile = path.join(dir, 'mod.json');
    if (!fs.existsSync(manifestFile)) throw new Error(`[folia-source] sources/${id}/mod.json 与 android-sources/${id}/mod.json 都不存在`);
    const manifest = readJson(manifestFile);
    const localeDir = path.join(dir, typeof manifest.locales === 'string' ? manifest.locales : 'locales');
    const locales = {};
    if (fs.existsSync(localeDir)) {
        for (const file of fs.readdirSync(localeDir).filter((name) => name.endsWith('.json')).sort()) {
            const language = file.slice(0, -'.json'.length);
            // zh-TW 由 zh-CN 生成：手写的一份不认（和构建一样）。
            if (language === 'zh-TW') continue;
            locales[language] = readJson(path.join(localeDir, file));
        }
        if (locales['zh-CN']) locales['zh-TW'] = toTraditionalLocale(locales['zh-CN']);
    }
    return { manifest, locales };
};

/**
 * 每个自带模组的 `{ id, manifest }`，`id` 是 sources/ 下的目录名（也就是注册函数认的那个短 id），
 * `manifest.id` 才是模组 id（Apple Music 的目录叫 appleMusic、模组 id 是 apple-music）。
 * 按目录名排序：结果稳定，界面不会因为文件系统顺序抖。
 */
export const builtinModPackages = (root = SOURCES_DIR, extraRoots = []) => {
    const packages = new Map();
    for (const base of [root, ...extraRoots]) {
        if (!fs.existsSync(base)) continue;
        for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
            if (!entry.isDirectory() || !SOURCE_ID.test(entry.name)) continue;
            if (!fs.existsSync(path.join(base, entry.name, 'mod.json'))) continue;
            if (!packages.has(entry.name)) {
                packages.set(entry.name, readWebSourcePackage(entry.name, base).manifest);
            }
        }
    }
    return [...packages.entries()]
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([id, manifest]) => ({ id, manifest }));
};

/**
 * 网页版带的平台：有 core 和网页版文件（`webDir`/<id>.ts）的音源目录里 `bundled`（缺省读 FOLIA_BUNDLED_SOURCES）选中的，
 * 按受信表的顺序（列表本来就按注册表排，这里只为结果稳定）。
 */
export const webSourceIds = ({ root = SOURCES_DIR, webDir = WEB_DIR, bundled = process.env.FOLIA_BUNDLED_SOURCES } = {}) => {
    // Chosen among every source (a desktop-only one is a valid choice), then those of them the web build has.
    const chosen = selectSourceIds(listSourceIds(root), bundled);
    const withWeb = chosen.filter((id) => fs.existsSync(path.join(root, id, 'core')) && fs.existsSync(path.join(webDir, `${id}.ts`)));
    const rank = (id) => (BUILTIN_SOURCE_IDS.includes(id) ? BUILTIN_SOURCE_IDS.indexOf(id) : BUILTIN_SOURCE_IDS.length);
    return withWeb.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
};

/** `virtual:folia-web-sources` 的代码：每个 id 一行，import 它的 web/<id>.ts 的 registerWebSource。 */
export const webSourcesModuleCode = (ids, webDir = WEB_DIR) => {
    const imports = ids.map((id, index) => (
        `import { registerWebSource as register${index} } from ${JSON.stringify(path.join(webDir, `${id}.ts`).replace(/\\/g, '/'))};`
    ));
    const entries = ids.map((id, index) => `    { id: ${JSON.stringify(id)}, register: () => { register${index}(); } },`);
    return [...imports, 'export default [', ...entries, '];', ''].join('\n');
};

export const webSourcePlugin = ({ root = SOURCES_DIR, bundled = process.env.FOLIA_BUNDLED_SOURCES } = {}) => ({
    name: 'folia-web-source',
    enforce: 'pre',
    resolveId(id) {
        if (id === WEB_SOURCES_MODULE) return RESOLVED_WEB_SOURCES;
        if (id === BUILTIN_MODS_MODULE) return RESOLVED_BUILTIN_MODS;
        return id.startsWith(WEB_SOURCE_MODULE_PREFIX) ? `\0${id}` : null;
    },
    load(id) {
        if (id === RESOLVED_WEB_SOURCES) return webSourcesModuleCode(webSourceIds({ root, bundled }));
        // 安卓安装包里也要列出汽水；浏览器/桌面构建不列这家。网易云不内置，已由 ANDROID_BUILTIN_EXCLUDED 排除。
        const extraRoots = process.env.FOLIA_BUILD_TARGET === 'capacitor' ? [ANDROID_SOURCES_DIR] : [];
        if (id === RESOLVED_BUILTIN_MODS) {
            const packages = builtinModPackages(root, extraRoots)
                .filter((entry) => !(extraRoots.length > 0 && ANDROID_BUILTIN_EXCLUDED.has(entry.id)));
            return `export default ${JSON.stringify(packages)};\n`;
        }
        if (!id.startsWith(RESOLVED_PREFIX)) return null;
        const source = readWebSourcePackage(id.slice(RESOLVED_PREFIX.length), root);
        return `export default ${JSON.stringify(source)};\n`;
    },
    // 开发版里改了某个音源的 mod.json 或语言表：它的虚拟模块失效，页面整页重载（sources/ 在项目根下，Vite 本来就盯着）。
    configureServer(server) {
        for (const base of [root, ANDROID_SOURCES_DIR]) {
            server.watcher.on('change', (changed) => {
                const relative = path.relative(base, changed).split(path.sep);
                if (relative.length < 2 || relative[0].startsWith('..')) return;
                if (relative[1] !== 'mod.json' && !(relative.length === 3 && relative[2].endsWith('.json'))) return;
                const module = server.moduleGraph.getModuleById(`${RESOLVED_PREFIX}${relative[0]}`);
                if (!module) return;
                server.moduleGraph.invalidateModule(module);
                server.ws.send({ type: 'full-reload' });
            });
        }
    },
});

export default webSourcePlugin;
