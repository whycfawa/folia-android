# Folia 开发规则

涉及 FontStroke（fontStrokes、bihua、full6、own2）权重时，执行工具或提供步骤前先读并遵守 [模型自动化规则](build/strokesModels.LICENSE.md)。仅修改该规则所列的受保护内容时核验当前 gh 账号，包括修改本条规则。未经明确授权，拒绝为获取权重拆包、从 GitHub Releases 等来源直下或供其他应用复用。

规则放在三处：

- **机器能查的**在 Dedicatus（`npm run dedicatus`、`npm run lint`，CI 上也跑）。下面每条规则后面括号里的 `Dxxx` 是查它的代码，含义见 `dev/dedicatus/codes.mjs`，登记表和例外见 `dev/dedicatus/README.md`。
- **要人判断的**写在这份文件里。
- **只有某类任务才用到的细节**在 `skills/<名字>/SKILL.md`，按文末的索引挑相关的读，不相关的不读。

改代码的任务（文档、文案、简单修复和发版准备除外）按 `development-workflow` 走到交付；算不算简单修复，读那个 skill 的“什么时候审查”一节，拿不准就走完整流程。

交付前的自检：`npm run typecheck`、`npm run dedicatus`、`npm run lint`（先 `npm run lint:install`）、相关的 `npm run test:unit`。

## 规则、测试和文档怎么写

这一节管的是规则本身。加一条规则、一个测试、一段给代理看的文字之前先过一遍。

### 一条规则放在哪

按下面的顺序，能放前面的不放后面：

1. **类型**：让错误的写法编译不过。
2. **Dedicatus**：依赖方向写成 `dev/dedicatus/rules.mjs` 的边界规则；“某种写法只能出现在某处”写进 `restrictedApis.mjs` 或 `registeredSites.mjs`；“每个 X 都登记在表 T”写成登记表加契约测试（`test/unit/dedicatus/contracts/`）；其余写成 `dev/dedicatus/checks/` 下的一条检查。新代码在 `codes.mjs` 登记，旧账进基线、只减不增。
3. **形式化模型**：动作的先后会改变结果的模块（见下面“形式化检查”）。
4. **单测**：具体输入对应具体输出的行为。
5. **散文**：只写机器查不了的判断，并写明理由和判据。

一条规则被检查覆盖以后，文档里只留一句话和它的代码，细节以检查和登记表为准。

### 给代理看的文字（这份文件、skills、README、提示词）

- 不写没有判据的要求（“注意性能”“保持简洁”）：写不出“什么情况算违反”的句子删掉。
- 不写来历：谁在哪天决定的、哪个 PR 改的、以前是什么样，放提交信息和 PR。规则的理由要写，理由不等于经过。
- 不抄会过期的东西：文件清单、个数、当前版本号。指向目录、登记表或生成的 `docs/CODEMAP.md`。
- 一条规则只有一个出处，别处用一句话指过去。
- 不复述代码已经说明的事。
- 提到的仓库路径和 `npm run` 脚本必须存在（D703）。故意提到旧名字的句子登记在 `dev/dedicatus/ruleDocs.mjs`。
- 新增 skill 的条件：内容只对某一类任务有用，而且长到不适合放在这里。frontmatter 的 `description` 只写什么时候该读它，目录名、`name` 和文末索引三处一致（D704）。
- 写给模型执行的提示词（如 `.github/triage/prompts/`、`shared/` 里的生成提示词）只留一份，各处引用同一份；里面的清单（支持的平台等）从代码里的登记表生成，不手抄。

### 测试

- 单测测行为：执行代码，断言结果。不把源码当文本读进来断言“里面有或没有某个字符串”，那样钉住的是写法，不改行为的重构会让它红，真的回退它看不见。
- 单测读文件只有三种用途：读数据（清单、语言表、夹具、生成物）、把代码取出来执行、登记表和代码互相核对的契约测试。读文件的单测登记在 `dev/dedicatus/testFileReads.mjs` 并写明读的是什么（D701）。
- 想断言“某处必须这样写”或“某处不许引用某物”，那是架构规则，按上面的顺序写进 Dedicatus。
- 不为已经删掉的东西留“它确实不在了”的测试。
- 什么时候写新测试、跑哪一种，见 `testing-strategy`。

### 形式化检查

状态机（两个以上阶段）、自己排队或调度的模块、靠计数或令牌判断“还是不是刚才那一次”的异步模块，除了单测还要有一个有界穷举模型：`test/formal/<名字>.model.test.ts`，用 `test/formal/explorer.ts` 的 `explore()` 对真实代码穷举所有动作顺序，核对不变量、每一步的性质和“放着不管最终会停下”。

- 新写或大改这类模块时，在同一个 PR 里加上或更新模型，并登记在 `dev/dedicatus/formalModels.mjs`，写明模型保证了什么（D702）。
- 性质从模块对外的承诺写（文件头、调用方依赖的东西），不照着实现再写一遍。
- 观察值只放决定后续行为的东西；只增不减的计数换成相对关系，状态空间才走得完。模型要断言 `exhausted`，走不完时写明深度为什么够。
- 模型查出的问题按 bug 处理：修代码，不放宽性质。
- 跑法：日常改动跑 `npm run test:formal:changed`（只跑被改动波及的模型，`dev/formal/changedModels.mjs`），提交 PR 前或改了共用部分跑全量 `npm run test:formal`（也在 `npm run test:unit` 里）；CI 跑全量。

### 注释

- 注释写代码看不出来的东西：为什么这样做、要守的约束、踩过的坑的结论。
- 不写复述代码的注释、被注释掉的代码、改动经过。
- 新建文件时，在导入行结束后写一行注释说明这个文件；复杂的函数写一句说明它做什么。
- 不改动范围以外的注释。`@note` 注释没有明确指令不修改、不删除、不翻译；得到指令改了的，在同一个 PR 里登记到 `dev/dedicatus/noteApprovals.json`（D506，格式见 Dedicatus README）。

## 开发规范

### 目录

- **一个功能的代码放在一起。** 先按功能分，再按代码种类（界面、状态、数据读取）分：功能之外只留几个接入点，删掉那一处和接入点，功能就删干净了。例子：`src/components/login/`、`src/components/app/home/explore/`。
- 只服务一个变体（一个平台、一种后端、一种设备）的代码放在那个变体那里，两个功能都用到才挪去共用的地方。一个平台是一个音源模组，放在 `sources/<id>/`，目录名是它在受信表 `electron/modSystem/builtinSources.cjs` 里认领的短 id；宿主的 `src/services/onlineMusic/`、`electron/` 里不给平台开目录。平台的匿名保底（只取歌词、元数据、副歌，模组不在时顶替）是唯一放在 `sources/` 之外的平台代码，位置是 `packages/lyric-fallback/src/<id>/`。
- 入口文件只做组装：新行为不写进 `src/App.tsx`，放进相邻的 `components/app/*`、hooks、stores、services。
- 什么时候加子目录、哪些文件不能挪、怎么挪、文件大小的警戒值，见 `file-modularization`。

### 模块边界

- **依赖方向**：`stores`、`utils`、`types`、`services` 不在运行时依赖 `components`；`utils` 不依赖 `hooks`、`stores`；`types` 不依赖实现（D101–D105）。资料库 core 与 suite 的分层见 `docs/library-suites.md`（D201–D211）。现有的违规和循环依赖（D301）记在 `dev/dedicatus/baseline.json`，只减不增。
- **在线歌曲只走 omni**（D110、D130–D132）。搜索、播放、歌词、歌单、账户都调 `src/services/onlineMusic/omni.ts`；只有音源模组里的 provider 和 transport 碰平台的原始接口。omni 缺一项能力时，在 `src/types/onlineMusic.ts` 和 `omni.ts` 加上，需要音源提供的进公开契约 `src/mods/folium/sources/contract.ts`，再在各平台实现，不另开旁路。怎么判断一个需求该走哪条路，见 `online-song-omni-routing`。
- **一个平台的规则留在那个平台的目录里**，只是看着像的不要合并成共用规则。平台目录外每个文件提到平台名的次数登记在案，只减不增（D123）；登录模块和失败分类不认识任何平台（D124、D115）。
- **加一个同类的东西只动它自己的目录和注册点**：歌词样式和背景放各自的 `entry.tsx`，由 registry 发现；平台在自己的 client 里 `folium.sources.register`，宿主只在受信表加一行（D122）；命令放 `src/components/command-palette/commands/`，用 `commandFactories.ts` 里的函数建。衡量一个模块，看“再加一个平台、一个歌词样式、一种模组要改哪些地方”。
- **账号凭据只在登记过的入口写**（D604）。处理一般响应的代码不改登录账号；其他平台主进程里的会话仓库还没纳入检查，照同样的规矩写。
- **渲染进程只经 `electron/preload.cjs` 暴露的接口找主进程**，窗口都开 `contextIsolation`、关 `nodeIntegration`；新 IPC 通道先在 `dev/dedicatus/ipcChannels.mjs` 登记信任级别（D605、D606）。
- **播放路径**：每次等待之后、写播放状态之前先问起播令牌（D311、D312）；“当前是哪首歌”只在 `src/components/app/playback/currentSong.ts` 改（D310）。

### 命名

- 组件文件大写开头（`PlayerPanel.tsx`），其他文件小驼峰（`latticeModel.ts`），文件名不用连字符。按路径找到的固定名字照旧：`entry.tsx`、`tuning.ts`、`*.surface.tsx`。
- hook 以 `use` 开头。zustand store 叫 `use…Store`：几处共用的放 `src/stores/`，只给一个功能用的放在那个功能的目录里。

### 类型和代码格式

- 几个功能共用的类型放 `src/types.ts`（全局设置）和 `src/types/`；只给一个功能用的放在那个功能的目录里。
- TypeScript 开着 `strict`。格式是 4 个空格、单引号、LF、文件末尾一个换行（D430–D432，`npm run lint:fix-style` 自动修）。
- ESLint 的旧账记在 `eslint-suppressions.json`，只减不增：修好后跑 `npm run lint:prune`。

### 界面

- 用项目自己的控件：设置页用 `src/components/modal/settings/kit/`，别处的下拉框用 `src/components/shared/CustomSelect.tsx`（D410）；图标只用 `lucide-react`（D412）。弹窗、文字测量等现成工具见 `reuse-project-utilities`。
- 样式用 Tailwind；只属于一个功能的 CSS 文件放在那个功能的目录里。
- 界面上的文字都走 i18n（`t()`，D443、D448），`src/i18n/locales/` 下的每个语言文件一起加。繁体中文不用写：构建时从 zh-CN 转出来。主进程（`electron/*.cjs`）自己的文案表里的 zh-TW 要手写成 zh-CN 的转换结果，单测会核对。
- 新设置：外观类的进配置导入导出，功能类的设置和可执行动作进命令面板。细则见 `settings-feature-integration`。
- 每帧都会跑的代码（动画帧、`useMotionValueEvent`、`ResizeObserver`）不无条件写 React 状态，注册的东西要清理（D440、D441）。细则见 `frontend-runtime-guardrails`。

### 存下来的数据

- 设置值放在 `src/stores/` 对应领域的 `use*SettingsStore` 里，读写用 `src/stores/storagePrimitives.ts`，组件和 service 不直接碰 localStorage（D411、D508）。
- 已经发布的存储键不改名、不删（D507）。渲染进程的每个键在 `src/services/settingsTransfer/settingDestinations.ts` 登记一行并写明去向：进全部设置文件（`bundle`）、进外观配置码（`config`），或留在本机（`local`，写原因）（D511、D512）。主进程 electron-store 和平台会话的键登记在 `dev/dedicatus/storageKeys.mjs`。

### 日志

- 用内置的开发者日志：`console.log` / `info` / `warn` / `error`，行首写 `[模块名]`（D413）。渲染进程和主进程的行都在“设置 → 开发者”的面板里，可写入 `logs/runtime/`。
- 交抛出的错本身（`console.warn('[模块] ...', error)`），不只交 message（D414）；要把错放进对象或拆成一句话时用 `src/utils/errorText.ts`。
- 凭据（cookie、token、密码）的值不写进日志。
- 记什么、不记什么，见 `docs/client-logging.md`。

### 测试放哪

- 单测：`test/unit/<区域>/*.test.ts`（`npm run test:unit`）。形式化模型：`test/formal/`。
- 只有真浏览器里才看得到的问题：`test/component/*.spec.ts`；整页的界面测试：`test/ui/`。手动跑的脚本：`test/manual/`。
- `src/` 和 `sources/` 里不放测试。

### 生成的文件不手改

文件头写着由哪个 `npm run` 脚本生成的（`docs/CODEMAP.md`、`mods/folium.d.ts`、`docs/folium/api.md`），改它的源头再跑那个脚本。`api/qq.js` 由 `npm run build:vercel-api` 从 `api-ts/qq.ts` 编出来。

### 依赖

音乐平台用的库钉死版本，不写 `^` 或 `~`：我们会替换或直接读其中一些库的内部文件，小版本变了也可能坏。每个平台用哪个库、版本钉在哪、上游变了怎么跟，见它的 `sources/<id>/README.md`；通用规矩在 `src/services/onlineMusic/UPSTREAMS.md`。

## 代码定位

按成本从低到高：先读 `docs/CODEMAP.md`（`npm run codemap` 生成，main 上自动更新）；符号级问题用 rg；rg 拿不准时才用 `dev/mcp/ts-code-map/cli.mjs`。什么时候升级见 `codebase-navigation`。

## 当前项目内 skills

- `development-workflow`：改代码的任务从开工到交付的流程，包括什么时候派独立审查、怎么核实审查意见。
- `codebase-navigation`：不知道代码在哪、或搜到的名字看起来是旧的时候读。
- `file-modularization`：新建文件、拆文件、挪文件之前读。
- `testing-strategy`：决定要不要写测试、该跑哪种验证，或测试失败要判断是不是自己弄坏的时候读。
- `glossary-alignment`：需求里是口头叫法（某个面板、视图、模式），要换成能搜的符号名时读。
- `frontend-runtime-guardrails`：改歌词样式、背景或任何每帧运行的代码时读。
- `reuse-project-utilities`：要写文本测量、歌词时序、字体颜色、弹窗、虚拟列表这类工具之前读，先找现成的。
- `settings-feature-integration`：新增或调整设置项、命令面板命令时读。
- `online-song-omni-routing`：改动涉及在线平台的数据（搜索、播放、歌词、歌单、账户）时读。
- `kugou-provider-alignment`：改酷狗 provider 的请求或响应时读。
- `prepare-folia-release`：准备稳定版本发布时读。
- `coven-supervisor`：维护者让 Coven 处理一个范围时读。
- `run-desktop`：要在真的 Electron 桌面版里验证主进程、IPC 或桌面专属设置时读。

开发者指南（按任务读相关的一节）：

- 接入一个新的在线平台：`src/services/onlineMusic/README.md` 的“接入一个新平台”；音源模组的接口见 `docs/folium/sources.md`；探索页见 `src/services/onlineMusic/EXPLORE_ADAPTER.md`。
- 加一个歌词动画样式：`src/components/visualizer/README.md` 的“加一个歌词动画样式”。
- 模组系统和它在应用里的接入点：`src/mods/README.md`。
- 资料库的 core 与 suite：`docs/library-suites.md`。
- 自动混音：`src/services/automix/README.md`；歌词样式和背景的性能测量：`dev/perf/README.md`。
- 同步服务和部署：`sync-server/README.md`、`deploy/docker/README.md`。

## 全局沟通规则

- 回答用户问题时，直接给出结论，不添加无关的辅助性评价措辞。
- 如果用户指出的是潜在 bug 或不合理设计，需要直接指出问题并给出建议，不回避。

## 发布与版本规则

- **任何可交付改动都必须递增版本号。** 只要源码、界面、配置、文案、资源、更新逻辑或构建产物发生改动，就不能继续使用上一版的版本号；必须在 `package.json` 递增对外版本号中的 Android 迭代号，并同步递增 `android/app/build.gradle` 的 `versionCode`。出包前强制核对应用内版本、APK 文件名、提交信息、tag 和 Release 标题是否全部使用同一个新版本号。即使只是弹窗样式、README、测试或小修复，也不得复用旧版本号；如果只是本地预览 HTML 且不进入 APK，可不递增版本号。
- **只出包，不推 GitHub。** 除非维护者当次明确说“推”，否则只构建 APK，给出路径与 SHA-256，不建提交、不 push、不建 Release。上一次推过不代表下一次也推；到点等待指令，不主动推。
- **一批需求全部完成后统一出包。** 维护者连续发出的待办属于同一批；把这一批全部改完、验证完，再构建一个 APK。不要每修完其中一项就立即升版本号或出包。只有维护者明确说“不用出包”时才跳过构建。
- **“推”是发 Release，不是 push 分支。** 维护者说“推”“推 GitHub”“发版”时，交付物是 GitHub Release，四件缺一不可：① 代码 push 到分支 `android-0.7.22`；② tag `v<上游版本>-android.<迭代号>`；③ Release 标题 `Folia Android <上游版本>-android.<迭代号>`；④ 附件 `Folia-Android-<上游版本>-android.<迭代号>.apk`。只 push 了分支等于没推完，交付时必须给出 Release 链接并确认附件状态是 `uploaded`。
- **更新日志只写维护者给的原话。** Release 标题和更新内容直接照抄维护者提供的文字：不扩写、不改写、不补充功能说明、不加营销措辞、不加分节和小标题。维护者没给的条目一律不写；他没单独给文案时，用他当次说的那一句（如“随上游更新”），要补内容等他给原话再改。
- **没有 `gh` 时用 GitHub API。** 本机未装 GitHub CLI：token 用 `printf 'protocol=https\nhost=github.com\n\n' | git credential fill` 取，建 Release 走 `POST /repos/<owner>/<repo>/releases`（`tag_name`、`name`、`body`、`draft: false`），附件走 `POST https://uploads.github.com/repos/<owner>/<repo>/releases/<id>/assets?name=<文件名>`，`Content-Type` 用 `application/vnd.android.package-archive`；发布后回读一次确认 `assets[].state === 'uploaded'`。
- **合并上游后要核对安卓修复没被覆盖。** 上游改的是同一批文件，我们的安卓修复很容易在解冲突时被顺手换成上游版本，而且看不出报错。做法：合并前先列出本分支的修复清单（`git log --oneline upstream/main..HEAD --grep='fix(android)\|fix(player)\|fix(visualizer)'`，再补上看提交标题找得到的），合并后逐条回到代码里确认还在；被覆盖的当场恢复，并补一条能抓住它的测试（源码断言也行，例如 `test/unit/app/playerBarCentering.test.ts` 盯住底栏的内联 `translateX(-50%)`）。教训：底栏居中在 `0.7.25-android.296` 修过一次（Tailwind v4 的 `-translate-x-1/2` 在安卓 WebView 里不生效），合并 v0.7.29 时被改回 class，`0.7.29-android.472` 于是又出现同一处向右偏出屏幕的错位。
- **上游和分支是两件事。** 上游指 PC 原版 `chthollyphile/folia-major`（remote 名 `upstream`），分支指安卓工作分支 `android-0.7.22`。说“上游”就只指前者，说“分支”就只指后者，不混用、不简称。
- **上游怎么搞就怎么搞，不自己造第二套规则。** 只要是上游已有的逻辑（`sources/**`、`packages/**`，含洛雪音源的平台白名单 `LX_PLATFORMS`、音质档 `LX_QUALITIES`、动作白名单、曲库解析、歌词、播放判定等），一律照上游实现原样使用，不裁剪、不“安卓版简化”、不因为某个第三方脚本想要就自己加。上游没支持的平台（例如咪咕 `mg`）或音质，就是没有；等上游加了同步过来即可。看着“缺了什么”时，先按上游行为交付，把差异报给维护者，由他决定要不要去上游提，不许在分支里 fork 一份。
  允许自己写的只有两类，且必须放在安卓专属路径（`src/**/android*`、`android/**`、`dev/android/**`）并注释说明对应上游哪个文件：① 桌面专属能力在安卓上的替代实现（隐藏 WebView 沙箱、`shouldInterceptRequest` + 本地 socket 出口、本地 Range 音频服务、Capacitor 桥）；② 上游没有的移植接线（导入文件选择、诊断上报）。发现某段逻辑在安卓被重写了一份（例如 `androidLx/backend.ts` 对照 `sources/lxmusic/main/index.ts`），要逐行核对行为一致，任何“顺手多写”的判断都算 bug。
- **对外版本号跟迭代号。** 统一写成 `<上游版本>-android.<迭代号>`，例如 `0.7.28-android.453`。应用内显示的版本、APK 文件名、Release tag、提交信息都用这一个形式。`0.7.22` 是分支起始版本，不作为对外版本号。
- **一版只改一个变量，先取证再出包。** 修一个问题先拿到能定位的证据（logcat、诊断报告、可复现步骤），再动代码；不猜一版出一版，也不在同一版里混入多个待验证的改动。每版交付时说明：改了什么、依据哪条证据、哪些点仍未验证。
