# 更新日志 · CHANGELOG

## v3.4.2（2026-12-23）

- 清理旧帮助残留，修正帮助与说明文档，更新截图


## v3.4.1（2026-12-23）

- 更新检查防缓存，避免提示旧版为最新


## v3.4.0（2026-12-23）

- 修复划词搜索图标本地化失败（补跨域声明、父域回退）


## v3.3.9（2026-12-22）

- 继续修正面板与帮助说明与实际一致


## v3.3.8（2026-12-22）

- YouTube/优酷/腾讯广告过滤拆为各平台独立开关与说明，旧开关自动迁移


## v3.3.7（2026-12-22）

- 面板与帮助说明修正：贴片为出现跳过按钮时自动点击，无跳过入口无法屏蔽


## v3.3.6（2026-12-22）

- 修正功能说明与实际一致：视频前贴片无法屏蔽、画质为尝试请求、联网功能需自行开启
- 补繁体映射与帮助文档


## v3.3.5（2026-12-21）

- 全面修复云同步、导入导出、B站画质、视频增强、暗黑模式、验证码、划词翻译等问题
- 上报悬浮条、搜索双列等回归修复


## v3.3.4（2026-12-21）

- 上报隐私勾选各渠道统一生效；严格站点面板受限时降级提示


## v3.3.3（2026-12-21）

- 修复上报悬浮条跨站弹出、标注恢复全图叠加、更新误报、搜索双列回归、知乎滚动锁等问题


## v3.3.2（2026-12-21）

- 问题上报：复制截图悬浮条跟随到渠道页，逐张引导粘贴
- 上报报告精简，截图占位在最后
- 问题上报报告带完整页面地址（含搜索参数，敏感参数自动打码），各渠道一致


## v3.3.1（2026-12-20）

- 修复知乎搜索页无结果：登录弹窗改为只隐藏不反复点击关闭
- 文件 852,983 字节


## v3.3.0（2026-12-20）

- 问题上报悬浮球跨刷新恢复：填好现象去复现时刷新或跳转页面，悬浮球会自动回来，现象文字不丢；上报完成或取消后自动清除。
- 文件 840,746 字节



## v3.2.7（2026-12-20）

- 问题上报悬浮球：填现象后收拢成球，去复现后点球截图，可画圈标注再发送
- 文件 832,612 字节


## v3.2.6（2026-12-20）

- 问题反馈改成三步引导：说现象、截图、选渠道，报告自动备好
- 文件 811,289 字节


## v3.2.5（2026-12-20）

- 修复知乎登录框关闭后残留缩小空壳的问题


## v3.2.4 (2026-12-18)

- 修复 B站未登录评论加载更多、展开子回复无反应（与面板同一类浏览器兼容问题）
- 文件 804,528 字节


## v3.2.3 (2026-12-18)

- 修复 YouTube 等站点控制面板打不开
- 文件 804,378 字节


## v3.2.2 (2026-12-18)

- 修复 YouTube 等站点控制面板打不开（TrustedHTML 兼容）
- 文件 804,211 字节


## v3.2.0 (2026-12-18)

- 修复 YouTube 等站点控制面板打不开
- 文件 804,073 字节


## v3.1.9 (2026-12-18)

- 修复 Shorts 旋转/镜像按钮无反应、面板 Esc 异常
- 配置与云同步多项稳定性修复
- 文件 803,811 字节


## v3.1.8 (2026-12-18)

- 打开面板时自动检查更新（每天最多一次，可关闭）
- 文件 801,879 字节


## v3.1.7 (2026-12-18)

- 修复面板合并行与推荐栏同步问题
- 帮助说明统一到在线文档，脚本体积 862KB → 801KB
- 文件 801,171 字节


> NetClean 完整版本史，面向维护者与源码读者，含根因与实现细节。
> 只看「这版改了什么」请读 [README.md](README.md) 的更新日志摘要。

版本号单调递增，每版同步 README 徽章、本文件与 GreasyFork 发布说明。

注：1.0.0、1.0.1、1.0.2、1.0.3、1.0.8、1.2.0、1.2.2、1.3.0、1.3.3 这几版只有文档记录，没有单独的 tag / release；1.0.4 有 tag 但之前一直没有 release，本轮已补。

---

### v3.1.6（2026-12-18）

- 删帮助按钮、反馈页三步、护眼时间表合并。文件 860,922 字节。

### v3.1.5（2026-12-18）

- HELP impl/maintain 移至 HELP.md；N1-N3 修复。文件 907,196 字节。

### v3.1.4（2026-12-18）

- 回归修复批。文件 947,039 字节。

### v3.1.3（2026-12-18）

- 架构两条：网络拦截注入页面世界、仅本站覆盖代理层统一接线。文件 946,681 字节。

### v3.1.2（2026-12-18）

- 全文敌意通读 34 条修复 32 条（样式泄漏、云同步信封、死开关、误处理、条款误记等）；架构两条另排。文件 945,075 字节。

### v3.1.1（2026-12-18）

- 本站推荐权重排序（NC_REC_WEIGHT）：去广告100/内容90/链接80/暗黑护眼70/视频60/美化40/热搜菜单30，同权重保序。文件 943,253 字节。

### v3.1.0（2026-12-18）

搜索结果排版选项（列数/对齐）、五引擎统一卡片美化开关、翻页与自动翻页美化守望、本站推荐下拉与独立滚动。文件 942,619 字节。

---

### v3.0.6（2026-12-18）

修复干净复制失效、逐站覆盖未接线、图标消毒 CDATA 绕过、首次同步覆盖、旧备份迁移、微博虚拟列表、翻译缓存/外发、B站评论竞态、验证码去重等问题。文件 934,235 字节。

---

### v3.0.5（2026-12-18）

修复云同步覆盖/目标篡改/重传、网址屏蔽失效、百度链接无条件请求、图标消毒绕过、划词设置空值崩溃、下拉闭包分裂等严重问题。文件 931,798 字节。

---

### v3.0.4（2026-12-14）

控制面板按钮/标签/类目文字不可选中（输入框保持可选中）。文件 930,255 字节。

---

### v3.0.3（2026-12-14）

修复上一版遗漏与一批小问题：搜索处理、下拉浮层、干净复制、验证码缓存、B站评论与视频处理等。文件 929,865 字节。

**🔧 变更**
- 3.0.2 回归：调度表补 google.com.hk；下拉浮层内部滚动放行+全局监听去重；toast 报错不被撤销保护吞；干净复制假名/韩文/半角标点；gist.list 全文件键；buildSelSearchUI null 外观回退。
- 验证码：识别缓存哈希键（含引擎/题型）+50 上限；recMath token 不再 %2B；拾取态 Esc 取消+右键 stopPropagation；genSelector CSS.escape。
- B站/视频：204/304 空体 Response；直播画质取 qn 最大；rpid 转义；评论 scroll 查路径+请求序号；YT 切视频重置 rotate/flip（保留 cover/enabled）；悬浮球坐标钳制+面板翻边；截图优先播放中大视频。
- 面板/配置：翻译缓存键含目标语言；发音停上一条；时间/经纬度/阈值输入校验+数字键盘；3 位色值；siteBlocked 200 上限；看板标注近 90 天；cloudSyncDown modifiedAt 不抬高；引导文案对齐默认；时区数 17。
- 站点：Google ?url= 解包；Bing 精确广告标签；微信关键词只删 p；豆瓣只看标题；小红书/掘金/Bing 计入统计。

---

### v3.0.2（2026-12-14）

修复一批问题：站点规则误删、护眼提醒、干净复制、转义与协议校验、云同步文件名匹配等。文件 924,849 字节。

**🔧 变更**
- **P0 站点误删**：百度视频删 `[id*="pc"]` 删父级改精确隐藏；掘金 `[class*="ad"]` 收窄词边界；百度 adone/adtwo 改前缀；知乎蓝按钮规则删；360 旅游需广告文案才删；知乎折叠改精确节点文本；google.com.hk 处理器/SERP/美化补齐。
- **P0 护眼/复制/绑定/迁移**：applyEyeCare 不再无条件停休息提醒，提醒可单独开；干净复制截断中文标点、仅删参数时改写；360 home-nav 绑定标记；迁移 IIFE 兜底 0→1 且 raw 未存外观对象不翻转默认值。
- **P1**：flushFaviconCache 挂 pagehide；云 list 含 mainName；color/engine data-id 转义；引擎 URL 协议白名单；诊断经纬度脱敏；视频下载 GENERIC 收窄+临时键 5 分钟过期；通用悬浮规则/简书清理受 kgpingbis 控制；体检云同步读根层。
- **P2**：发音图标错位/空标签、opacity 回退 0、导出文件名、shadow 脏标记降频、stats hidden 跳过、下拉滚动收起、历史快照全表去重、Escape blur 守卫、名单文案改域名后缀、toast 撤销不被顶掉、tp 回退繁化、NC_DOC 大小写、window.open noopener。
- 新守卫 verify_audit100_fixes.js（29 项，含干净复制行为实测）。

---

### v3.0.1（2026-12-14）

修复一批问题：硬 Bug、安全、架构、性能与文档对齐，并瘦身。文件 922,758 字节。

**🔧 变更**
- **硬 Bug**：`countBlockedAds` Set 当 Array（计数从未工作）→ `Array.from`；精准验证码未定义常量 `LIKE996_API_VERSION` → `OCR_API_VERSION`；`passiveAdBlock` jQuery `:visible` 选择器抛错；划词 CSS 注释 `--tr-*/` 提前结束吃掉 `.sh-tr-src`；`gmFetch` 代理 `{url}` 不替换；YouTube 按钮点击现查当前 `<video>`（SPA 切视频不再失效）；域名全线改后缀边界匹配（inHost/KNOWN_DOMAINS/siteScope/handlerRegistry/验证码白名单/急救面板），dropbox/netflix 不再误认 x.com；KNOWN_DOMAINS 补 yandex/小红书/掘金/SegmentFault/linux.do/微博移动版。
- **安全**：云同步明文渠道（非 WebDAV 加密）上传前清空全部密钥字段（gistToken/oauthToken/翻译 key/验证码 token 等 9 类），下载合并保留本地非空密钥；面板文本框/下拉 `escAttr`/`escHtml`；SVG 净化 href 三式引号 + 实体解码后判协议，图标集去重（删 11 模块副本，复用 SS_*）；B站签名桥 postMessage 校验 `ev.source === window` + targetOrigin 改 `location.origin`；console.error/warn 覆写仅调试模式。
- **架构**：主配置同步覆盖更新（Gist PATCH / Dropbox mode=overwrite / Drive PATCH media，备份仍新建）；通用广告 CSS 与网络拦截绑定 `kgpingbis !== 'off'`；CSDN 复制解除仅任一 CSDN 功能开启时介入；BFCache pageshow(persisted) 按规格重启周期定时器。
- **性能**：`ncAllVideos` shadow 全扫描节流（有结果 5s/空结果 300ms 缓存）；`ncForceDarkScan` 读写分离防 layout thrashing；favicon GM 整表内存缓存 + 1s 防抖落盘；`s2t` 建 Map；微博去重集合 2000 上限、B站评论 scroll 只绑一次、划词 pointerup/mouseup 去重。
- **瘦身**：S2T 字库 2741→488 对（按 src 实际用字裁剪，全表存 verify/s2t_full_table.json 供覆盖守卫）；i18n 扁平化（436 条去 zh-CN 壳）+ sec.* 重复 125 条 + item.t/d 与 groups 重复 168 条删除；icon64 512→128px 压图（12.4KB→2.3KB）。974,864→922,758 字节。新增 verify_slimming.js（8 项）+ verify/size_audit.js 体积审计。@resource 方案否决（国内安装时拉取风险）。
- **文档**：默认值表对齐代码（被动去广告默认仅已知站点、关键词过滤默认开名单空）；linux.do 功能表 + 站点列表补行；加密写明 AES-GCM+PBKDF2；favicon 服务商写明 favicon.yandex.net；仓库链接大小写统一 NetClean；i18n/新手引导 XOR 旧文案清除；云盘类型切换后下拉重新增强。
- **未做（已评估）**：通用网络拦截在 content 世界对页面请求无效（架构问题单独定方案）；MD5 两套跨世界无法共享；默认值产品决策（站点过滤默认开/首次引导）待定。

### v3.0.0（2026-12-14）

移动端面板大改 + 构建瘦身：底部悬浮液态玻璃胶囊菜单、面板显示/滚动/尺寸三修、成品剥注释从 1.21MB 降到 951KB。

**🔧 变更**
- **底部悬浮液态玻璃胶囊菜单（移动端）**：≤640px 时侧栏改为底部悬浮胶囊条（`position:fixed` + 左右 10px + 安全区、68px 高、999 圆角、`--nc-bar` 令牌玻璃底 + `backdrop-filter:blur(24px) saturate(1.7)`），9 个类目图标在上文字在下、胶囊内横向滑动选择，选中项玻璃药丸高亮并自动滚完整。简繁/主题 dock 由 `relocateDock()` 按 `matchMedia('(max-width:640px)')` 搬到顶栏右侧（搜索框与关闭钮之间），宽屏搬回侧栏底部，旋转跨断点跟随。正文底部留胶囊高度、回顶按钮抬到胶囊上方。注意玻璃层在 PANEL_CSS 之后注入且多处 `!important`，移动覆盖需 `#zk-set-settings-box #zk-set-settings-sidebar` 特异度 + `!important` 才压得住。
- **移动面板显示/滚动/尺寸三修**：① 组标题被裁成一条线——Shadow DOM 继承站点极小 `line-height`，面板根与组标题改显式 `line-height:1.5/1.45`；② 面板内滑不动、滑动滚背后页面——移动宿主原为桌面居中 shrink-to-fit、盒子 100% 被内容撑开且主区/正文缺 `min-height:0`，改宿主显式 `100vw×100dvh` + 主区/正文 `flex:1 1 auto;min-height:0` + 正文 `overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y`；③ 短类目面板缩水——同 ② 根因，修复后各断点尺寸统一（≤640 全视口、641–1024 桌面盒 980×720 上限 96vw/94vh、推荐栏 ≤900 挪页顶）。另修顶栏搜索框 `min-width:0` 防超宽横向偏移。
- **构建时剥注释**：`build.js` 用 acorn 解析拼接结果，精确切除全部 JS 注释（保留 `==UserScript==` 元数据块）+ 模板字面量 quasi 段内的 CSS `/* */` / HTML `<!-- -->` 注释，再折叠空行、去行尾空白（模板字面量内部不动）。源码注释全保留，成品无注释。体积 1,213,560 → **973,811 字节**（−19.8%）。守卫从此按代码标记定位（函数名/字符串常量），注释断言改查 `src/` 模块原文；已适配 8 个守卫（a6 冻结标记、config 契约、mobile_round2 S6、panel_recommended S5 切片、bili/zhihu 抽取标记、export parseEnd、list_import S10 与 VERSION 正则）。
- **验证**：`verify_mobile_round1.js` 80/80（含新增 S7 胶囊条 6 项，变异测试按预期失败）；Chromium 440×956 浅/深双主题截图核对胶囊条与 dock 位置；全量回归见发版记录。面板截图 panel-light/dark 刷新（Chromium 渲染，含本站推荐栏），新增 panel-mobile 胶囊菜单截图。

### v2.3.0（2026-12-14）

移动端优化第二轮（P0-2 / P0-4 / P0-5）：移动搜索美化、移动暗黑精修、优酷/腾讯视频移动端补齐。

**🔧 变更**
- **搜索结果美化移动端（P0-2）**：`NC_SERP_ENGINES` 每引擎加 mobile 规格；`ncTagResultUnits` / `injectSearchBeautifyCSS` 不再遇 `IS_MOBILE` 早退；移动卡片样式 `ncMobileCardCss` 收紧 padding/margin/圆角并禁 hover 上浮。移动选择器来源：百度 `#results` / `.c-result`（`.c-result.result` 已在 processBaidu 移动分支用过）、Google `#rso` + h3 收敛、Bing `#b_results` / `li.b_algo`、360 `[class^="g-card res-list"]`（process360 移动分支用过）、Yandex 同桌面；除百度/Google/Bing/360 外均为已知结构、未真机核对。
- **暗黑移动端（P0-4）**：精修分支补移动规则（`#results` / `.c-result` 等；Google/Bing 移动端仍用 `#rso` / `#b_results`，桌面规则已覆盖）；`ncForceDarkScan` 移动端上限 1200（桌面 4000）、重扫间隔 800ms（桌面 400ms）；通用 invert 兜底保留，其 fixed 吸顶随页滚动的残留已在代码注释写明（CSS 层面无解）。
- **优酷/腾讯视频移动端（P0-5）**：播放页判定放宽（优酷 `/v_show/` | `m.youku.com/video` | `/m/play`；腾讯 `/x/cover` | `/x/page` | `/play.html`）；`@match` 补 `*.v.qq.com`，具体站点数 20 → 21；移动广告容器 `.yk-ad` / `.video-ad`（未真机核对）。
- **瘦身**：精修暗黑卡片选择器组抽成 `NC_DK_CARD_SEL` 常量（3 处 `:is()` 共用）。
- **验证**：新 guard `verify/verify_mobile_round2.js`；全量回归 89 文件 0 失败；体积 +5,160 字节（较 2.2.0）。

### v2.2.0（2026-12-14）

移动端优化第一轮（P0-1 / P0-6 / P0-7 / P0-8 / P0-3）：手机上终于有常驻面板入口，划词工具条与验证码齿轮触屏可用，微博手机版与选择器体检补齐移动覆盖。

**🔧 变更**
- **移动端常驻面板入口**：`#zk-float-entry`（`src/12-boot.js`），仅 `IS_MOBILE` 下挂载，44px，默认 bottom 200px，与验证码齿轮 120px / 视频小球 92px / 视频增强条 150px 错开。拖动复用 `ncMakeDraggable`（与齿轮同一实现），位置持久化到 `nc_float_entry_pos`；点按开面板；长按 600ms 出小菜单（仅「隐藏浮钮」一项），隐藏写 sessionStorage、刷新恢复。百度移动端 3 秒自动隐藏的浮动 ⚙️ 保留（新浮钮兜底）。
- **划词工具条移动端**：`#sh-bar` / `#sh-trans` 加 `max-width:min(420px,calc(100vw-16px))`；补 `touchstart` 关闭路径（部分页面 `preventDefault(touchstart)` 后兼容 `mousedown` 不触发）；触屏调选区手柄时 `selectionchange` 只移位、不删除，松手后 `pointerup` 用最终文本重建。长按系统选词菜单无法从油猴脚本层面禁掉（会遮挡弹条），缓解措施：弹条自身 `-webkit-touch-callout:none` + `user-select:none`、视口夹取、100/120ms 延迟弹出。
- **验证码齿轮触屏**：拖动改 pointer 事件（`ncMakeDraggable`）；隐藏只留菜单内「隐藏按钮」入口，取消长按/`contextmenu` 误触隐藏。
- **选择器体检注册表移动字段**：`mobile`（移动端替代选择器）、`desktopOnly`（桌面端独有，移动端跳过不计分）、`mobileVerified`（移动选择器真机核对日期，`''` = 未核对）；`m.weibo.cn` 走后缀别名匹配到 `weibo.com`；桌面端 33 条计分不受影响。
- **微博移动端 m.weibo.cn**：`@match` 补 `*://*.weibo.cn/*`；移动版时间线清理 + 关键词过滤（`.card` + `.weibo-text`），隐藏用 `display:none`（不 remove，避免 Vue 错位）；与桌面共用 `ncWeiboTimelinePass`；重复跑不误藏首条（`data-nc-wb-seen` 标记）。
- **顺手修的 3 个 bug**：① 浮钮长按菜单刚开就关（菜单挂载时序问题）；② `m.weibo.cn` 体检 0 条（后缀别名没走到 weibo.com 登记表）；③ 微博去重重复跑误藏首条（`data-nc-wb-seen` 标记缺失时二次清理把首条当重复藏掉）。
- **验证**：新 guard `verify/verify_mobile_round1.js`（P0-1 浮钮挂载/拖动/点开/长按菜单、P0-6 翻译卡宽度夹取与 touchstart 关闭、P0-7 齿轮 pointer 拖动、P0-8 移动计分、P0-3 微博移动过滤；变异测试按预期失败）；全量回归 88 文件 0 失败；体积 +12,463 字节（单轮 2% 红线 22,414 字节以内）。

### v2.1.0（2026-12-13）

控制面板加了「本站推荐」栏，并把各组里被隔开的同平台设置项聚成一坨；面板搜索支持英文名/俗称/缩写。

**🔧 变更**
- **本站推荐栏**：`buildRecRail()`（`src/10-panel.js`），只挂在「净化增强」组右侧（桌面 248px 粘性栏；≤640px 窄屏改到该页顶部）。打开面板时按当前 host + 页面类型从 `NC_REC_MAP` 取推荐 keys：B站视频页优先未登录评论/画质解锁/防自动暂停/绕登录/弹幕，首页优先首页刷新，直播页优先直播最高画质；知乎/微博/百度/Google/Bing/360/Yandex/YouTube/优酷/腾讯视频/Twitter/好看视频/CSDN/豆瓣/小红书/掘金/思否/微信公号/linux.do/吾爱破解各有专属表；无专属的站显示通用项（暗黑/护眼/干净复制/通用自动展开）+ 一句提示。每行显示功能名 + 一句话说明（复用 groups 里现成的 t/d）+ 当前开关状态；点整行跳到主行并高亮 3 秒（跨组先切分类），行内开关直切——拨动后走主行同一个 change 处理（保存 + 即时生效副作用），主行改动也反向同步回栏里。搜索过滤时推荐栏自动隐藏（不参与过滤计数），清空搜索时恢复。
- **组内按平台聚类**：`ncClusterItems()`（`src/10-panel.js`），每节渲染前按 item 的 `p` 标记重排：同一平台的项排在一起，键为平台首次出现位置，通用项用自身下标锚定、相对顺序不动；当前站点平台键为 -1，提到组最前面。只改顺序，不改功能与开关。排查结果：散的只有 ② 搜索引擎（百度/Google/360/Bing/Yandex 全被隔开）和 ③ 视频平台（B站被好看视频/Twitter/YouTube 夹散，YouTube 与 Twitter 也各自分散）；①④⑤ 及验证码/划词/性能/快捷键/名单原本就是聚好的，重排后顺序不变（① 组顺序仍被 `verify_eyecolor_fix.js` E1d/E1e 钉住）。
- **搜索别名**：item 加 `p`（平台）/`al`（别名覆盖）标记（101 项），`buildSwitch()` 把别名写进隐藏 `.zk-set-alias` span，搜索命中名称 + 描述 + 别名（不区分大小写子串匹配）。别名只写平台名/俗称/缩写、平台内共用一条：B站 bilibili/哔哩哔哩/b站、YouTube youtube/油管、Twitter twitter/推特/x、微博 weibo、知乎 zhihu、百度 baidu、Google google/谷歌、Bing bing/必应、优酷 youku、腾讯视频 tencent、好看视频 haokan 等；`kgyoued`（YouTube/优酷/腾讯三合一开关）用 `al` 单独覆盖，避免搜 youku 时误中纯 YouTube 项；护眼族（`baidueye*`，全局功能不是百度专属）用 `eyecare` 家族别名，不挂 baidu。搜不到时仍保留「没有匹配的设置项」提示。
- **瘦身（先瘦后加）**：删 Loop 3 死代码 `cloudSyncTest()`（`src/04-network-cloud.js:337`，275 字节；面板「测试连接」早已直接调 `p.test(cfg)`；`verify_upgrade_3c_cloud.js` 的切片终点改用下一节注释）；抽掉两处重复字面量——云盘请求 onerror 的「服务器无响应」提示 3 处并为 `NC_NO_RESP`、划词翻译头 5 处并为 `TR_HEAD`。瘦身共 -500 字节。
- **同版修复批（2.1.0 内，未升版）**：① 排版错乱——推荐栏抽走 264px 后，净化增强组里带固定 260px 控件的行（下拉 `.zk-sel`/输入框/滑块/取色器）文本只剩约 32px，标题/描述被压成一字一行；根因是 2.1.0 新增的推荐栏收窄了主列，而 260px 定宽 + 68px 空占位槽是写死的（3B 曾在 ≤640px 修过同款问题，只修了窄屏）。修法：栏页内控件改 `flex:1`、藏掉空占位槽（带 `#zk-set-settings-box` 提特异度，沿用 3B 修法），推荐栏 900px 以下改到页顶；全量覆盖 13 个非布尔行（① 组 8 个、③ 组 2 个、④ 组 3 个）。② 跳转高亮太短——`zkRecFlash` 1.2 秒 → 3 秒（`both` 填充），摘类名 setTimeout 1400ms → 3200ms；减弱动效下加静态描边兜底，高亮照样留 3 秒。③ 明暗切换丢一次——按钮是三态循环（白天→夜间→跟随系统→白天），浅色系统上点到 auto 那一下解析出来仍是浅色、看着像没反应；改成两态，每次点击按解析后的当前主题取反，`ui.themeTip` 文案同步改成“白天 ⇄ 夜间”；旧 auto 档只来自历史配置，仍跟随系统，不再经由按钮进入；语言按钮同胶囊验证无同类问题。
- **验证**：新 guard `verify/verify_panel_recommended.js`（47 项：静态 20 + 运行时 27，B站视频页/无专属站/百度页三环境实跑，含推荐顺序、点行高亮、开关双向同步、聚类顺序、别名命中、无匹配提示，新增 S7–S9/R14–R17 覆盖布局覆盖规则、高亮 3 秒与 1.6 秒后仍在、明暗/语言连续 6 次翻转），3 组变异测试全部按预期失败（删 bili 别名→S1/R8、聚类失效→R6/R6b/R7/R12/R13B、推荐栏置空→R1A/R11A/R13A），修复批另有 3 组变异测试按预期失败（布局覆盖改回定宽→S7A、高亮改回 1.2 秒/1400ms→S8A/S8B/R15B、三态循环→S9A/S9B/R16）；`verify_theme_follow.js` 的 S4/R3 由三态改为两态断言；全量回归 87 文件 0 失败；体积 +13,109 字节，同版修复批 +1,156 字节，合计 +14,265 字节（+1.273%，净增长红线 2% 以内）。

### v2.0.4（2026-12-13）

提升部分站点稳定性：B站未登录也能看评论、防自动暂停、首页刷新免登录，直播自动切最高画质，手机网页端去掉登录催促和下载横幅（灵感取自 GreasyFork DD1969 B站系列脚本与 542804「未登录自由看」的机制思路，只借鉴思路、未复制代码）。

**🔧 变更**
- **B站未登录评论（视频页）**：新增 `ncBiliInitComments()` / `ncBiliWbiSign()` / `ncBiliApi()`（`src/08-sites.js`）+ `biliComments` 开关（默认关）。未登录时 B站不渲染评论区；本模块用免登录 view 接口取 aid，再经页面世界 WBI 签名桥（`installBilibiliPageHooks()` 内，复用 2.0.3 的 MD5 + mixin key，不在内容世界复制签名代码）调 `x/v2/reply/wbi/main`，自绘只读评论区：最热/最新切换、无限加载、置顶去重、子回复预览 + 展开全部（`x/v2/reply/reply`）、图片、VIP 粉名；失败给明确原因（UP 主关评论 12061、B站限流 -352），任何一步出错只留一行提示、原生评论区不动；登录后不启动。**范围**：只覆盖视频页（番剧页 URL 里没有 BV，取 aid 要另调 pgc 接口，本轮不做）；动态/专栏/空间评论暂不支持。
- **B站防自动暂停**：`installBilibiliPageHooks()` 新增 `biliNoPause` 分支（默认关，未登录生效）：拦 `miniLogin` 登录脚本挂载，`getMediaInfo` 恒报 `absolutePlayTime: 0`，`pause` 只放行 800ms 内有真实操作（点击/触摸/按键）的调用；播完（ended）不经过拦截，不会跳回开头重播。
- **B站首页刷新免登录**：`installBilibiliPageHooks()` 新增 `biliHomeRefresh` 分支（默认关，未登录生效）：请求 `top/feed/rcmd` 前先删 `buvid3` cookie。
- **B站直播最高画质**：`installBilibiliPageHooks()` 新增 `biliLiveQuality` 分支（默认关，已登录生效）：每秒看 `livePlayer.getPlayerInfo()`，不是 `qualityCandidates[0]` 就调 `switchQuality` 切过去；针对参考脚本反馈区的翻车点加了三道保险——切完 10 秒内不再动（防反复横跳）、用户手动换过画质后 5 分钟内不再干预、一局内最多干预 3 次后收手；换房间后计数清零。
- **B站移动端优化**：新增 `biliMobile` 开关（默认关），`injectCSS()` B站移动端分支隐藏 `m-nav-openapp` / `fixed-openapp` / `openapp-dialog` 等登录催促与下载 App 横幅，强制显示倍速按钮。轻量清理：简介/选集/评论重建等重型改造（参考脚本 497732 的做法，依赖 m 站 Vue 结构）不在本轮。
- **页面世界 hook 集合化**：`installBilibiliQualityUnlock()` 改名 `installBilibiliPageHooks()`，按开关传入 flags，各分支在页面世界内自查登录态；画质分支逻辑未变。
- **验证**：新 guard `verify/verify_bili_series.js`（32 项：静态 16 + 运行时 16，含签名桥 postMessage 协议实跑、置顶去重、排序切换、12061/-352、子回复展开、登录态、失败放行），3 组变异测试全部按预期失败；全量回归 86 文件 0 失败；体积 +22,358 字节（+1.995%，净增长红线 2% 以内，余 56 字节）。

### v2.0.3（2026-12-13）

B站画质解锁重写：旧版等于一直没生效，重写后未登录也能选 1080P（来源：GreasyFork 评论，yfei 2026-12-13，附同类脚本 542804）。

**🔧 变更**
- **画质解锁重写**：新增 `installBilibiliQualityUnlock()`（`src/08-sites.js`，boot 阶段 2b 调用），旧 `unlockBilibiliQuality()` 已删。document-start 时把自包含脚本注入页面世界，同时 hook fetch + XHR；playurl 按 `qn=80 + try_look=1` 重新 WBI 签名请求（自写 MD5 + mixin key，nav 取 key，1 小时缓存），不达标再无 try_look 重试一次，取较优者归一化（清 need_login/need_vip/isPreview，quality/accept_quality 对齐 dash 最高档，support_formats 解锁）；player/wbi/v2 改写画质字段（login_mid / level_info / accept_quality / quality / vip）；吞掉 SSR 灌入的低画质 `__playinfo__`；任何一步失败都回退原请求（fail-open，不影响播放）。`kgbiliQuality` 默认仍关。
- **根因（三处叠加）**：① `@inject-into content` 下 hook 的是 content 世界的 XHR，页面播放器（页面世界独立的 fetch/XHR）根本走不到；② URL 仍匹配已下线的 `/x/player/v2`，现接口是 `/x/player/wbi/v2`（WBI 签名），`includes` 恒为 false（node 实测）；③ 从不碰真正出流的 playurl，且装得太晚（observer 空闲回调，播放器多半已请求完）；`support_formats` 的需登录锁也没清。
- **已知残留**：本机出口 IP 被 B站限流（view 接口 -412），playurl 只回 480p 流，完整出流效果未在本机复现，待捞海真机验收（Fold6 / Windows，未登录开视频，看画质菜单能否选 1080P 且实际出 1080P 流）；机制本身以参考脚本 542804（v5.0.0-alpha.5，在真浏览器上可用）为准。
- **验证**：单元测试（MD5 5 条向量与 node crypto 一致；WBI 重签名与 node md5 一致；fetch playurl / v2 / XHR v2 改写均 PASS；try_look 不达标重试、nav 失败回退原请求均 PASS；SSR `__playinfo__` 吞掉 PASS）；全量回归 85 文件 0 失败；体积 +13,795 字节（+1.206%，净增长红线 2% 以内）。

### v2.0.2（2026-12-11）

知乎收起保护：自动展开不再把用户点的「收起」顶回去（PR #4 的修法由维护者直接在 src/ 落地，PR 本身未合）。

**🔧 变更**
- **知乎自动展开只点一次**：新增 `zhihuAnswerRoot()` / `zhihuHookUserCollapse()` / `zhihuExpandOnce()`（`src/08-sites.js`）。展开按钮加文案过滤（只点含「展开」或「阅读全文」的，跳过「收起」与空文本）；每条回答 WeakSet 记账只展开一次；捕获阶段监听带 `[data-zop-retract-question]` 的收起按钮，用户亲手收起的回答永不再展开；点击成功后再记账（抛错可重试）。
- **AUTO_UNFOLD 知乎行收窄**：去掉 `hide: ['.ContentItem-rightButton']` 与 `height: ['.RichContent-inner--collapsed']`，不再藏收起按钮、不再强改折叠高度；`zhihuCss` 的去遮罩样式仍保留。
- **根因**：`processZhihu()` 曾对 `.Button.ContentItem-expandButton` 无条件逐个 click，碰上 MutationObserver 重跑（任何 DOM 变动 120ms 防抖后重跑全部 handler），用户点「收起」后立刻又被点开。**已知残留**：记账靠 WeakSet 存回答根节点身份，若知乎连 `.RichContent` 本体都重建，记账会丢、bug 会回来；常规情况下节点复用，不换方案。
- **验证**：新 guard `verify/verify_zhihu_collapse.js`（28 项：静态 10 + 运行时 18，含旧逻辑 bug 复现、收起保持折叠、幂等、hook 独立生效、诱饵按钮、抛错重试、AUTO_UNFOLD 行），4 组变异测试全部按预期失败；全量回归 85 文件 0 失败。

### v2.0.1（2026-12-10）

小修一版：面板图标改成交互才动、设置面板加回到顶部、划词长文收起、油猴菜单 6 项精简到 4 项，另修两个划词 bug。升级直接更新，配置都在。

**🔧 变更**
- **面板图标不再常驻旋转**：`.zk-ic svg` 的 18s 与 `.zk-ic-ring` 的 26s 无限旋转已删；平时静止，悬浮分类行时转一圈、点按时转一圈后摘掉（只认真实点击，面板打开时的程序化点击不转）；About 页转轮同理；`prefers-reduced-motion` 下全部禁用；真正的加载 spinner 不动。
- **设置面板回到顶部**：`#zk-set-to-top` 玻璃圆钮挂在设置主区右下角，内容区滚动超过 240px 才出现，点按平滑回顶（减弱动效时直接回顶）；过滤 / 清空 / 切换分类后重新判断显隐；移动端 44px。
- **划词长文收起**：新增共用 `headWord(s)`（弹窗顶部只显示前 40 字 + …）与 `srcBlock(src)`（原文超 120 字才出现原文块，默认收起 3 行 + 展开 / 收起按钮；译文超 600 字默认收起 8 行），五条渲染路径（`renderDict` / `renderTranslate` / `renderTransRich` / `renderIciba` / `renderFull`）统一接上。**根因**：上一轮收起只做在 `renderTransRich`，默认 iciba 引擎走 `renderIciba`，其 head 是全文输出，收起逻辑根本没跑到。
- **油猴菜单 6 → 4**：留打开控制面板、暂停全部网站净化、本页为什么没净化？（早退唯一入口）、复制诊断报告（面板打不开时的兜底）。砍「只暂停当前网站」（它是改配置、刷新后才生效，不是快捷操作；替代入口在面板名单管理 → 站点级生效范围）与「暗黑模式归属」（面板暗黑行右侧「仅本站」就是同一套三态覆盖）；删除 `ncTogglePauseSite` / `ncIsSitePaused` / `ncToggleDarkHostOwnership` 及相关 i18n；面板单条删除补上「名单删空且模式为 except 时退回 all」的不变量（原先由菜单「恢复当前网站」守着）。
- **划词工具栏主题修到跟面板设置走**：**根因两条**——① 跨标签页过期：其它标签页改了主题，本页配置缓存已同步但 `applyTheme()` 没重跑，工具条沿用初始化时的旧变量；② 站点暗黑的 `!important` 覆盖：全局暗黑开时精修站点的 `html.adc-dark-mode{--sh-...!important}` 把工具条强制翻暗。修法：新增 `ncApplySelThemeToHost(el)`，每次出条时现读面板设置、把全套 `--sh-*`（+ `--tr-*`）直接写在工具条 / 翻译面板宿主元素自身上（`showBar` 在 `cssText` 赋值后调用）；删掉那条 `!important` 覆盖规则（全文确认除工具条 / 翻译面板外没有其他 `--sh-*` 消费者）。

### v2.0.0（2026-12-08）

这次是大更新，里里外外翻了一遍。这一版把内部结构整个拆开重写了一遍，但用法和配置都没变，老配置直接用，升级不用重设。

**更好用了**
- B站能拦弹幕了；知乎那些特别水的回答可以藏掉；微博时间线也能清干净一点。
- 视频多了画中画、循环播放和截图，音量这回记住了，换个页面不用重新调。
- 护眼多了两个新配色，还能按日出日落自动开关，天黑了自己变暖。
- 暗黑模式能跟系统走了，系统切深色，它就跟着切。

**更稳了**
- 网站一改版，以前动不动就失效的功能，现在自己会想办法适应；设置里「本页体检」能看到哪些地方还好好的。
- 配置文件万一坏了，会自己从备份里找一份好的恢复，不会一坏就全丢。
- 同步到 WebDAV 的配置，现在是真的加密了。

**升级前注意一件事**：如果你要换 WebDAV 密码，先把配置下载备份一份再换，不然以前同步上去的备份就打不开了。

**样子也收拾了一下**：设置面板和各种弹窗现在是统一的玻璃质感；左下角语言和明暗按钮还是原来那个小胶囊，没加多余的字。

### v1.5.2（2026-12-08）

界面细化：面板玻璃质感增强，左下角改为两枚圆形状态按钮，简繁 / 明暗切换加入形变动画。文档全量精简。

**🔧 变更**
- **液态玻璃配方（照抄提案稿数值）**：面板内嵌 `.zk-glass-blobs` 光斑层（5 彩圆 + `blur(64px)` + 两套漂移关键帧，`prefers-reduced-motion` 时静止）；面层 .34/.22、侧栏 .18/.09、主区**完全透明**、卡片 22% 白 + .5 白描边 + 双面内高光。**关键认识**：真实网页多为纯白，只靠 `backdrop-filter` 永远透不出颜色，必须自带有色背景；且卡片自身不能 `backdrop-filter`（会把光斑糊成死白）。
- **消灭所有实心白条**：头部改 `background:transparent`（原来 `--nc-bar` + backdrop-filter 在顶部糊出一条白带）；搜索框、输入框、自绘下拉面、按钮、开关轨道、复选框全部改半透明令牌（`--nc-field` / `--nc-btn` / `--nc-sw-off` / `--nc-check-bg`）；原生 `<option>` 保持不透明（否则选项文字与背后内容叠在一起看不清）。
- **底部状态栏并入左下角胶囊**：删掉整条「⚡自动保存 · 本次 N · 累计 N · 当前站点 N」；胶囊常驻一圈淡绿光 + 右下 5px 绿点，`autoSave()` 触发 `pulseSaved()` 呼吸一次表示已保存；统计数字移到胶囊 hover 提示。
- **左侧选中项改半透明蓝**（原来是实心渐变块）。
- **左下角状态按钮**：语言与明暗收进一个胶囊，两枚 40px 圆按钮、透明底 + hover 浅底，无「语言 / 主题」文字标注；只显示当前状态（简 / 浅）。DOM 骨架（两个 `.zk-ui-tile`、语言两档 `data-lang`、明暗 `.zk-ui-theme`）保留，`.zk-ui-tile` 走 `display:contents` 不产生盒子，守卫骨架不动。
- **简→繁 笔画拆散重拼**：新增 `zkGlyphSvg()`，内嵌 hanzi-writer 逐笔路径（简 13 笔 / 繁 17 笔，坐标 y 已翻转适配 SVG）。每笔带 `--dx/--dy/--rot/--d` 散开参数；切繁时简字各笔错峰飞散、繁字各笔飞入拼装，transition .5s + 弹簧曲线 `cubic-bezier(.22,1,.36,1)`。
- **切换不卡顿（关键）**：语言切换从 `openSettings(true)` 整块重建改为**原地换字** `retranslate()`——切繁时缓存每个文本节点的简中原值再 s2t；切简优先用缓存还原（零歧义），无缓存时才走新增的 `t2s()` 反向映射（2711 组反向表，1.03% 歧义且均为异体字）。面板不重建 → 动画完整、滚动位置不丢、无闪白。
- **点击热区修复**：原来两个 `data-lang` 按钮各占一半、只有 18px 高，点中「当前语言」那半会命中 `v === uiLang() → return`，表现为「点了没反应」。改为 `toggleLang()` 统一入口 + 整枚圆按钮可点，两个内部按钮撑满 40px 且阻止冒泡（避免叠加触发切两次）。
- **太阳⇄月亮**：光芒从 8 条线段改为 8 个圆点，切换时旋转缩放淡出收拢；咬合圆半径 6.6→5.6、圆心 26→25.5，月牙更饱满；按钮改透明底 + 蓝色线条图标（原橙色徽章）。
- **文档去 AI 味**：README / CHANGELOG / UPDATE_NOTES / GREASYFORK_INFO 全量精简，删去内部实现交代与重复表述，保留功能说明、口径数字与必要免责声明。
- **新增守卫** `verify_liquid_dock.js`（26 项）、`verify_lang_inplace.js`（13 项）、`verify_lang_t2s.js`（5 项）：锁光斑层与漂移动画、面层透光度、玻璃配方、笔画组与散开参数、8 点光芒、圆形按钮、胶囊形态、无文字标注、原地换字不重建、t2s 兜底无残留；变异测试全部 RED。

**✅ 验证**
- 全量回归 **54 个 verify 脚本 / 1456 项断言 / 失败 0 / EXIT=0**。

### v1.5.1（2026-10-30）

第三方站点全面外置：脚本里不再出现任何可选第三方服务的域名，清单与填写方法只写在文档里。

**🔧 变更**
- **视频下载**：删除预置的 4 个解析站与 `cobalt.tools` 兜底、按域名硬编码的填充选择器（改通用选择器）。未配置站点只提示不跳转；「恢复默认」改为「清空全部」。
- **验证码**：算术接口地址（原硬编码 `api/YmServer/customApi`）改为 `captchaMathApi`，留空即跳过且不发请求；移除 jfbym / like996 的 `@connect` 预授权，改由管理器首次调用时询问。
- **修复「一起跟随」失效**：`applySelBarTheme()` 原写 `getScriptCfg().selSearchTheme`（baidu 层），运行期 `ssTheme()` 却读根层 → 配置了不生效。统一写根层，并调用 `ncSelThemeApply()` 让已有浮层立即换色。
- **询问按实际状态**：`selBarCur()` 按运行期同一套 `resolveTheme` 规则解析，两边一致时不弹询问。
- **翻译面板独立外观**：新增 `selSearchTransLook`（mode / opacity / glass），`--tr-*` 变量在 `follow` 时回落到 `--sh-*`。
- **外观实时预览**：`#zkss-pv` 迷你舞台按参数算 rgba / 模糊写内联样式，不影响真实浮层；跟随模式下独立项置灰。
- **面板引导**：视频下载页与验证码凭证栏新增「查看可用清单 →」，指向 README `#third-party`；「接口说明」改为「如何获取」。
- **文档 / 文案**：README 新增「第三方服务」章节；面板、HELP、描述里的服务商名与网址全部清除。
- **透明度语义**：滑块 0~100、越高越透明；配置改存透明度，`CONFIG_SCHEMA_VERSION` 1→2 迁移翻转旧 alpha。
- **面板即时回读**：`ncSyncPanelFromCfg()` + `ncSchedulePanelSync()`（120ms 合并），只改 DOM、不派发事件、跳过 `activeElement`。
- **分组与帮助**：护眼项归拢，补齐 6 个漏面板的功能；HELP 新增 / 更新 7 条。
- **配置契约**：`ncBuildExportPayload()`（`_nc` 信封）与 `ncParseImported()`（统一入口），未知字段保留。
- **帮助弹层重构**：fixed 遮罩随面板圆角裁切；弹窗改半透玻璃并重置 text-align / direction；`escHelp()` 支持 `**加粗**` 与换行。

**✅ 验证**
- 新增 `verify_no_vendor.js`（源码零域名 / 默认空 / 端点自填 / 引导按钮 / 文档清单）；`verify_captcha_urls.js` 升级为指向文档锚点 + 反向断言无域名。
- 新增 `verify_config_contract.js`、`verify_config_compat.js`、`verify_cfg_panel_sync.js`、`verify_help_coverage.js`；`verify_ui_controls.js` 扩到 44 项。
- A6 冻结基线 11 → 12（`captchaMathApi` 为外置必要字段）；`verify_b4_config_migrations.js` R1 升到 `configVersion=2`。
- 全量回归 **51 个 verify 脚本 / 1404 项断言 / 失败 0 / EXIT=0**。

**⚠️ 升级提示**
- 视频下载列表会变空，需自行添加一次（模板保留 `{url}`）。
- 用到算术验证码需补填一次「算术接口地址」。

### v1.5.0（2026-10-28）

界面重构：控制面板改为「配色令牌 + 明暗双主题」，左栏底部双联开关，并修复一批交互失效。

**🎨 界面 / 交互**
- **明暗双主题**：`uiTheme`（light / dark）落到配置里，跟着云同步走。`PANEL_GLASS_CSS` 全量重写为令牌层：`:host` 定义 33 个 `--nc-*`（浅色），`:host(.zk-nc-dark)` 覆盖同 33 个（夜间）；规则体只引用 `var()`，因此夜间不可能漏元素。主题类同时挂宿主与面板盒子：宿主供 `:host(.zk-nc-dark)` 取令牌（同级弹层也能继承），盒子供 `.zk-nc-dark .x` 后代选择器。
- **左栏双联开关**：`.zk-ui-dock` 两块等宽等高卡片（`flex:1 1 0` + 66px）。左＝语言滑块（简/繁，62×26 胶囊 + 弹性滑块）；右＝明暗滑块（太阳⇄月牙用同一枚 SVG：`mask` 里一枚挖圆平移进来变月牙，光芒同时缩放淡出，位移/透明度全走 transition）。删除旧 `.zk-set-lang` 下拉与其死样式。
- **切换动画**：切主题时给盒子加 `.zk-nc-switching`，0.52s 亮度回落再复原（像灯被拨了一下）。
- **切主题询问**：`.zk-ask` 弹层（shadow 内、跟随主题）问「划词搜索条要不要跟着变」，可选「一起跟随 / 保持原样」+「不再提示」；勾过后写 `uiThemeAskOff=true`，之后静默同步 `selSearchTheme.mode`。⚠ 点复选框本身不当确认（只有点动作按钮才落盘）。
- **对比度**：浅色文字 `#0f2740`/`#3b5170`，输入框/下拉 1px 可见描边，开关 off 轨道 `#c3d3e3` + 内阴影，`input[type=checkbox]` 统一定制（选中蓝底白勾）。
- **自绘下拉**：原生 `<select>` 只当数据源（`opacity:0` + `pointer-events:none` 盖在胶囊下），外面加 `.zk-sel-face` 胶囊 + `.zk-sel-pop` 圆角浮层（fixed 定位、跟随令牌、上方放不下自动翻到上方）。支持 Enter/Space/↑/↓/Esc、点面板空白收起；其它代码改 `select.value` 时胶囊文本同步。包装前先离屏建好 DOM，异常时回滚并恢复原生控件。
- **底栏**：`#zk-set-settings-footer` 改圆角浮动卡片（margin + border-radius + 玻璃 + 阴影），不再与内容区单线拼接。
- **夜间补全**：子面板（`.zkss-etable` / `.zkss-note` / `.zkvd-row` / `.zkcs-note` / `.zkcs-notice` / `.zk-dash*` / `.zk-aw-info` / 名单条目）与帮助弹层、确认框、云备份管理、配置历史全部补了夜间配色；body 级浮层走 `html.nc-ui-dark`（由 `ncSyncUiDarkClass()` 同步），shadow 内浮层走 `:host(.zk-nc-dark)`。
- **删除写死的版本摘要**：`const updates = [...]`（近三版摘要）每版都要手工维护，已连同 `updHtml` 一起删除；第三瓣换成「本页体检」：`renderDiag()` 实时读 `HOST` / `ncSiteScopeMode()` / `NC_EARLY_EXIT` / 布尔开关数 / `STATS` / `NC_ERR_LOG`，输出状态条 + 键值表 + 最近 3 条错误，附「复制诊断报告」（复用反馈链路）与「完整更新日志」入口；打开时刷新，繁中经 `tTree` 补转。
- **关于页排版**：圆心详情从四段长文改为「导语 + 三张信息卡（能做什么 / 不会做什么 / 遇到问题）」，条目化、左对齐、删冗余；三扇形标签改为沿切线（`mid+90` 归一化到 (-90,90]）斜排。

**🐞 修复**
- **批量按钮全部失效**：`.zk-set-list-action-btn`（导入预设敏感站点 / 清空名单）渲染在 `.zk-set-group` 卡片里，而绑定代码用 `blBox.querySelectorAll`（`.zk-set-list` 内部）查 → 命中 0，点了毫无反应。改为 `blBox.closest('.zk-set-group')` 作用域。
- **繁体大面积漏转**：`S2T_FROM/TO` 只有 286 字手挑表，大量常用字（与 键 项 拦 势 馈 据 滤 划 脱 项…）没映射，且 `明暗` 繁简同形被误认为没转。改用 OpenCC(cn→tw) 离线生成的 **2741 字完整表** + 12 条词级例外（复制→複製 / 重复→重複 / 复选→複選 / 回复→回覆 / 复杂→複雜 / 干净→乾淨 / 签名→簽名 / 软件→軟體 …）；`tTree` 补 `title/aria-label/placeholder` 转换、跳过用户名单原文；新增 `twText()` 给「tTree 之后才渲染」的文本（底部统计、看板切天数、关于详情标题）兜底。
- **面板继承站点样式**：Shadow DOM 只隔离选择器，`text-align` 等可继承属性会从宿主漏进来（站点 `body{text-align:center}` 会让关于页整段居中错位）。面板根加 `text-align:left;direction:ltr;text-indent:0` 重置。
- **`scrollIntoView` 兼容**：jsdom / 部分内嵌 WebView 没有该方法，`.zkss-add` 里包 try/catch，避免中断后续 focus。

**✅ 验证**
- **45 个 verify 脚本 / 1210 项断言 / 失败 0 / EXIT=0**
- 新增 `verify_panel_theme.js`（48 项）、`verify_i18n_tw_coverage.js`（13 项）、`verify_ui_controls.js`（27 项）
- 变异测试 14 条（令牌漏配 / 等分失效 / 宿主不挂类 / 命名空间写错 / 复选框当确认 / 字表失效 / 动态文本不转繁 / 批量按钮作用域回退 / 下拉不写回 …）全部 RED
- 300+ 控件逐个点击审计（`_audit_buttons.js`）：除已修的批量按钮外，全部产生可观测副作用

### v1.4.0（2026-10-28）

linux.do 定版 + 精简 + 配置持久化修复。

**🔧 变更**
- 移除 `ldTopicMeta`（话题列表创建时间 / 回复数）及其 `ncLinuxDoTopicMap` / `ncCountFromText` / `NC_LD_DIAG` 依赖：`#data-preloaded` 结构不稳定，维护成本高于收益。
- 保留 `ldFloor`（帖子内楼层号）、`ldNewTab`（标题新标签）、`ldQuickShare`（快捷分享），三个开关默认关闭。
- 其余同 v1.3.3：`cleanCopy` 真实现、`autoUnfold`、`linkBypass`。
- **配置持久化修复**：`pagehide` / `visibilitychange` / `beforeunload` 落盘监听前置到配置模块（不再依赖启动阶段 6c）；开关 / 下拉 / 滑块松手立即 flush；关标签页前对聚焦控件补发 `change` 再落盘；关闭面板本身也落盘；云同步自动下载仅在云端明显更新时执行，本地无 `modifiedAt` 或本地不早于云端一律跳过，本地较新时下次启动补传；新增 `GM_addValueChangeListener` 跨标签页更新缓存，避免旧值回写。
- **审计 / 优化**：`processCSDN` 200ms + `csdnExpand` 400ms、`processLinuxDo` 300ms、`passiveAdBlock` 400ms 节流；错误环 `ncErrArgs` 只留前 3 参数 × 300 字；`kgpingbis` / `kgpingbiiframe` HELP 从「移除」改「隐藏」；About / `@description` 补 linux.do。

**✅ 验证**
- **43 个 verify 脚本 / 1152 项断言 / 失败 0 / EXIT=0**
- `verify_linuxdo.js` 22 → 17（去掉 `ldTopicMeta` 3 项 + preload 2 项）
- 新增 `verify_config_sync.js` 5 项（落盘监听 / 立即 flush / 云下载保护 / 跨标签页 / 关闭面板落盘）

### v1.3.3（2026-10-28）

功能增强版 —— 修好一直空转的「干净复制」，并新增「通用自动展开」「外链直达」两个默认关闭的开关。

**🆕 新增 / 修复**
- **干净复制（修复）**：`initCleanCopy` 原先只挂了一个空 copy 监听 + 一个没人消费的 `data-clean-url`；现新增 `ncCleanCopiedText()`：按行去掉末尾「本文链接 / 来源 / 作者 / 版权声明」等声明，并清掉 URL 里的 utm / spm / share_token 等追踪参数；在 copy 捕获阶段只改写 `text/plain`，HTML 保持原样。
- **通用自动展开（新，默认关闭）**：新增 `AUTO_UNFOLD_SITES` 站点表 + `processAutoUnfold()`，先覆盖简书（`.collapse-tips` / `.collapse-free-content`）、知乎（`.ContentItem-rightButton` / `.RichContent-inner--collapsed` + mask CSS）、B站专栏（`.opus-read-more` + 移除 `limit` / `show-read-text`）；CSDN 仍由 `csdnExpand` 负责，避免重复点击。
- **外链直达（新，默认关闭）**：新增 `ncDecodeRedirect()` + `processLinkBypass()`，在 `link.*` 域名读取 `target` / `url` / `to` 参数并 `location.replace`；拒绝 `javascript:`。
- **linux.do 增强（新，四个开关默认关闭）**：`processLinuxDo()` + `ncLinuxDoTopicMap()`：话题列表显示创建时间 / 回复数（读 `#data-preloaded` 的 `created_at` / `.topic-replies`，按 URL 缓存，零额外请求）；**帖子内每个回复显示「N 楼」**（`ldFloor`，读 `data-post-number`，楼主显示「楼主」）；标题新标签打开（`target=_blank` + `noopener`，并在 document 捕获阶段绕开 Ember link-to）；帖子页 `nc-ld-share` 分享按钮（标题 / 分类 / 标签 / 链接，`ncCopyText`）。
- 面板新增「① 通用防护」两项 + 「⑧ linux.do 增强」四项，`HELP` 各补「作用 / 原理 / 维护 / 风险」四段；`cleanCopy` 的 HELP 同步改为真实实现。

**✅ 验证**
- **41 个 verify 脚本 / 1090 项断言 / 失败 0 / EXIT=0**
- 新增 `verify_clean_copy.js` 15 项、`verify_linuxdo.js` 18 项
- `verify_i18n.js` S12 放宽（干净复制后新增了两个开关，组尾距离变大）

### v1.3.2（2026-10-27）

CSDN 白屏根因修复 + 反馈报告脱敏。

**🐞 根因（2026-10-27 确认）**
- `injectCSS` 的「通用悬浮」块有一条全站规则 `div[class*="-ad-"],div[class*="_ad_"]{display:none!important}`。
- CSDN 正文外层是 `div.main_father.simple-column-page.has-ad-slots`，class 含 `-ad-`；该规则把整篇文章 `display:none`。
- 规则**不受任何开关控制**，所以用户「关掉全部 CSDN 设置仍白」。
- 诊断路径：`#nc_skip=css` 能恢复、`#nc_skip=obs/net` 不能 → 锁定 CSS；jsdom 在真实 SSR DOM 上匹配到 `has-ad-slots` 外层（`hasCV=true`、text=30190）。

**🔧 修复**
- 删除 `div[class*="-ad-"]` / `div[class*="_ad_"]` 宽泛规则，只保留 `div.ad-container`。
- `csdnAd` CSS 不再包含 `.readall_box` / `.hide-article-box` / `.recommend-box` / `.article-info-box` / `.recommend-right`；`processCSDN` 的 csdnAd JS 列表同步移除。
- `passiveAdBlock` 三处 `.remove()` 改 `ncHideEl`（iframe / 大图 / 固定层），并加内容守卫：面积 > 视口 30% / 实质文本 > 80 字 / 含 `#content_views` 等一律跳过。
- `initRequestInterceptor` 在 `csdn.net` 直接让行（CSDN 反广告拦截会因 kunpeng 请求被拦而隐藏正文）。
- **SPA 相关推荐 / 搜索栏**：`csdnExpand` 增加 `.btn_mod` / `.btn_comment_readmore`，每个按钮用 `data-nc-opened` 只点一次；URL 变化后重试 400/1200/2500ms；`ncUserTyping()` 在输入框 / 搜索栏聚焦时跳过程序化点击，修复「滚到底部点搜索栏，展开又收回」。
- 新增 `#nc_skip=css/obs/net/video/sel/copy` 排查开关；反馈报告新增「正文容器 display/text」与 `NC_PASSIVE_DIAG`。
- 脱敏补漏：`captchaPreciseId` / `captchaYunmaDev` / `captchaApiFast` / `captchaApiPrecise` / `selSearchTrans.customUrl` / `proxyUrl` / `cloudSync.server` → `***`。

**✅ 验证**
- **39 个 verify 脚本 / 1053 项断言 / 失败 0 / EXIT=0**
- `verify_csdn_safe_hide.js` 8 → 18（H1~H18）；`verify_feedback_diag.js` 10 → 17（F1~F16 + F4b）
- 变异：加回宽泛 `-ad-` 规则 → H17 红；CSDN 网络拦截让行 → H16 红；等

### v1.3.1（2026-10-26）

反馈渠道接线版 —— 把 v1.3.0 的反馈面板接到 Gitee 与腾讯问卷，两条一键路径。

**🔗 反馈渠道**
- `NC_FEEDBACK.gitee` / `NC_FEEDBACK.form` 填入实际地址（Gitee 新建 Issue / 腾讯问卷）。
- 新增 `ncBuildDiagnostics({ compact: true })`：≤1200 字精简诊断（版本 / 页面 / UA / 关键开关 / CSDN 诊断 / 页面体检 / 最近 5 条错误），适合问卷粘贴与 URL 预填。
- 新增 `ncBuildFormUrl()`：按腾讯问卷预填语法拼 `Q4` 网址 / `Q5` 浏览器 / `Q6` 管理器 / `Q7` 版本 / `Q8` 开关 / `Q9` 精简报告；文本走 `encodeURIComponent`；编码后超 1600 字符则省略 `Q9`，改用剪贴板。
- 新增 `ncOpenFeedback(channel)`：`gitee` = 复制完整报告 + 打开 Gitee；`form` = 复制精简报告 + 打开问卷。
- 反馈区两个按钮改为「🔗 完整报告 → Gitee」「📝 精简报告 → 问卷」，并加提示文案。
- 回归：`verify_feedback_diag.js` 新增 F11~F15（地址 https / 无敏感串 / compact / 预填 Q4~Q9 / 一键按钮）。

**✅ 验证**
- 全量回归 **39 个 verify 脚本 / 1036 项断言 / 失败 0 / EXIT=0**（含口径守卫 `verify_doc_consistency.js` 25 项）
- 变异测试 M1（表单地址改 http）→ F11 红、M2（去掉 compact）→ F15 红

### v1.3.0（2026-10-26）

问题反馈 / 诊断报告版 —— 新增「本地生成的诊断报告 + 多渠道反馈」，零自动上传、自动脱敏。

**🆕 问题反馈 / 诊断报告**
- **关于页反馈区**：描述现象 → 自动收集版本 / 环境 / 开关快照 / 最近 50 条错误 / 页面体检（含 CSDN 选择器诊断）→ 复制或下载 .txt。
- **截图粘贴预览**：Win+Shift+S / Cmd+Shift+4 截图后在反馈区 Ctrl+V 预览、下载；脚本无法读取屏幕（浏览器安全）。
- **隐私**：报告只在本机生成，**不做任何 GM_xmlhttpRequest / fetch 上传**；`ncSafeCfgSnapshot` 对 password / token / key / secret 脱敏，名单只报条数；URL 默认只留 origin+pathname。
- **渠道**：`NC_FEEDBACK.gitee`（Gitee Issues）/ `NC_FEEDBACK.form`（腾讯问卷等匿名表单）为主，GitHub / GreasyFork 作海外备选；未配置时按钮提示「尚未配置」，「复制报告」始终可用。
- **兜底**：油猴菜单新增「🐞 复制诊断报告」（`feedbackCopy`），面板打不开也能复制。
- **错误环**：启动时 hook `error` / `unhandledrejection` / `console.error` / `console.warn`，最多 50 条；跨域脚本可能只得到 `Script error.`（浏览器安全限制）。

**✅ 验证**
- 全量回归 **39 个 verify 脚本 / 1031 项断言 / 失败 0 / EXIT=0**（含口径守卫 `verify_doc_consistency.js` 25 项）
- 新增 `verify_feedback_diag.js`（10 项：脱敏 / 零自动上传 / UI / 菜单 / 截图入口）
- 因新增第 6 个菜单项，`verify_menu_labels.js` 的菜单计数断言 5 → 6；`verify_i18n.js` 增加 `menu.feedbackCopy` 的 en 文案

### v1.2.2（2026-10-26）

CSDN 白屏修复版 —— 不新增功能，只修一个「打开 CSDN 首页整页空白」的回归。

**🐞 CSDN 首页白屏（用户复现）**
- **症状**：CSDN 首页在开启全部 CSDN 功能后，顶部导航正常、正文信息流整块空白；控制台报 `Uncaught HierarchyRequestError: Failed to execute 'appendChild' on 'Node': This node type does not support this method.`
- **定位**：报错来自 CSDN 自己的 Vue 2 运行时（`csdnimg.cn/release/cmsfe/public/js/chunk/common.*.js` 的 patch `appendChild`）。Vue 的虚拟 DOM 仍引用着被外部脚本 `remove()` 掉的真实节点，patch 时就会把子节点 append 到已失效 / 文本节点上 → 抛错 → 信息流渲染中断。
- **修复**：新增 `ncHideEl(el)`，CSDN 广告 / 登录浮层 / kunpeng iframe 一律改为 `display:none!important` 非破坏性隐藏，不再 `remove()`；并把语义模糊的 `.template-box` 从 `csdnAd` 的 CSS 与 JS 列表中移除（它可能是首页 / 文章的信息流模板，误删即整块空白），仅在 `csdnClean`（限定 `blog.csdn.net` 文章页）保留。
- **验证**：新增 `verify_csdn_safe_hide.js`（8 项：`ncHideEl` 行为 + `processCSDN` 无 `remove()` + `csdnAd` 不含 `.template-box` + `csdnClean` 作用域）；变异测试 M1（退回 `remove()`）→ H4 红、M2（CSS 加回 `.template-box`）→ H7 红。

**✅ 验证**
- 全量回归 **38 个 verify 脚本 / 1021 项断言 / 失败 0 / EXIT=0**（含口径守卫 `verify_doc_consistency.js` 25 项）

### v1.2.1（2026-10-26）

用户反馈修复版 —— 只含两项用户直接感知的 bug 修复，**不含新功能开关**。

**🐞 CSDN 设置面板「闪烁一下就退出」修复（用户反馈）**
- **症状**：CSDN 页面开启全部 CSDN 功能后，点油猴菜单「打开控制面板」，面板刚弹出就闪退消失。
- **根因**：`openSettings` 的「点击外部关闭」监听（`onDocClick`，挂在 `document` 捕获阶段）把**本脚本自己的合成点击**也判成「点了面板外部」。在 `cfg.csdnExpand` 开启时，`processCSDN` 会对 CSDN 的「展开阅读 / 展开代码块」按钮做 `el.click()`；该**程序化点击**冒泡到 `document` 捕获阶段，被 `onDocClick` 误判 → 立即 `close()` 移除面板。时序上：面板挂载 → `setTimeout(0)` 绑定 `onDocClick` → 120ms 后 MutationObserver 触发 `processCSDN` 自动点击 → 面板被关，表现为「闪一下就退」。
- **修复**：`onDocClick` 开头加 `if (e.isTrusted === false) return;` —— 只有**真实用户点击**（`e.isTrusted === true`）才触发外部点击关闭；脚本自身的 `.click()` 一律忽略。该守卫同时覆盖贴片广告跳过、验证码识别等其它场景的程序化点击，不会再误关面板。
- **验证**：`verify_settings_keep_open.js` 重写为两套场景（常规站点 + CSDN 文章页 `csdnExpand:true`），端到端复现「`processCSDN` 自动点击不关面板」（B2）；`verify_e2e_v1.js`、`verify_nc_modal_keep_open.js` 的「外部点击关闭」断言同步改为经面板内关闭按钮验证关闭能力（jsdom 无法伪造 `isTrusted=true` 的真实点击）。

**🐞 划词工具条 / 翻译卡「贴边溢出屏幕」修复（用户反馈）**
- **症状**：在页面最左侧（或最右侧）选中一个词 / 一个网址时，划词工具条最开头的按钮看不见 —— 半个工具条被推到屏幕外。
- **根因**：`placeBar` 把工具条中心点设为 `rect.left + rect.width / 2`，再用 `transform: translateX(-50%)` 居中，但**从未按工具条自身宽度夹取中心点**。选区贴近视口边缘时 `centerX - barWidth/2` 为负 → 左侧溢出；翻译卡 `transPanel` 的 `left` 有同样缺陷。
- **修复**：新增顶层纯函数 `ncClampBarX(centerX, barW, viewportW, margin)`，按浮层实际宽度（`offsetWidth`）把中心点夹到 `[barW/2+8, clientWidth-barW/2-8]`；浮层比视口还宽时居中；`offsetWidth` 取不到（未布局）时原样返回、保持旧行为。工具条与翻译卡均接入。
- **验证**：`verify_selection_debug_b04.js` 新增 C1~C9（纯函数白盒单测 + `placeBar` / `transPanel` 调用点性质断言）；变异测试 M1（placeBar 退回不夹取）→ C8 红、M2（`minCx` 失效）→ C3/C6/C7 红。

**✅ 验证**
- 全量回归 **37 个 verify 脚本 / 1013 项断言 / 失败 0 / EXIT=0**（含口径守卫 `verify_doc_consistency.js` 25 项）
- **2 组变异测试全部被捕获**（M1 / M2 划词夹取）

### v1.2.0（2026-09-16）

工程护栏 + 可观测性版 —— 主题是「把已经做对的事变成不会退步的事」。本版**不含新功能开关**，改动集中在死代码清理、迁移链到期收口、重复实现收敛、静默失败补日志与**回归基建修补**。

**🧹 死键与死代码（审计 P2-1 / P2-2）**
- **`legalAcceptedVersion` 只写不读**：法务门控在更早版本就已改为「免责声明**正文指纹**」判定（`legalAcceptedHash`），该键再也没有读取点，但两处同意入口仍在写。本版删除两处写入，并把 `verify_legal_gate.js` 的 F 用例从「写入版本号」改成**反向断言**（`!('legalAcceptedVersion' in st)`）——「无」也必须被断言，否则只挡「多了」不挡「少了」。
- **`allconfigtime` 只写不读**：B4 引入 `configVersion + MIGRATIONS` 后它就是纯遗留。
- **`CONFIG_TIME = 1770000000` 魔法数**：唯一使用点就是上面那行写入，随之删除。

**🔗 配置迁移链到期排空（1.2.0 发版阻断项）**
- `MIGRATIONS[0].deprecateAt = '1.2.0'` 是 B4 设计里**由作者自己声明的清理期限**，而 `verify_b4_config_migrations.js` 的 S6 会强制「不存在 `deprecateAt <= 当前 VERSION` 的滞留迁移」。升到 1.2.0 时 S6 立刻判红 —— 这是设计使然，不是 bug。
- 处置：**排空 `MIGRATIONS` 为空数组**（机制与守卫完整保留，供以后追加），并把该迁移里唯一有价值的动作（删除老配置中再无代码读取的 `baiduAutoNext`）**降级为启动时的无条件幂等清理** —— 否则从 ≤1.0.7 直升 1.2.0 的用户会永久残留该字段。
- **顺带修一个真实缺陷**：原 `ncRunMigrations` 只在「有迁移执行」时才回写版本号；链排空后老配置的 `configVersion` 会**永远停在 0**，每次启动都白跑一遍「从 0 找迁移」。现补兜底：`if (v < CONFIG_SCHEMA_VERSION) { v = CONFIG_SCHEMA_VERSION; ran++; }`。
- S6 从 `deps.length > 0 && overdue.length === 0` 放宽为 `overdue.length === 0`（空数组是合规终态）；同时把 S3b/S3c 改为**条件校验**（非空时才校 `from/to`/`deprecateAt`），避免把「正常排空」误判成「写坏了」—— 既挡滞留，也挡写坏。

**♻️ 重复实现收敛**
- **P2 响应体提取**：`String(r.responseText == null ? (r.response == null ? '' : r.response) : r.responseText)` 在云同步各 provider 里 **6 处逐字节重复**（Gist / Dropbox / OneDrive / GDrive / Yandex）→ 统一为顶层 `ncReadResp(r)`，**表达式逐字节照搬**，属纯提取、零行为变更。
  - ⚠ 收尾时踩了一个小坑：helper 体内也含同一字面量，直接 `replace_all` 会**自我递归**；正确做法是按 `content:` / `content =` 前缀分两次替换，再把「表达式只剩 1 处」写成反向断言。
- **H6 云端 JSON 解析加固**：审计只举了 GDrive 两处，逐条复查后**实际是 10 处**（Gist×4 / Dropbox / OneDrive / GDrive×3 / Yandex）。新增顶层 `ncSafeJsonParse(text, fallback)`：无 fallback 时抛出**可读错误**（「服务器返回内容不是合法 JSON（可能被网关拦截或授权已失效）」），传 fallback 时回退默认值。这些调用点原本都包在 `try/catch → { ok:false, msg:e.message }` 里，只是用户会看到 `Unexpected token < in JSON at position 0` 这种无从下手的报错。

**🩺 关键静默失败补日志（H3，5 处）**
- 广告选择器计数、云同步失败状态落盘、云同步失败提示发送、云同步成功状态落盘、B站 `player/v2` 响应改写。
- 全部走 `dbg()`（`window.__NC_DEBUG` 开关），正常运行零输出、零开销。选这 5 处的标准是「失败后用户完全无感且后果有语义」。

**❌ H4「console 噪声收敛」经核实后撤销**
- 审计称「32 处 `console.*` 无守卫，少数在正常流程可命中」，并点名 L1820 / L8245。**逐条扫描 45 处 `console.*` 后结论是：全部位于 `catch` 块内（错误上报，应当保留），或位于显式调试函数 `window.__NC_SEL_DEBUG()` 内（调用它本身就是调试动作）。** L1820 在「modal 未挂载」失败分支且紧邻 `zkAlert`（用户已被告知），L8245 明确在 catch 内。
- 按 PLAN 自己写的规则「catch 内 `console.error` 保留」，本项**无合法整改目标**，故不做 —— 记录在此以免下轮重复怀疑。

**❌ P3「ncAllVideos 空结果绕过缓存」经回归后回滚**
- 原判断：守卫 `if (NC_VIDEO_CACHE.list.length && now - t < 600)` 在无视频页恒不成立 → 每次调用都全量扫 DOM，「正是缓存要防的事」。
- 实际动手简化成「只看时间戳」后，`verify_v110_video_speed_ui.js` 的 **R5b 立即报红**（插入 `<video>` 后悬浮球未脱离待机）。根因：**`list.length` 不是疏忽，而是刻意的「不缓存负面结果」** —— 页面初始无视频、稍后由 SPA / 懒加载插入 `<video>` 的场景下，缓存空结果会让悬浮球延迟最长 600ms 才出现。缓存存在的意义本来就是给「确认有视频」的滑块拖动路径加速。
- 已回滚，并在新增守卫里加 **A11 反向断言**把它钉死，防止以后又被「顺手优化」掉。

**🧪 回归基建修补（本轮最值得记的一条）**
- 发现 **21 个守卫脚本硬编码主脚本路径、不读 `NC_SCRIPT` 环境变量**。后果：变异测试写出的 `__mut.js` **永远不会被这些守卫读到**，它们一直在对**干净源码**做断言 → 恒绿，等于没有防线。（自己踩到时表现得很迷惑：变异明明落盘了、`from` 也确实命中，S7/S8 却仍然 ✅。）
- 现已全部接入 `NC_SCRIPT` 覆盖，整套 37 个守卫**真正可变异测试**。
- 新增 `verify_v120_cleanup.js`（27 项）：覆盖本版全部改动，含静态反向断言 + 运行期行为测试（用大括号配平从源码里抽出 `ncReadResp` / `ncSafeJsonParse` 直接跑，避开脆弱的块注释正则）。
- 断言计数时注意：`ncReadResp(r)` 的**函数声明本身**也含该字样，计数须用后行断言 `(?<!function )` 排除定义式。

**✅ 验证**
- 全量回归 **37 个 verify 脚本 / 997 项断言 / 失败 0 / EXIT=0**（含口径守卫 `verify_doc_consistency.js` 25 项）
- **14 组变异测试全部被捕获**，其中 3 组为跨守卫（验证 b4 的 S7/S8 与 legal_gate 的 F 反向断言确实会红）

### v1.1.0（2026-09-15）

功能增删评审（REVIEW_feature_scope.md）落地版本：**修掉死功能与不实宣传、收敛冗余开关、新增站点级覆盖与选择器自救通道**，并把配置迁移从「魔法数时间戳」换成语义化版本链。

**修正 / 收敛**
- **A1 视频倍速（死功能）**：`initVideoSpeedControl()` 早已写好并接入启动列表，唯独缺面板控件 → 用户永远改不了。本版补齐 UI，并在后续追加中把固定档 `select` 升级为 **0.1x~16x 滑块（1x 居中）+ 可拖动悬浮球**。
- **A2 内容屏蔽 10 开关 → 1 总开关**：十个按站开关共用同一份名单，先收敛为 `contentBlock` + 生效站点多选，随后（见「同版追加」）进一步把多选也去掉 —— 只剩 `contentBlock` 一个布尔开关，站点例外改由每个开关行通用的「仅本站」覆盖承担。
- **A3 被动扫描三态**：`passiveGlobal` 并入 `kgpingbis`（关闭 / 仅已知站点 / 全站），消除两条说明自相矛盾。
- **A5 Roadmap 清理**：移除 3 项已交付条目，「更多护眼预设色」收窄为补 3 色。
- **A6 验证码模块冻结扩张**：显式标记为冻结，不再新增引擎 / 站点规则，并加回归断言锁住开关数不再增长。

**新增**
- **B2 站点级功能覆盖 `siteOverrides`**：把暗黑那套「按站点让行 / 强制接管」泛化为通用机制，面板每个布尔开关行右侧新增「仅本站」按钮 —— 把粗粒度「整站暂停」细化为「按功能按站点」。
- **B3 规则选择器外置 `customSelectors`**：站点改版导致内置选择器失效时，用户可自行补充选择器（分号或换行分隔），无需等作者发版。
- **B4 配置 schema 版本 + 迁移链**：`CONFIG_TIME` 魔法数 → `configVersion` + `MIGRATIONS`，每条迁移带 `deprecateAt`，到期由回归断言强制清理。
- **B5 护眼时间表**：按起止时间自动开关护眼模式，支持跨午夜，每分钟检查一次。
- **B8 「宣传 ↔ 实现」一致性断言**：双向挡住「README 宣传但面板没有」与「面板有开关但代码没读」。

> 说明：评审表把 A4（`scopeWhitelist` 合并为互斥模式）排在 v1.2，但本版在「同版追加」里已把它一并落地 —— 站点级最终收敛为「一个模式单选 + 一份名单」，见下方「名单管理结构性收敛」。
> 本版同样把评审表排在 v2.0 的 **B6**（统计汇总）提前落地 —— 见下方「同版追加」里的「关于」页数据看板。
> 本版还顺手把 **B7** 一并做掉：版本史从 README 抽出为**独立的 [CHANGELOG.md](CHANGELOG.md)**（即本文件），README 只保留最近两版的用户向摘要。

**同版追加（反馈驱动 · 逐条闭环）**

- **视频倍速 UI 重做**：固定档下拉 → **0.1x~16x 滑块横条**（0~100 分段指数刻度，1x 精确落在正中，两端各自等比：左半 0.1x→1x、右半 1x→16x）+ 右侧「1x」一键复位（指数刻度下想手动拖回正中很难拖准）。拖动即时写 `playbackRate`，松手才落盘。
- **视频倍速悬浮球**（新开关 `videoSpeedFloat`，默认关）：自动识别本页是否在播放视频，有则在页面角落生成**可拖动**小球，点开可调倍速 / 切静默播放 / 恢复 1x；位置用独立 GM key 记忆（不污染 `allconfig`）。**检测穿透 shadow DOM** —— B站等自研播放器把 `<video>` 放在影子根里，`document.querySelector('video')` 返回 null，这正是「开了悬浮球却看不到」的根因；同时排除脚本自身 UI 里的 `<video>`（帮助弹层 / 关于列表会渲染 `<video>` 字样），否则无视频页面会被误判为有视频。
- **内容屏蔽归位**：⑧ 内容屏蔽（关键词 / 网址）整节从「净化增强」迁到**「名单管理」**，与该页③内容级名单同框 —— 此前开关与名单分居两处，用户按直觉去名单管理找开关会扑空。
- **名单管理结构性收敛（A4 提前落地 + A2 收尾）**：这是本版最后一轮、也是动得最深的一轮。原先「名单管理」里有 **6 份表单 + 4 个总开关**，其中站点级那一对是**方向相反的两份名单 + 两个开关**（「暂停名单」= 别在这些站跑 /「仅在名单内网站运行」= 只在这些站跑），开关还分居两个分类。现收敛为：
  - **站点级**：`siteScopeMode`（全部站点 / 仅名单内生效 / 名单内不生效）+ **一份** `siteScopeList`，同一张卡里选模式、编名单；
  - **内容级**：内容屏蔽只剩 `contentBlock` **一个布尔开关**，`contentBlockScope`（生效站点多选）删除 —— 站点例外统一交给每个开关行右侧的「仅本站」按钮（`siteOverrides`），与全站暂停各司其职；
  - 净结果：名单 **6 份 → 5 份**（`listSections` 实测 5 个 key，见 `verify_pause_merge.js` S10 / I4），面板里 `{ k: 'xxx' }` 形态的开关条目 **73 个**、`DEFAULT_CONFIG` 布尔叶子 **64 个**。
  - **不做配置迁移**：合并后的旧字段（`whiteurl` / `scopeWhitelist` / `perfWhitelist` / `scriptBlacklist` / `scriptBlacklistEnabled` / `contentBlockScope`）与其迁移代码**整体删除**，`verify_pause_merge.js` 逐条断言「源码中已零引用」。
  - 同步维护：急救面板解封动作改为**按当前模式决定方向**（`only` → 把本站加入名单 / `except` → 把本站移出名单）、状态卡把两行口径并成一行「站点级生效范围」、菜单「🚫 只暂停当前网站」现在会**连带把模式切到「名单内不生效」**（原先只加名单不改模式，等于点了没反应）。
- **修复一处真实 CSS 破损**：`.zk-set-select,.zk-set-text{padding:8px 12px;` 未闭合，把其后 `.zk-set-sites` / `.zk-set-site` 两条规则及 select 自身的 border/radius/max-width 全吞进同一声明块，浏览器按错误恢复**整段丢弃** → 面板下拉/输入框没有边框、没有统一宽度，这是「菜单各项对不齐」的直接元凶之一。
- **对齐全量收敛**：① 面板右列控件固定宽 + 行尾留 68px 固定「仅本站」通道（布尔行放真按钮、非布尔行放等宽空槽）→ 所有行控件右边界落在同一条竖线上；② 两个自定义面板（划词搜索 / 云同步）表单标签改为**固定 132px 左对齐列** + 控件固定 320px 列，长标签不再把控件推到不同起点；③ 侧栏界面语言选择器由原生箭头改为**自绘箭头**暗色胶囊（原先系统浅灰三角在深色侧栏上很割裂）。
- **帮助弹层 HTML 转义（安全 + 排版双修）**：HELP 文案里会写 `<video>`、`<div.serp-item>` 这类技术写法，未转义直接进 `innerHTML` 会被解析成**真实的空 `<video>` 元素**（约 300×150），并把紧随其后的整段说明吞成它的 fallback 内容 —— 表现就是「点开帮助后一大片空白 + 排版错乱」。现 `openHelp()` 与「关于」功能索引统一走 `escHtml`。
- **「生效站点」竖排（排版错乱）根因修复**：这类行的说明列宽走 `flex:1`（展开为 `flex:1 1 0%`，**basis 为 0**，靠 grow 抢空间），而站点点选组（`.zk-set-sites`）的 basis 是 max-content≈570px —— 同排时剩余空间被点选组吃光，说明列被压成 **0 宽**，中文于是逐字换行成竖排（「生」「效」「站」「点」各占一行）。修法：该类行加 `zk-set-row-sites` 标记类，CSS 改为「说明在上、选项独占下一行」。已用 Chrome headless 实测：修复前 `info w=0` → 修复后 `w=595`。（同版最后一轮的「名单管理结构性收敛」进一步把站点点选控件**整族删除** —— `contentBlockScope` 不再存在，这条修复改由反向断言「sites 控件族已彻底移除」锁住。）
- **B6 「关于」页数据看板（统计汇总落地）**：在「关于」页**最上方**腾出一整块看板，把拦截数据可视化。四张关键数字卡（累计拦截 / 今日拦截 / 节省时间估算 / 覆盖站点）+ **扇形图**（按拦截来源四维度：网络请求 / 样式规则 / 视频贴片 / 脚本注入，含圆心总数与带百分比的图例）+ **折线柱状趋势图**（近 7 / 30 / 90 天可切换，横轴日期、纵轴自适应刻度）。
  - **数据层重做**：原先 `STATS` 里 `css` 与 `skippedAds` **对同一次拦截各加一遍**（重复计数），`dom` 只被签到功能写过（语义完全错位）—— 本版统一收敛到**唯一计数入口** `ncBumpStats(n, kind)`，四处（`STATS` / `totalBlocked` / `siteBlocked` / 按天序列）一次分发；`STATS` 收窄为 `{ skippedAds, byKind }`。
  - **按天序列**：新增独立 GM key `adc_stats_daily_v1`（不污染两个旧的扁平计数 key），**90 天滚动保留**，写入路径与启动路径都会裁掉超期键、非法日期键（如 `2026-02-31`）与 `n` 非数字的脏记录。
  - **节省时间口径**：取 **3.5 秒/条** —— 业界 attention residue 研究常引 2~4 秒区间（关一个广告的发现→移动→点击→关闭→转回注意力，部分还带无法跳过的倒计时），取偏保守值。面板**明确标注「估算值」并给出区间出处**，不假装是精确测量。
  - **纯内联 SVG 自绘**：单文件脚本不能引外部图表库，扇形用 `path` + `A` 弧指令、折线用 `polyline` + `viewBox` 自适应宽度，风格与暗色面板统一（浅蓝渐变卡）。
  - **两种边界态都有话术**：初次使用（无任何数据）显示「等待数据填充」+ 引导说明，并**不出空扇形 / 空折线**；`adStats` 关闭时给降级提示而非空白或报错。
  - **切换天数只重绘看板**：天数按钮只绑定在看板 host 内、复用同一节点重写 `innerHTML`，**不重建整个「关于」页**（功能索引 82 项与滚动位置都不受影响）。
- **新增回归** `verify_b6_stats_dashboard.js`（118 项）：静态 S1~S44 锁数据层 key / 四维度 / 旧字段**彻底移除** / 看板挂载点在简介之上 / 空态与关闭态话术 / i18n 与 HELP 对齐；运行时 R1~R8 覆盖空态、有数据态（4 卡 + 4 扇区 + 圆心两行 + 图例百分比 + 折线 + 默认近 7 天）、节省时间换算（1200×3.5s → 「1 小时 10 分」）、90 天滚动与脏键裁剪、跨天补零不画崩、天数切换幂等、关闭降级，以及**数据层白盒契约**（`ncBumpStats` 三处同步 / 维度归类 / 非法 kind 兜底 / 非正数忽略 / 序列补 0 / 写入路径裁剪）。
- **新增回归** `verify_v110_video_speed_ui.js`（41 项）：滑块映射/复位、悬浮球生成与待机态、shadow DOM 穿透识别、**自家 UI `<video>` 排除**、帮助弹层转义，以及「净化增强已无 contentBlock」「sites 点选控件整族已移除」「`contentBlockScope` 已彻底删除」等**反向**断言（含变异测试）。
- **新增回归** `verify_pause_merge.js`（59 项）与 `verify_earlyexit_panel.js`（59 项）：前者锁「一个模式 + 一份名单」的静态结构（旧字段零引用、5 份表单、sites 控件族消失）与三态闸门的运行时行为；后者锁早退站点上「控制面板 / 急救面板」仍可用，含 `only` 模式放行内置已知站点、以及**老配置残留键不再触发早退**的反向场景。

- 全量回归 **36 个 verify 脚本 / 968 项断言 / 失败 0 / EXIT=0**（含口径守卫 `verify_doc_consistency.js` 25 项）

### v1.0.10（2026-09-14）

全项目体检后的清整版 —— 死代码、重复实现、死声明、收口缺口一次清干净，并把一个「写了却从未被调用」的校验函数接回正轨。**无功能增删**，行为保持。

**🧹 死代码与重复实现清理**

- 删除 4 个从未被引用的函数：`currentCloudProviderName`（云服务商名助手）、`ssSaveEngines` / `ssSaveTheme` / `ssSaveTrans`（划词面板旧封装残留 —— 面板实际走 `cfg.selSearchXxx = …; persist()` 就地写）
- **HTML 转义助手唯一化**：原先全脚本有 **2 份 `escHtml` + 3 份 `escAttr` + 1 份 `escapeHtml`**，且覆盖率不一致 —— 云同步那份 `escHtml` **不转引号**，一旦被用在 HTML 属性上下文就会造成属性注入。现收敛为顶层唯一实现（覆盖 `& < > " '` 五个字符），并保留 `escAttr` / `escapeHtml` 两个语义别名，调用点写法完全不变、行为更安全
- 微博视频下载按钮的链接由 `innerHTML` 字符串拼接改为 `a.href` DOM 赋值 —— `tech.src` 是**页面数据**，不转义就拼进 HTML 等于把页面数据当代码执行

**🔗 变废为宝：引擎条目校验接回导入路径**

- `sanitizeEngine()` 此前写在 `initSelectionSearch()` **内部**（局部作用域），而配置导入路径在模块外 —— 够不到，于是它**从未被调用过**
- 现提到顶层并新增 `ncNormalizeImportedConfig()`，在**文件导入 / 云端自动下载 / 云端恢复**三处接线，补齐这道一直缺失的防线（`deepMerge` 对数组是「整体覆盖」语义，`selSearchEngines` 的内容此前完全不校验）
- 校验口径刻意**只要求 `id`、不强制 `name`** —— 面板「➕ 添加」是先生成 id 再让用户慢慢填名字；若强制 name 非空，用户刚加的空名引擎会在导入 / 恢复后被静默删掉

**⏱ 定时器收口：`setTimeout` 纳入统一管理**

- 此前只有 `setInterval` 被收口（pagehide 统一清理），`setTimeout` 不在管理内 —— 行为不对称：页面被 bfcache 缓存再恢复时，陈旧的一次性定时器仍可能触发
- 现新增 `ncTimeout` / `_ncTimeouts`，与 `ncInterval` 同款：同 id 去重、pagehide 统一清理、集中可观测；一次性定时器**自然触发后自我注销**，避免句柄表随 toast 这类高频调用无界增长
- ⚠ 实现要点：管理器**整体前移到脚本顶部**。shadow 手法（`const setTimeout = ncTimeout`）要求「先执行 shadow 再调用」，而文件里存在**顶层立即执行**的 `setTimeout`，原地加会踩 TDZ 直接崩。配置落盘的 400ms 防抖虽也走 `ncTimeout`，但页面隐藏时「阶段 6c」的 `_flushBeforeHide` 会直接 `flushConfig()` 强制落盘，**不丢配置**

**🔑 GreasyFork 元数据合规**

- 删除 `@match file:///*`（脚本无任何本地文件功能，自述是「本地调试用」，属 GF 代码规则里最易被要求删除的一类）
- **保留 `@match *://*/*`**：它不是冗余 —— `yandex.com` 支持与「仅在名单内网站运行」的早退兜底都依赖它
- 删除 2 条死 `@connect`：`baiducontent.com` / `zhihu.com`（全脚本无请求目标；`zhihu.com` 只用于 `inHost` 页面匹配）
- 补 `@match *://*.yandex.com/*`，让 README「内置站点」与实现对齐

**🌐 i18n 补齐**

- 补 `item.t.captchaYunmaDev`：该字段原先只有 `item.d` 没有 `item.t`，导致「云码开发者标识」的**标题**在 en / 繁中下回落简中（同分组其他 10 项都有翻译）

**🐛 其它修复**

- 2 处调试日志加守卫（`[openCloudBackupManager] mounted …`、自动同步跳过日志），改为仅在 `?ncdebug` 下输出
- 5 处关键路径的空 `catch` 补 `dbg()`：配置历史写入、云同步时间戳回写、使用条款同意状态落盘、暗黑归属保存、通用存储写入 —— 这些静默失败会直接表现为功能失效（回滚不可用 / 每次进页面重复征询条款）
- 「20+ 站点」文案改为确定数并与 `@match` 条数对齐；新增「声称数 == 实际 `@match` 条数」的性质断言，以后忘改文案回归会变红

**✅ 验证**

- 全量回归 **27 个 verify 脚本 / 673 项断言 / 失败 0 / EXIT=0**
- 新增 `verify_v1010_hygiene.js`（**33 项**）：A 元数据合规 / B i18n 补齐 / C 死代码清除 / D 校验接线 / E 转义唯一化 / F 定时器收口（含「shadow 必须先于首次调用」的位置断言）/ G 版本双同步
- 新增 `verify_doc_consistency.js`（**17 项**）：把「脚本 / README / UPDATE_NOTES / GREASYFORK_INFO」四处的**版本、发布日期、体积、计数**口径固化成断言。背景就是本版收尾时发现 README 页脚还写着「当前版本：v1.0.8」「最后更新：2026-09-11」，而同一份文档的徽章与更新日志已是 v1.0.10 —— 口径漂移此前没有任何断言兜着，能一直烂下去
- **变异测试 6 处**（还原 `file:///*`、改错站点数、加回死函数、恢复强制 name、注释掉 shadow、加回局部 `escAttr`）→ 断言全部变红

---

### v1.0.9（2026-09-12）

迁移提示代码层整体移除 + 全量排查收尾 —— 把 v1.0.8 的「名单整合迁移说明」过渡逻辑从源码里彻底清掉，并按模块 / UI / 源码 / 文本 / 性能 / BUG 六维度再过一轮。

**🧹 迁移说明代码层删除（v1.0.8 承诺的过渡期满收回）**

- 「净化增强 / 验证码识别 / 性能与高级」三处的黄色迁移说明卡 + 「前往名单管理 →」跳转按钮 + 右侧 ✕，**全部从代码里删掉**，新老用户都不再显示
- 配套删除：老用户身份快照（`ncHadOldLayout` / `ncSnapshotOldLayout`）、生命周期函数族（`ncJumpNoteShouldShow` / `MarkShown` / `Dismiss` / `ncIsOldUser`）、独立状态 key（`ncJumpNoteState`）、`buildGroupNote()` 渲染函数、相关 click 处理器与分类激活计数、4 组 CSS（`.zk-set-section-note` / `.zk-set-navline` / `.nc-jump-x` / `.nc-nav-link` / `.zk-set-note-bar` / `.zk-set-note-spacer` / `.nc-jump-btn`）
- 上一版藏在 `captcha` 分组的「免责声明」原本因与迁移 `note` 字段同名被覆写、从未真正渲染；现改为并入 `captchaEnabled` 的描述并补完整 zh-CN / en 双语（zh-TW 由运行时 s2t 自动转繁）
- 列表分类（`lists`）的冗余分组说明 `note` 一并删掉（信息已分散在各 listSection 的 `desc` 里，没必要留半截死字段）

**🔍 全量排查（六维度）**

- **模块边界**：所有迁移相关导出 / 状态 / 渲染分支均已无引用；`cats.forEach` 分类激活处收尾简化（不再留空 `if` 块）
- **UI 残留**：无迁移相关 CSS / DOM 属性残留；9 个分类分组结构完整
- **源码**：所有定时器走统一 `ncInterval` 收口（pagehide 全局清理）；所有 MutationObserver 走 `ncObserve`
- **文本**：i18n 词条 + 数据 fallback 双轨一致；免责声明双语补齐；`item.d.captchaEnabled` 字典更新（zh-CN 138 字 → 200 字、en 83 字 → 173 字）
- **性能**：删除 ≈1KB 死代码与 8 条 CSS 选择器；DOM 渲染分支数下降
- **BUG 修复**：修复 v1.0.8 引入的 captcha 免责声明因对象覆盖导致永不显示的潜在 BUG

**✅ 验证**

- 全量回归 **25 个 verify 脚本 / 623 项断言 / 失败 0 / EXIT=0**
- `verify_pause_merge.js` S9–S11c 新增 7 条断言：明确断言「无迁移说明残留」（note 对象 / 跳转入口 / 卡片 / 导航 CSS / click 处理器 / 生命周期函数 / 状态 key / 常量）
- 变异测试确认新断言非恒真（任意删除 → 立即变红）

---

### v1.0.8（2026-09-11）

名单集中管理 + 批量导入 —— 把散落在各分类里的白 / 黑名单收拢成独立入口，并让「一次添加很多条」成为一等公民。

**📋 新增「名单管理」分类（方案 C：全量整合）**

- 原先分散在「净化增强 / 验证码识别 / 性能与高级」三个分类里的 6 份名单表单，统一收拢到新的**顶层分类「📋 名单管理」**：
  - 站点级：`暂停名单`（whiteurl）、`仅在名单内网站运行`（perfWhitelist）
  - 验证码级：`验证码白名单`（captchaWhitelist）、`验证码黑名单`（captchaBlacklist）
  - 内容级：`屏蔽网址`（pingbiurl）、`屏蔽关键词`（pingbikw）
- 原分类不删功能、不清空状态，仅在原位保留一个 **「前往名单管理 →」跳转按钮**，老用户原有使用路径不断裂
- **总开关默认关闭**：暂停名单统一为「总开关为开 + 命中名单」才生效（与脚本黑名单合并后的语义一致），升级后行为与升级前**完全一致**，不会突然把银行站注入脚本、也不会让常用站突然失效
- **消除命名二义**：原 `perfWhitelist` 也带「白名单」二字，和暂停名单混在一起无法区分；现改名为「仅在名单内网站运行」，并在开关标签层清理所有 «白名单» 歧义命名

**📥 名单批量导入（6 份名单全部支持）**

- **文件导入**：支持选择 `.txt` / `.csv` / `.tsv`，或直接把文件**拖进文本框**；2MB 上限，UTF-8 读取（编码异常时给出"另存为 UTF-8"的引导）
- **多行粘贴**：一个输入框吃下「一行一个」「逗号 / 分号 / Tab 分隔」多种格式，也可一键**读取系统剪贴板**（浏览器拒绝授权时降级为提示手动 Ctrl+V）
- **自动归一化（域名类）**：`https://www.icbc.com.cn/path?x=1` → `icbc.com.cn`，自动去协议 / 路径 / 查询串 / 端口 / `www.` / 通配符
- **CSV 表格模式**：当超过 60% 的行含多列时，判定为表格，自动**跳过表头行**（`url` / 网址 / 链接 / 关键词等常见表头词）并**只取第一列**，避免把备注列也导进去
- **智能分隔**：含 `://` 的行不按逗号拆（URL 里的逗号不会被误切）；`#` 开头的行视为注释跳过
- **实时预览**：边粘贴边显示「已识别 N 条（M 条已在名单中 / K 条已归一化 / 已跳过表头行）」
- **聚合式确认**：过短条目、以及可能让站点完全失效的「致命条目」，各只弹**一次**汇总确认（而非每条弹一次），并提供解封出口
- **安全底线**：< 2 字的关键词直接硬拦并如实上报忽略条数；单份名单 999 条上限（超出截断并告知）
- **结果可撤销**：导入完成提示条 5 秒内可点「撤销」精确回滚本次导入（含重复跳过、过短忽略等的完整说明）

**ℹ️ 「关于」固定排在左栏最末**

- 「关于」是收尾用的信息类分组（版本号 / 隐私声明 / 免责声明 / 问题反馈），不属于功能分类序列，现**固定钉在左栏最下方**，且**不参与拖拽重排**（拖拽项被置为不可拖 + 悬停给出「固定在最下方」说明）
- **顺带修掉一个真实 bug**：老用户此前已拖拽保存过菜单顺序，升级后新增的「名单管理」原会被 append 到末尾，把「关于」挤到倒数第二（左栏变成 `…cloud > 关于 > 名单管理`）；现改为「新分类插回它在自然顺序里的位置」，「关于」始终收尾

**🐛 修复**

- **暂停名单迁移污染配置历史**：全新用户（无任何可迁移对象）首次启动时，迁移逻辑仍会无条件写配置并落一条历史快照，导致用户看到莫名其妙的「配置已修改」记录；现改为「无迁移对象则直接跳过、不写配置」

---

### v1.0.7（2026-09-11）

稳定性与体验大扫除 —— 按「代码 / 文案 / UI / 交互」四维度全量排查，修正 37 项。

**稳定性**

- 云同步「上传 / 下载 / 测试连接」三按钮：补齐防连点、`try/catch` 异常兜底（不再卡死在「正在上传…」）
- 云备份管理弹窗的导入 / 下载 / 删除 / 备份按钮同样补齐防连点
- 列表编辑（白名单 / 引擎 / 站点等）：增加数据越界校验，避免快速操作误删相邻条目
- 划词翻译按钮加防连点锁，慢网络下不再叠加多张结果卡
- 修复暗黑模式系统主题监听**重复注册**导致的内存泄漏
- 修复站点图标在 CSP 严格网站（GitHub 等）加载失败：改走跨域请求通道
- **修复「误压暗标记无法撤销」**：扫描标记改为按规则版本取值，脚本更新后旧标记可被自动复检撤销
- 修正暗黑模式「让行」范围：精修站点不受影响（百度首页中间白盒修复不回退），非精修站点保留搜索框容器级让行

**暗黑模式观感**

- 修复非精修站点上划词工具条、翻译结果卡被整页反色成「负片」的问题
- 修复新手引导页在整页反色时花屏、设置面板标题栏在暗黑站点上出现刺眼白横带
- 收紧图片二次反转规则：单色线条图标不再被反成亮色

**文案与引导**

- 引导页标题更正为「全网净化大师 NetClean」，功能卡名称与设置面板分类逐一对齐
- 识别失败、云备份打开失败等提示改为说人话，不再出现 `file://` / CSP / Console 等技术术语
- 统一术语口径：暗黑模式 / 干净复制 / 云端配置同步
- 油猴菜单去掉 `【】` 方括号噪音，并新增「⏸ 暂停 / 恢复」快捷入口（不必再进面板）
- 视频下载站点「删除」「恢复默认」补齐二次确认

**无障碍与移动端**

- 按钮补齐键盘焦点态（`:focus-visible`），验证码浮球与划词工具条可键盘操作（Tab + Enter/Space）
- 移动端适配刘海屏 / 底部手势条安全区（`env(safe-area-inset-*)`）

**产品完整度（面向大众的查漏补缺）**

- **启动流程加幂等守卫**：引导页「同意」与老用户直通两条路径重复触发时，不再重复注册菜单 / 重复初始化监听器
- **暂停与恢复行为统一**：快捷键、油猴菜单、设置面板三条入口行为一致；暂停后顶部常驻角标（可点击恢复），不再几秒后消失让人以为"一直在拦广告"
- **暂停文案修正**：由误导性的「刷新页面后生效」改为「已暂停，刷新页面后自动恢复」（该状态本就是内存态、刷新即恢复）
- 新增油猴菜单「🚫 暂停 / 恢复本站」：一键把当前站点加入暂停名单，不必再进面板手输域名
- 油猴菜单排序优化：高频的「控制面板 / 暂停恢复」前置，急救入口不再霸占第一位
- **云码平台开发者凭证改为用户自填**：移除源码中的硬编码标识，面板新增填写项与获取指引（可选、留空不影响识别）
- **云同步失败不再静默**：自动同步连续失败会提示一次，面板显示「上次同步：成功 / 失败（原因）」；自动下载加了覆盖保护，本机新改动不会被云端旧数据冲掉
- 暗黑模式从「性能与高级」归位到「净化增强」与护眼模式同框（显示类功能聚拢，更好找）
- 「关于」页新增产品简介区块（能做什么 / 不做收集 / 出问题了怎么办 / 反馈渠道）
- 网络请求补漏：4 处跨域请求补上超时与超时回调，弱网下不再永久卡住
- 帮助文档：清理残留的错误版本号，补云同步、视频平台广告过滤（YouTube / 优酷 / 腾讯）等条目说明

**本轮补充（同日实施，版本号仍保持 v1.0.7）**

- **新手引导门控改造**：引导页「取消」改为「暂不使用」并说明"刷新后可重新查看"；点「同意」会写入**版本号 + 免责声明指纹**，此后仅在条款正文实质变化时才重新征询，不再每次开新会话反复弹窗打扰
- **配置历史与回滚**：本地保留最近 8 份配置快照，「配置同步」页新增「🕘 配置历史」，可一键回滚到任意快照（回滚前自动把当前版本压入历史，操作可逆）
- **删除可撤销**：删除名单条目 / 清空黑名单后，提示条 5 秒内可点「撤销」找回，误删不再不可逆
- **拦截计数角标**：右下角常驻小盾牌 + 实时拦截数（默认关闭，可在「统计与显示」开启）；点角标查看「本次访问 / 累计拦截 / 当前站点」明细并直达设置，首次拦截时提示一次
- **提示体系统一**：验证码模块的顶部提示统一走全局提示样式（不再自带一套），并按**串行队列**逐条播放（连续操作不再互相覆盖）；与底部轻提示分容器，互不抢占
- **修复早退站点打不开设置面板（P0）**：白名单域名 / 脚本黑名单站点 / 「仅白名单域名启用」三种情形下，点油猴菜单「控制面板」会抛 `ReferenceError: Cannot access 'HELP' before initialization`。根因是启动早退闸直接 `return`，跳过了闸门之后所有顶层声明的初始化；已改为"置标记 + 文件末尾统一早退"
- 「关于」页外链更新：GreasyFork 指向脚本反馈区，并新增 GitHub Issues 问题反馈入口
- **油猴菜单文案重做（可读性大修）**：
  - **补齐 emoji 变体选择符**：`⚙` `⏸` `▶` 默认是"文本呈现"，在部分字体下会被渲染成 `○` `II` `▷`，菜单里几乎认不出；现已全部补 `U+FE0F`，并同步修正面板标题、页面注入入口、顶部胶囊、轻提示、面板按钮等所有展示位
  - **菜单名随状态刷新**：未暂停时显示「⏸️ 暂停全部网站净化」，已暂停时自动变成「▶️ 恢复全部网站净化」，**菜单同时充当状态指示器**，不再需要猜"现在到底是暂停还是运行"、也不再需要预判"点下去会发生什么"
  - **消灭"孪生菜单"**：原「暂停 / 恢复全网净化」与「暂停 / 恢复本站」前 8 字完全相同、差异词在末尾，是最小差异对却风险不同（一个影响全部网站），极易点错；现改为「⏸️ 暂停全部网站净化」/「🚫 只暂停当前网站」，差异词前置
  - **暗黑归属第三态可见**：该项是「自动 → 交给网站 → 脚本接管 → 自动」三态循环，旧文案只写了两个状态，导致「恢复自动判断」这一态在菜单里无处可见；现三态分别命名为「🌙 暗黑模式：交给网站自理 / 改由脚本接管 / 恢复自动判断」
  - **急救入口更直白**：「🧹 状态 / 恢复」更名为「🔍 本页为什么没净化？」，让用户一眼明白这是排查入口而非开关；帮助文档与确认弹窗里的旧菜单名同步更新
  - **兼容性兜底**：优先用 Tampermonkey 5.0+ 的 `options.id` 原地改名（不改变菜单顺序）；不支持时回退「注销 + 重注册」；两者都不支持时保持首次文案且绝不重复注册（已补 `@grant GM_unregisterMenuCommand`）

### v1.0.6（2026-09-10）

跨域白名单拉网补齐 —— 修复「云端配置管理点任何按钮都报网络请求失败」及同类问题。

- **根因延续**：与 v1.0.5 划词翻译事故同根——新版 Tampermonkey（Chrome 152 / MV3）对 `@connect` 未声明域名静默拦截（老版本只弹一次授权框，升级后授权状态被洗掉）
- **拉网排查全部 20 个跨域请求点**，补齐 7 个缺失域名：
  - 云同步：`jianguoyun.com`（坚果云）/ `github.com`（Gist）/ `dropboxapi.com`（Dropbox）/ `microsoft.com`（OneDrive）/ `yandex.net`（Yandex Disk）
  - 验证码：`jfbym.com`（云码）/ `like996.icu`（精准引擎）
- **错误文案区分**：7 处云同步请求的 onerror 现在区分「服务器无响应（跨域授权被拒/断网/地址错）」与「HTTP 状态码」，排查方向不再混淆
- 若仍遇"网络请求失败"，请检查：`chrome://extensions/` → Tampermonkey → 详情 → 网站访问权限 =「在所有网站上」；TM 设置 → 安全 → @connect 检查 =「询问」；自建 WebDAV 域名首次使用时在油猴弹窗中允许

### v1.0.5（2026-09-09）

划词翻译大修 + 全量代码复盘。起因：用户划「售价」报「iciba 未收录 + Google 兜底网络错误」。

#### 🌐 翻译链路修复与增强
- **根因**：`@connect` 白名单缺 `dict.iciba.com` / `translate.googleapis.com`——新版 Tampermonkey（Chrome 152 / MV3）收紧跨域策略后请求被拦，iciba 失败又被吞成"未收录"，误导排查方向
- **补全翻译类 @connect**：dict.iciba.com / translate.googleapis.com / content-dictionaryextension-pa.googleapis.com / api.dictionaryapi.dev / api-free.deepl.com / api.mymemory.translated.net / www.googleapis.com（网盘同步）
- **新增 MyMemory 免费引擎**（免密钥、国内直连，实测「售价」→ Selling price 双向 0.99 匹配），进翻译引擎下拉框
- **Google / MyMemory 兜底竞速**：iciba 查不到（短语/未收录词）时两引擎同时发起、谁先返回用谁——国内 MyMemory 秒回，海外 Google 快，两端都不劣化；显式选择 google/mymemory 引擎时直连不代做主
- **兜底富卡片**（`renderTransRich`）：Google `dt=bd` 词典块（词性/词条/反向翻译）+ MyMemory 多译者候选（匹配度/来源）全量渲染，与 iciba 卡同信息密度，不再是干巴巴一行
- **错误不再混淆**：iciba/百度词典请求失败如实报"请求失败+原因"，与"词典未收录"彻底区分；百度词典 error_code 带 error_msg 上抛（如 54001 签名错误），配置错密钥能当场看到原因
- **未知引擎显式报错**：`translateWith` 遇到未知引擎 id 抛"未知翻译引擎"，不再静默当 Google 跑
- 有道老接口实测已死（302 要求签名）、LibreTranslate 公共实例强制要 key（403）、Edge 免费接口在用户网络不可达——均未采用

#### 🔍 全量复盘修复（子代理审查 16 项，落地 8 项）
- P0：`baiduDictLookup` 吞错误（密钥错被当"无词条"）
- P2：`ncForceDarkScan` 恒 false 死分支清理（语义澄清：精修站点有意参与扫描）
- P2：isWord 路径 iciba 失败静默 → 记入 dbg 日志
- P3：`history.pushState/replaceState` 补丁加幂等守卫（重复执行不再套娃）
- P3：验证码轮询 setInterval 带 id 注册（意外重复初始化不再叠加）
- 其余 2 项（ENGINE_NAMES/translateWith 缺 mymemory）在引擎扩展中已同步解决；设置面板 label 硬编码中文的 i18n 项留作后续（涉及面大，行为无影响）
- HELP 字典 `selTransEngine` 同步最新引擎列表 / 竞速逻辑 / @connect 说明 / MyMemory 额度

### v1.0.4（2026-09-09）

百度**首页**中央白底输入区 + 热搜框的精修补漏 —— 之前暗黑模式只覆盖了百度**搜索结果页**(`/s?*`)的卡片，**首页**(`baidu.com/`)专有的 chat 输入卡 / 文心胶囊 / 热搜 ul 还残留白底。

- **首页 chat 输入区** `.chat-input-background_3edHa` / `.san-card` / `.chat-input-wrapper .chat-input-container` / `.right-tools-wrapper` → 暗底 `#16213e`
- **「百度一下」按钮** `#chat-submit-button` → 暗底浅蓝（白底蓝字 → `#1a1a2e` 底 `#7eb8ff` 字）
- **经典搜索框** `#s_kw_wrap` / `.s_ipt_wr` / `#s_btn_wr` / `.s_btn`（备用入口）→ 同样压暗
- **热搜列表** `.s-hotsearch-content` / `.s-hotsearch-wrapper` / `#s-hotsearch-wrapper` / `.s-menu-container` → 暗底
- **文心助手胶囊** `.guide-bub_2c8ND` → 暗底浅蓝（保留蓝色语义）
- **scan 排除规则放宽**：之前的 `[class*="chat"]` 会把整个 chat 模块容器都跳过（导致中央白盒永远不会被压暗），改为只跳过真正承担输入职责的容器（`form` / `[id*="input"]` / `[id*="Input"]` / `textarea#chat-textarea`），容器本身（`.chat-input-background_3edHa` 等）现在能被 scan 兜底

### v1.0.3（2026-09-09）

暗黑模式"站点自带深色即让行"——按用户明确诉求实现的**简单可预期策略**。

- **遇到自带深色 / 已是暗色 → 脚本暗黑直接让行**，不再有"精修站点例外"。两套暗色（站点原生 + 脚本）同时存在时观感最差，现在按用户的意愿让给站点
- 新增自动检测（`ncSiteNativeDarkCapable()`）：判断 html 类名（`darkmode` / `dark-mode` / `theme-dark` / `night`）、`data-theme` 属性、`<meta name="color-scheme">` 与 `getComputedStyle` 的 `color-scheme` —— **排除本脚本自己的类**，避免自证循环
- 新增按站点手动名单 `darkSkipHosts`（让行）/ `darkForceHosts`（强制接管），存储在 `GM_setValue` 中
- 油猴菜单新增：`🌙 暗黑：本站「交给网站 / 脚本接管」切换` —— 一键循环 `让行 → 强制 → 自动`
- 让行时一次性 toast 提示，避免用户以为脚本失效
- 优先级：`darkForceHosts` > 让行判定 > `darkSkipHosts`

### v1.0.2（2026-09-09）

暗黑模式深度补漏 + 运行时自适应扫描兜底。

- **运行时残留亮块扫描**（`ncForceDarkScan`）：静态选择器覆盖不到站点运行时生成的未知容器（打不完的地鼠），遍历 DOM 找"体积够大 + 背景接近纯白"的块统一压暗
- 跳过脚本自身 UI（设置面板 / toast / 弹窗 / 护眼蒙版 / 划词条）和表单控件（避免误伤搜索框）
- 体积 / 透明度下限避开图标小按钮
- `MutationObserver` 监听 DOM 变化，400ms 防抖重扫

---

### v1.0.1（2026-09-09）

暗黑模式全站适配重构 —— **日趋完善**。

#### 🌗 暗黑模式：从「只在百度生效」到全站可用
- **根因**：旧实现只写了百度/Google/Bing 的选择器级 CSS，其余站点仅改 html/body 背景，深层容器自带白底深字纹丝不动
- **两级策略**：搜索引擎走精修配色；其余站点整页 `filter:invert+hue-rotate` 渲染级反色，深色字体自动翻浅色
- **多层定制補漏**（对照真实 DOM 逐步修正）：
  - `#wrapper_wrapper/#wrapper` 结构层白底 → 透明化
  - `#head` 内联 `background:rgb(255,255,255)` → 同级 `!important` 压制
  - 标题链接被百度两级 id + `!important` 规则压住 → 同特异性双 id 链反压；链接内 `em` 关键词保持暖橙
  - 首页组件消费 html 内联 `--sh-*` 变量（白底深字本体）→ 样式表 `!important` 覆盖变量取值
  - 首页顶部导航条 / 热榜卡片 / 底部栏统一暗色
  - 谷歌 15 张未打标的裸 `.MjjYud` 卡片补齐；链接改用 Google 官方暗色蓝 `#8ab4f8`
- **深色站点自动跳过**（`ncSiteAlreadyDark()`）避免把暗色站洗白，**仅作用于通用反色层**

#### 🐛 修复：暗黑 × 其他功能的冲突
- 谷歌白卡 bug：搜索美化 CSS 提前染暗页面 → `ncSiteAlreadyDark()` 误判跳过 → 类没加上卡片全失效。**现已改为精修站点固定走暗黑**，误跳过策略只保留给通用层
- 护眼蒙版越叠越暗：multiply 是乘法运算，暗底 × 强暖色会糊成一团。**新增 `ncLightenForDark()`** —— 暗黑模式下把预设暖色按 0.78 向白提亮、alpha 降至 ≤0.14，做到「只染色、不压暗」；混合方式仍保持 `multiply`（不引入反色）
- 暗黑切换后护眼蒙版不联动：**现在会即时刷新**护眼色

#### ✅ 验证
- `node --check` ✅ 0 错
- eyecare 12/12 + presets 11/11 + eyecolor 16/16 + e2e 32/32 + baidu_card 19/19 + search_renew 8/8 + settings 11/11 + dialog 11/11 + i18n 42/42 + 405 21/21
- 版本断言同步更新（verify_baidu_group_card_fix S10/S11 → 1.0.1）

---

### v1.0.0（2026-09-08）

#### 🎨 护眼模式（重大重构）
- 全新 multiply 暖色蒙版：全屏 `position:fixed` + `mix-blend-mode:multiply`，**视频绝不反色**
- 5 种预设昏黄系色板：羊皮纸黄 / 暖黄 / 米黄 / 淡橄榄绿 / 暖橙（参考 Kindle/Night Shift/f.lux 经典夜览配色）
- 护眼强度三档：柔和 (.16) / 标准 (.26) / 增强 (.38)
- 20-20-20 行为护眼：每 20 分钟 toast 提醒「远眺 20 英尺 20 秒」—— 独立开关
- **诚实护眼声明**：明确说明 multiply 不改变蓝光发射量；推荐 OS 级护眼模式（Windows Night Light / macOS Night Shift / f.lux）互补
- HELP 字典全部去「降蓝光 / 防蓝光 / 滤蓝光」夸大词，改为「视觉柔和 / 暖色蒙版」诚实描述

#### 🔧 命名规范化（baidu/bd 历史命名清理）
- `cfgBaidu()` → `getScriptCfg()`（51 处调用点 + alias 兜底）
- DOM 属性 `bd-ad-checked` / `bd-filtered` / `bd-url-done` → `nc-*`（6 处）
- 局部变量 `bd` → `dialogBody`（5 处 DOM body）/ `scriptCfg`（3 处配置别名）
- 三个色 helper 重命名 + 加 `nc` 前缀统一：`ncRgbToHex` / `ncHexToRgba` / `ncColorToRgba`
- 单字变量 `m`/`s`/`h`/`ov`/`el`/`bg` → `matchArr`/`inputStr`/`hexBody`/`existingOverlay`/`overlayEl`/`overlayBg`

#### 📦 油猴元数据规范化
- 4 处 `BIGOceana` → `bigoceans`（小写+复数，匹配实际 GitHub user）
- 删未使用 `// @grant unsafeWindow`（代码里 0 次使用）
- 删冗余 `// @connect *`（通配符语义模糊）
- `// @icon` → `// @icon64`（图本身就是 64x64）
- `@description` 精简：404 字 → 202 字（避免被脚本管理器截断）

#### 🆕 新增
- README.md（574 行）：完整功能介绍 + 隐私声明 + FAQ + 诚实护眼独立章节
- 截图展示占位（待发布时补图）
- Roadmap 章节（v1.1+ 计划）
- 开发与贡献章节（开发者向，含 verify 脚本说明）

#### 🐛 修复
- i18n 简繁切换后黑名单/白名单列表的回归 bug
- 验证码栏简→繁→简后变竖排的回归 bug
- 启动早退（inHost + perfWhitelist）的 stale closure 隐患

#### 🔄 重命名 & 文件结构
- 主脚本文件：`ad-blocker.user.js` → `netclean.user.js`
- 21 个 verify / helper 脚本硬编码路径同步（`const SCRIPT = '...'`）
- README 11 处 `ad-blocker` 引用全部统一为 `netclean`
- 内部 `passiveAdBlock()` / `cat.adblock` 等「adblock」术语保留（行业通用词，非产品命名）

#### ✅ 验证
- `node --check` ✅ 0 错
- 8 个 verify 脚本：**169 / 169** 全绿（12+11+16+42+58+11+11+8）
- `nc_audit` ✅ P0=0 P1=0 P2=95
---

## 版本号规则

- 采用语义化版本 `主版本.次版本.修订号`：
  - **主版本**：不兼容的配置结构变更 / 需要用户重新适配的大改；
  - **次版本**：向后兼容的功能新增与收敛；
  - **修订号**：向后兼容的 bug 修复、清理与文案调整。
- 脚本内 `@version` 与 `const VERSION` **双同步**，由回归断言 `verify_doc_consistency.js` 锁住，不会漂移。
- 每个版本对应的**回归规模**（verify 脚本数 / 断言数）都记在该版本条目末尾，数字取自实测。
