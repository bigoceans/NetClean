# 全网净化大师 NetClean

> 挡广告、清弹窗，把搜索结果收拾干净；划词就能搜、能翻译；护眼、暗黑、视频增强都在一个面板里。
> 配置只存本地浏览器，不上传。

![license](https://img.shields.io/badge/license-MIT-blue.svg)
![version](https://img.shields.io/badge/version-3.0.2-brightgreen.svg)
![tampermonkey](https://img.shields.io/badge/Tampermonkey-4.19%2B-orange.svg)
![size](https://img.shields.io/badge/size-~903KB-lightgrey.svg)

---

## 📑 目录

- [截图展示](#-截图展示)
- [功能一览](#-功能一览)
- [站点支持列表](#-站点支持列表)
- [安装方法](#-安装方法)
- [快速上手](#-快速上手)
- [设置面板](#-设置面板)
- [护眼模式](#-护眼模式)
- [视频功能](#-视频功能)
- [划词搜索](#-划词搜索)
- [搜索结果美化](#-搜索结果美化)
- [关键词 / 网址过滤](#-关键词--网址过滤)
- [干净复制](#-干净复制去追踪参数)
- [WebDAV 同步](#-webdav-同步)
- [第三方服务（可选）](#third-party)
- [验证码识别](#-验证码识别)
- [快捷键](#-快捷键)
- [配置导入 / 导出](#-配置导入--导出)
- [配置契约](#config-contract)
- [站点级生效范围](#️-站点级生效范围一个模式--一份名单)
- [隐私声明](#-隐私声明)
- [常见问题](#-常见问题)
- [更新日志](#-更新日志)
- [Roadmap](#-roadmap)
- [致谢](#-致谢)
- [作者](#-作者)
- [许可](#-许可)

---

## 📸 截图展示

| 设置面板（浅色） | 设置面板（深色） | 本页体检 · 外部请求 |
|---|---|---|
| ![](https://raw.githubusercontent.com/bigoceans/NetClean/main/images/panel-light.png) | ![](https://raw.githubusercontent.com/bigoceans/NetClean/main/images/panel-dark.png) | ![](https://raw.githubusercontent.com/bigoceans/NetClean/main/images/netlog.png) |

| 暗黑跟随系统 | WebDAV 同步说明 | 视频增强 |
|---|---|---|
| ![](https://raw.githubusercontent.com/bigoceans/NetClean/main/images/theme-follow.png) | ![](https://raw.githubusercontent.com/bigoceans/NetClean/main/images/webdav-help.png) | ![](https://raw.githubusercontent.com/bigoceans/NetClean/main/images/video-tools.png) |

| 划词翻译 · 长文收起 | 移动端面板 · 底部胶囊菜单 |
|---|---|
| ![](https://raw.githubusercontent.com/bigoceans/NetClean/main/images/sel-trans-longtext.png) | ![](https://raw.githubusercontent.com/bigoceans/NetClean/main/images/panel-mobile.png) |

---

## ✨ 功能一览

| 模块 | 能力 | 默认 |
|---|---|---|
| **搜索美化** | 百度 / Google / Bing / Yandex / 360 搜索结果卡片式布局 | ✅ 开 |
| **划词搜索** | 选中文字弹工具条，9 个搜索/翻译引擎 + 打开网站 / 复制 | ✅ 开 |
| **站点广告过滤** | 搜索结果页广告位；知乎 / B站 / 微博 / CSDN / 微信公号 横幅、弹窗、视频前贴片 | ⚪ 关 |
| **被动去广告** | 通用算法扫描悬浮 / 弹窗广告 | ✅ 仅已知站点 |
| **禁用第三方 iframe** | 屏蔽跨域嵌入框架 | ⚪ 关 |
| **关键词 / 网址过滤** | 命中黑名单的搜索结果整条移除 | ✅ 开（名单默认空） |
| **干净复制** | 去除链接中的 `utm_*` / `spm` / `from` 等追踪参数 | ⚪ 关 |
| **护眼模式** | 全屏 multiply 暖色蒙版 + 7 种色板 + 三档强度 + 日出日落自动开关 | ⚪ 关 |
| **20-20-20 休息提醒** | 每 20 分钟提醒远眺（随护眼） | ⚪ 随护眼 |
| **暗黑模式** | 搜索引擎精修配色，其余站点整页适配，可跟随系统 | ⚪ 关 |
| **视频倍速** | 全站 `<video>` 倍速滑块（0.1x~16x）+ 可拖动悬浮球 | ⚪ 1x |
| **视频画中画 / 循环 / 截图** | 画中画、循环播放、一键截图、音量记忆 | ⚪ 关 |
| **B站弹幕过滤** | 拦掉不想看的弹幕 | ⚪ 关 |
| **知乎低质量回答过滤** | 藏掉特别短、没人赞的回答 | ⚪ 关 |
| **微博时间线清理** | 去掉推广和重复内容 | ⚪ 关 |
| **B站画质解锁** | 未登录解锁 1080P | ⚪ 关 |
| **YouTube 旋转 / 翻转 / 填充** | 90°/180°/270° 旋转、水平/垂直翻转、自定义宽高比 | ⚪ 关 |
| **linux.do 社区增强** | 楼层号 / 标题新标签 / 快捷分享 | ⚪ 关 |
| **吾爱破解自动签到** | 访问 52pojie.cn 自动签到 | ⚪ 关 |
| **验证码识别** | 自填接口，默认留空、不发请求 | ⚪ 留空 |
| **WebDAV 加密同步** | 配置加密后同步到自己的 WebDAV | ⚪ 关 |
| **导入 / 导出配置** | 一键导出 / 恢复 JSON 配置 | ✅ 内置 |

---

## 🌐 站点支持列表

脚本用油猴 `@match` 匹配下列站点；未列出的站点启动后立即早退，几乎无开销。

- **搜索引擎**：`*.baidu.com`、`*.google.com`、`*.bing.com`、`*.so.com`（360）、`*.yandex.com`
- **内容社区**：`*.zhihu.com`、`*.douban.com`、`*.weibo.com`、`*.bilibili.com`、`*.csdn.net`、`mp.weixin.qq.com`、`www.52pojie.cn`、`linux.do`
- **视频**：`*.youtube.com`、`*.youku.com`、`v.qq.com`、`*.bilibili.com`
- **社交**：`twitter.com`、`x.com`
- **兜底**：`*://*/*`（配合早退机制；Yandex 支持与「仅名单内生效」依赖它）

新增站点：在脚本里加一条 `@match` 与对应处理器即可。

---

## 📦 安装方法

1. 安装 [Tampermonkey](https://www.tampermonkey.net/)（或 Violentmonkey / Greasemonkey）。
2. 打开[脚本安装地址](https://update.greasyfork.org/scripts/594888/%E5%85%A8%E7%BD%91%E5%87%80%E5%8C%96%E5%A4%A7%E5%B8%88%20NetClean%20%E2%80%94%20%E5%B9%BD%E5%91%8A%E8%BF%87%E6%BB%A4%20%2B%20%E5%88%92%E8%AF%8D%E6%90%9C%E7%B4%A2%20%2B%20%E6%90%9C%E7%B4%A2%E7%BE%8E%E5%8C%96.user.js) 或从 [GreasyFork 页面](https://greasyfork.org/zh-CN/scripts/594888) 点「安装」。
3. 浏览器要求：Chrome / Edge 88+、Firefox 86+、Safari 14+；油猴 Tampermonkey 4.19+。

认准 GreasyFork：油猴只会从 GreasyFork 检查更新，所以请从上面这个地址安装。从 GitHub 直接下的文件，下次检查更新时会被 GreasyFork 上的版本覆盖回去——想尝鲜测试版也请等 GreasyFork 同步之后再装。

---

## 🚀 快速上手

搜索卡片美化 + 划词搜索默认开启：

1. 打开 [baidu.com](https://www.baidu.com) 搜索任意词 → 结果卡片化。
2. 任意网页选中文字 → 弹出搜索 / 翻译工具条。
3. 到 zhihu.com / bilibili.com → 设置里开启广告过滤 / B站画质解锁后生效。

**打开设置**：油猴菜单 →「全网净化大师」→ 设置；或页面角落 ⚙ 入口；或 `Ctrl + Shift + A`（默认关，需在设置里开启）。

---

## 🎛️ 设置面板

shadow-DOM 容器（`#zk-set-cleaner-settings`），不污染页面 DOM。左栏 9 个分类，可拖拽重排（「关于」固定末尾）。

| 分类 | 主要内容 |
|---|---|
| 🛡 净化增强 | 通用防护 / 搜索引擎广告过滤与美化 / 视频平台广告过滤与增强 / 社区内容 |
| 🔑 验证码识别 | 基础开关 / 引擎与凭证（默认留空） |
| ✏️ 划词搜索 | 总开关 / 翻译引擎 / 打开链接行为 |
| 📥 视频下载 | 下载站点模板管理 |
| ⚡ 性能与高级 | 性能模式 / 统计与显示 |
| 📋 名单管理 | 5 份名单（站点级 / 验证码级 / 内容级） |
| ⌨️ 快捷键 | 全局快捷键 / YouTube 旋转翻转 |
| ⚙️ 配置同步 | WebDAV / 导入导出 / 配置历史 |
| ℹ️ 关于 | 数据看板 / 版本 / 隐私 / 反馈 |

**名单批量导入**：逐条添加、多行粘贴（`Ctrl+V` 或读剪贴板）、选文件或拖入 `.txt` / `.csv` / `.tsv`（≤2MB）。一行一条，支持逗号 / 分号 / Tab 分隔，`#` 开头忽略；域名自动归一化（`https://www.icbc.com.cn/path?x=1` → `icbc.com.cn`）；CSV 多列时跳表头取第一列；含 `://` 的行不按逗号拆。单份上限 999 条，5 秒内可撤销。

---

## 🌗 护眼模式

暖色蒙版让白底变柔，**不改变屏幕蓝光发射量**。要真正降蓝光请用系统级护眼（Windows Night Light / macOS Night Shift / f.lux）。

- 全屏 `multiply` 暖色蒙版，7 种夜览配色，三档强度（.16 / .26 / .38）。multiply 是颜色相乘，不反色、不影响视频。
- 日出日落自动开关：填上经纬度，太阳下山自动开、天亮自动关；开关时颜色慢慢过渡，不会一下闪变。
- 20-20-20 提醒：每 20 分钟提示「远眺 20 英尺外 20 秒」，可单独关闭。

| 方案 | 降蓝光 | 视觉柔和 | 视频反色 |
|---|---|---|---|
| 本脚本 | ❌ | ✅ | ❌ |
| OS Night Light / f.lux | ✅ | 部分 | ❌ |
| 两者一起用 | ✅ | ✅ | ❌（推荐） |

---

## 🎬 视频功能

- **倍速**：全站 `<video>` 滑块 0.1x~16x（1x 居中）+ 右侧「1x」复位；可拖动悬浮球（倍速 / 静音 / 复位），位置记忆。检测穿透 shadow DOM。
- **画中画 / 循环 / 截图**：视频上多一排小按钮，点一下就能画中画、循环播放或截一张图；音量这回记住了，换个页面不用重新调。
- **B站画质**：未登录解锁 1080P（依赖播放器接口，改版可能失效）。
- **B站弹幕**：能拦掉不想看的弹幕（页面里的弹幕，播放器画布里的拦不到）。
- **YouTube 旋转 / 翻转 / 填充**：`Ctrl + Shift + Y` 触发，CSS transform 实现。

---

## 🔍 划词搜索

- 选中文字弹工具条，9 个引擎：百度 / Google / 必应 / 哔哩哔哩 / YouTube / 微博 / Wikipedia / 百度翻译 / 小红书；另有「打开网站」「复制」。
- 翻译引擎：iciba（默认，免费）、Google、DeepL（付费 Key）、百度（AppID + 密钥）、自定义 API（`{q}` / `{tl}` / `{key}` 占位符）。
- 引擎可逐个启用 / 停用 / 调顺序（设置 → 划词搜索）。
- 仅在选中文字后发请求，不预先收集浏览历史；请求直达对应引擎，不经本脚本中转。

---

## 🎨 搜索结果美化

卡片式布局默认开启；下列为独立开关，默认关（设置 → ② 组）：

- **百度**：隐藏热搜栏、显示站点 favicon、跳过 `baidu.com/link?` 跳转。
- **Google**：极简卡片、隐藏部分推广位、显示 favicon。
- **Bing**：极简卡片、隐藏 Copilot 侧边栏、显示 favicon。
- **360**：极简卡片、隐藏部分推广位。

---

## 🚫 关键词 / 网址过滤

- **关键词黑名单**：结果含有任一关键词 → 整条移除（建议 ≥2 字、有区分度）。
- **网址黑名单**：结果 URL 含有任一片段 → 整条移除（支持完整域名 / 路径片段 / 关键词）。

在设置 → ② 组维护，实时生效。

---

## 📋 干净复制（去追踪参数）

复制文字时自动清掉链接里的 `utm_*`（Google Analytics）、`spm`（淘宝）、`from` / `source`、`ref` / `tracking` 等参数。避免分享链接时带上来源信息，链接也更短。

---

## ☁️ WebDAV 同步

把配置同步到你自己的 WebDAV（坚果云 / Nextcloud / Seafile / 任意标准服务）：

1. 设置 → 配置同步 → 填服务器地址（如 `https://dav.jianguoyun.com/dav/`）、用户名、密码。
2. 测试连接 → 上传 / 下载。

配置在本地用 AES-GCM 加密（PBKDF2 从你的 WebDAV 密码派生密钥，浏览器原生 WebCrypto）后上传；换了密码、以前同步上去的备份就打不开了——换密码前先把配置下载备份一份。

---

<a id="third-party"></a>

## 🔗 第三方服务（可选，需自行获取）

**本脚本不内置、不推荐、不担保任何第三方站点。** 下列服务均为独立第三方，与作者无隶属或合作关系；用不用由你决定，可用性与隐私由对方负责。面板对应位置有「查看可用清单 →」跳回本节。

### 1) 视频下载解析站

点「下载」时脚本把当前视频地址拼进**你自己填的**模板并打开新标签页。模板必须保留 `{url}`：

| 站点 | 模板示例 | 备注 |
|---|---|---|
| Cobalt | `https://cobalt.tools/?u={url}` | 开源无广告，支持 Docker 自建 |
| YT5s | `https://yt5s.biz/?url={url}` | 页面较杂 |
| SaveFrom | `https://savefrom.net/?url={url}` | 老牌站点 |
| Getfvid | `https://getfvid.com/?url={url}` | 主打 Facebook / Twitter |

自建最干净：Cobalt 装好后把模板改成 `https://你的域名/?u={url}`。脚本不内置解析站，升级后列表为空需自己加一次。

### 2) 验证码识别接口

三个字段都留空则对应能力跳过、不上传任何内容。

| 字段 | 需要什么 |
|---|---|
| 极速接口地址 | 收图片返回文字的 OCR 地址（自建最稳） |
| 精准接口地址 + 识别码 | 支持滑块 / 图形码的服务 |
| 算术接口地址 + Token | 支持算术图（`3+5=?`）的服务 |

可对接（自行评估，非推荐）：云码 `jfbym.com`（商业按次计费，算术端点 `https://www.jfbym.com/api/YmServer/customApi`，请求体 `{ "image": "<base64>", "type": "50100", "token": "<Token>" }`）；like996（公益，普通码与滑块）；自建（任何 `POST JSON` 返回 `{"msg":"识别成功","data":{"data":"结果"}}` 的服务）。

首次调用油猴会问「是否允许访问你填的域名」，选允许即可。开启后验证码图片会上传到该服务，请只在信任的站点与服务上使用。

### 3) WebDAV 云同步

坚果云 `https://dav.jianguoyun.com/dav/`（用应用密码）、Nextcloud、群晖、自建均可；地址与密码只存本机。

---

## 🔐 验证码识别

默认完全关闭，需自己填接口地址才启用：

1. 到上面第 2 节挑一个接口（或自建），拿到地址 + Token / 识别码。
2. 设置 → 验证码识别 → 填入（首次调用弹一次授权，选允许）。
3. 启用对应站点（默认对 52pojie.cn 生效）。

图片仅在主动触发验证码时上传，可随时关闭。

---

## ⌨️ 快捷键

| 快捷键 | 功能 | 默认 |
|---|---|---|
| `Ctrl + Shift + A` | 打开 / 关闭设置面板 | ⚪ 关 |
| `Ctrl + Shift + P` | 暂停 / 恢复脚本（当前站） | ⚪ 关 |
| `Ctrl + Shift + Y` | YouTube 旋转 90° | ⚪ 关 |
| `Esc` | 关闭当前弹窗 | ✅ |

---

## 📤 配置导入 / 导出

- 导出：设置 → 导入 / 导出 → 导出配置 → 下载 `NetClean-config-YYYY-MM-DD.json`。
- 导入：设置 → 导入 / 导出 → 导入配置 → 选择 JSON → 自动合并。
- 包含：所有开关、关键词 / 网址名单、划词引擎与翻译密钥、WebDAV 配置、站点级生效范围。
- 不含：WebDAV 密码（需重新输入）。

---

<a id="config-contract"></a>

## 🧩 配置契约

对数据的承诺：改布局、加功能、重构面板都不该让你丢配置。

1. **按 key 存储，与面板布局无关**——分组怎么排都不影响数据。
2. **只增不改**——既有 key 永不重命名、永不删除。
3. **未知字段保留**——新版导进旧版，旧版不认识也原样存着。
4. **结构变更才升 schema + 写迁移**——只加字段靠默认值补齐；改层级 / 类型 / 语义才升版本并补迁移。
5. **导入与云同步同一入口**——文件导入、云端恢复、历史回滚共用一套解析。

导出文件格式：

```json
{
  "_nc": { "app": "NetClean", "schema": 1, "version": "2.0.0", "exportedAt": 1761799999999 },
  "baidu": { "uiTheme": "dark", "adBlock": true },
  "siteScopeList": ["gov.cn"],
  "pingbikw": ["广告词"]
}
```

`_nc` 是信封，不参与配置合并。没有它的老文件自动视为 `schema: 1`。

| 场景 | 结果 |
|---|---|
| 旧配置 → 新版 | 缺的字段补默认值，已有的原样保留，必要时走迁移 |
| 新配置 → 旧版 | 能导入，不认识的字段保留不删 |
| 再导回新版 | 之前「读不到」的字段重新生效 |
| 改面板布局 / 分组 | 完全无影响 |
| 导入非配置文件 | 明确报错并中止，不清空现有配置 |

---

## 🛡️ 站点级生效范围（一个模式 + 一份名单）

在设置 → 📋 名单管理 → ① 站点级维护，支持 txt / csv 批量导入。

| 模式 | 含义 | 名单作用 |
|---|---|---|
| **全部站点**（默认） | 所有站点运行 | 忽略名单 |
| **仅名单内生效** | 只有名单内 + 内置已知站点运行，其余秒退 | 允许运行名单 |
| **名单内不生效** | 命中名单的站点整站暂停 | 禁止运行名单 |

- 匹配规则：当前域名包含该条目（填 `baidu.com` 覆盖全部子域）。
- 改模式或名单后需刷新页面。
- 命中的站点右下角出现「⏸ 本站已暂停」徽标，点开可一键解封。
- 只停当前站：模式切为「名单内不生效」，名单里填当前域名，刷新后生效。

---

## 🔒 隐私声明

配置只存本地油猴沙箱（`GM_setValue`），不上传作者服务器、不上报统计、不与第三方分享浏览数据。源码开源无混淆，可用 DevTools 完整审查。

| 情况 | 目的地 | 触发条件 |
|---|---|---|
| 划词搜索 / 翻译 | 你配置的引擎 | 选中文字后点击 |
| 搜索 favicon | favicon.yandex.net | 浏览搜索结果页 |
| 百度链接直达 | 真实目标 URL | 点击搜索结果 |
| WebDAV 同步 | 你自己的 WebDAV | 你主动点击 |
| 验证码识别 | 你填的接口 | 触发验证码时（默认关） |
| 吾爱破解签到 | 52pojie.cn | 启用后访问论坛 |

WebDAV 密码仅用于本地加密与远程 Basic Auth；翻译密钥只发对应服务商；验证码 Token 只发你填的接口。

---

## ❓ 常见问题

**Q：安装后页面没变化？**
检查油猴是否启用、是否允许私密窗口、设置 → ① 组「通用防护」是否开启、刷新页面。

**Q：某站点拦截失效？**
多为站点改版。到 [GitHub Issues](https://github.com/bigoceans/NetClean/issues) 反馈，附站点 URL、失效元素截图、控制台报错。

**Q：护眼模式没有滤蓝光效果？**
multiply 蒙版不改变蓝光发射量，需配合 OS 级护眼模式。

**Q：视频看起来反色了？**
护眼蒙版 + 视频滤镜的极端组合。临时关闭护眼，或把强度调「柔和」、颜色改「淡橄榄绿」。

**Q：配置丢了？**
从 WebDAV 云端下载（若开过同步）；或用浏览器数据同步；否则只能重配。

**Q：能和 uBlock Origin / AdGuard 同时用？**
可以，且推荐。本脚本专注搜索净化 / 划词 / 视频增强，与通用拦截器互补。

**Q：手机能用？**
iOS Safari 用 [Userscripts](https://apps.apple.com/app/userscripts/id1463298887)；Android 用 [Kiwi Browser](https://kiwibrowser.com/) + Tampermonkey。桌面体验最佳。

**Q：怎么卸载？**
油猴菜单 → 仪表盘 →「全网净化大师」→ 垃圾桶图标，数据自动清除。

---

## 📝 更新日志

完整版本史（含实现细节）见 [CHANGELOG.md](CHANGELOG.md)。

### v3.0.2（当前版本 · 2026-12-14）

- 修了几处可能误删正常内容的站点规则：百度视频、掘金、知乎、360 旅游的广告判定收窄了，不会再把正常文章/按钮/容器一起藏掉或删掉；google.com.hk 的搜索处理补齐。
- 护眼休息提醒修好了：开着时间表时提醒不再被每分钟清零，也可以单独开启提醒、不必同时开护眼蒙版。
- 干净复制不再吞中文：链接后面跟的中文标点和汉字不会被卷进 URL，裸域名也不会被擅自改写。
- 一批小修：360 首页控制面板入口点不开、老配置透明度迁移、云同步自定义文件名找不到、诊断报告经纬度脱敏、体检页云同步状态显示、导出文件名等。

### v3.0.1（2026-12-14）

- 修了一批藏得深的毛病：精准验证码之前点了就崩、CSS 广告拦截计数一直没数上、YouTube 切视频后旋转按钮失灵、域名判断会把 dropbox 这类站误认成 x.com、划词长文本的原文框样式被一段坏注释吃掉，现在都修好了。
- 云同步更稳了：主配置同步改为覆盖更新，不再每次同步刷一个新文件（Gist / Dropbox / Google Drive 都一样）；没开加密时，访问令牌和翻译密钥不会再明文传上云，下载也不会把本地密钥冲掉。
- 几个性能小修：找视频、暗黑扫描、站点图标缓存都调轻了，大页面上更顺；浏览器后退回来（BFCache）定时器也不会再集体失效。
- 文档对齐：默认值表按真实代码改准，补上 linux.do 社区增强，加密算法写明是 AES-GCM。
- 脚本又瘦了一圈：约 952KB 降到约 901KB（简繁字库按实际用字裁剪、面板文案去重、图标压缩），功能和外观都没变。

更早版本见 [CHANGELOG.md](CHANGELOG.md)。

---

## 🗓️ Roadmap

- **近期**：选择器自愈覆盖更多站点；暗黑模式再补几个精细站点。
- **中远期**：划词搜索接 AI 摘要（可选）；视频截图接本地文字识别（可选）。
- **远期**：云端黑名单订阅（可选）。
- **永不计划**：追踪 / 收集浏览数据、广告变现、强制服务端依赖。

有需求请在 [GitHub Issues](https://github.com/bigoceans/NetClean/issues) 提。

---

## 🙏 致谢

- 油猴平台：[Tampermonkey](https://www.tampermonkey.net/) / [Violentmonkey](https://violentmonkey.github.io/)
- 配色参考：[Ant Design](https://ant.design/)
- 护眼灵感：[f.lux](https://justgetflux.com/) / Windows Night Light / macOS Night Shift
- 翻译：[百度翻译开放平台](https://api.fanyi.baidu.com/) / [DeepL](https://www.deepl.com/)
- 站点图标：[Yandex favicon 接口](https://favicon.yandex.net/)
- 所有提交 issue、PR 的贡献者

---

## 👤 作者

**bigoceans** · [GitHub](https://github.com/bigoceans) · [仓库](https://github.com/bigoceans/NetClean) · [反馈](https://github.com/bigoceans/NetClean/issues)

---

## 📄 许可

[MIT License](./LICENSE) © 2026 bigoceans

---

[![Star History Chart](https://api.star-history.com/svg?repos=bigoceans/NetClean&type=Date)](https://star-history.com/#bigoceans/NetClean)

---

**最后更新**：2026-12-14
**当前版本**：v3.0.2
**作者**：bigoceans
