# Motion Gallery · 网页动效图鉴

[网站首页](https://wulinjun007.github.io/web-motion-inspiration/) · [GitHub 项目](https://wulinjun007.github.io/web-motion-inspiration/#projects) · [灵感资源](https://wulinjun007.github.io/web-motion-inspiration/#resources) · [来源索引](SOURCES.md)

为交互设计师和前端开发者整理的中文网页动效参考站。用 28 个网站练习观察动效，在 27 个 GitHub 项目里寻找实现思路，从 20 个灵感入口继续探索。React Bits 和 Aceternity UI 同时属于网站案例和灵感资源，统一检索去重后共 73 条。

## 从一个场景开始

- 设计可探索的游戏大厅时，先去 [Bruno Simon](https://wulinjun007.github.io/web-motion-inspiration/#cases/bruno) 查看路标和镜头的关系，再读作者的前端项目。
- 制作长页时，可以比较 [The Boat](https://wulinjun007.github.io/web-motion-inspiration/#cases/boat) 与 [Apple](https://wulinjun007.github.io/web-motion-inspiration/#cases/apple)。向下滚动后停手，分别记录环境运动和信息变化。
- 研究光标反馈时，对照 [monopo london](https://wulinjun007.github.io/web-motion-inspiration/#cases/monopo) 与 [Cuberto](https://wulinjun007.github.io/web-motion-inspiration/#cases/cuberto)。比较一样的手势如何承担翻译和操作提示两种任务。

点击封面查看体验步骤、设计建议与相关代码，右侧箭头直达原站。按 / 或 ⌘ K、Ctrl K 搜索，方向键选择、回车打开，Esc 返回。书签存放在浏览器 localStorage，不上传。浏览器阻止本地存储时，收藏仅保留至本页关闭或刷新。

在网站案例详情底部展开「站内练习」，拖动滑杆逐帧观察。六种同类练习由本站独立实现，分别展示空间视差、滚动分镜、指针吸附、文字错峰、镜头跟随和按钮状态，附 [labs.js 代码](labs.js)。

## 维护

本站源文件在 gh-pages 分支根目录，原 main 分支保持独立。直接打开 index.html 即可浏览，也可使用任意静态 HTTP 服务器，无需安装前端依赖。GitHub Pages 使用 gh-pages 分支根目录。详情采用 hash 路由，刷新无需服务器重写。

- cases.js、projects.js、resources.js 分别维护网站、项目和资源。案例的 id 与 assets 里的封面同名。新增链接时请同步检查可访问性和项目关系。
- sculpture.js 用 WebGL 2 生成三种参数曲面，支持暂停与动态偏好，页面隐藏、首屏离开视口或打开弹层时暂停。没有 WebGL 2 时显示本地预渲染插图。
- style.css、app.js 负责响应式布局、详情、搜索、筛选和收藏。所有展示用图片与代码均在本地，访问外部网站需要网络。
- [GitHub 热度检索](TOP20.md) 与 [项目收录目录](PROJECTS.md) 分开维护。[外部链接复核](LINKS.csv) 对应核查日期的结果。

封面为站内原创示意，前三张由生成式图像工具辅助制作，其余为矢量插图。没有使用第三方作品截图、字体文件或网站素材。商标和第三方项目归各自权利人所有。外部仓库及其素材以具体许可为准。
