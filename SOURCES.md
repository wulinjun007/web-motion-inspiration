# 公开来源与阅读边界

核查日期为 2026 年 12 月 13 日（北京时间）。站点名称链接到原作者或官方展示页，代码入口旁标出与案例的关系。体验与设计建议为编辑练习，不代表对原站技术栈、性能或商业许可的判断。

- [GitHub 项目清单](PROJECTS.md) 记录 27 个项目，含 5 类实现方向。
- [GitHub 按关注度检索的前 20 项](TOP20.md) 记录检索方法与各仓库的适用边界。
- [外链明细](LINKS.csv) 记录 96 个去重地址的两轮 GET 结果。HTTP 200 说明测试环境收到了页面，无法证明所有交互可用。
- Godly 和 UI Movement 的旧入口现分别跳转到 Recent 和 Page Flows。Spline Community 已改用社区子域名。Zentry 回看获奖档案，另列现站。CodePen、Shadertoy、Codrops、landing.love 在部分访问环境遇到验证或限制。

## 网站案例

| 站点 | 观察主题 | GitHub 关联 | 补充 |
| --- | --- | --- | --- |
| [Lusion](https://lusion.co/) | 材质、光影与镜头调度 | [lusionltd/WebGL-Scroll-Sync](https://github.com/lusionltd/WebGL-Scroll-Sync) · 工作室示例，单画布与多元素滚动同步 |  |
| [Bruno Simon](https://bruno-simon.com/) | 驾驶探索与空间导航 | [brunosimon/folio-2025](https://github.com/brunosimon/folio-2025) · 官网公开前端，未含服务端 |  |
| [Unseen Studio](https://unseen.co/) | 空间纵深与章节转场 | [codrops/Scroll3DGrid](https://github.com/codrops/Scroll3DGrid) · 同类实现，滚动透视网格 |  |
| [Linear](https://linear.app/) | 界面演示与状态反馈 | [pmndrs/react-spring](https://github.com/pmndrs/react-spring) · 同类实现，弹簧与微交互 |  |
| [monopo london](https://monopo.london/) | 双语透镜 | [Cuberto/mouse-follower](https://github.com/Cuberto/mouse-follower) · 同类工具，指针跟随 |  |
| [Obys Agency](https://obys.agency/) | 大字编排与分行入场 | [codrops/OnScrollTypographyAnimations](https://github.com/codrops/OnScrollTypographyAnimations) · 同类实现，文字滚动编排 |  |
| [Apple · iPhone](https://www.apple.com.cn/iphone/) | 产品特写与滚动节奏 | [flackr/scroll-timeline](https://github.com/flackr/scroll-timeline) · 同类实现，滚动时间线补充库 |  |
| [WebGL Fluid Simulation](https://paveldogreat.github.io/WebGL-Fluid-Simulation/) | 流体模拟 | [PavelDoGreat/WebGL-Fluid-Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) · 原作者项目仓库 | [参考](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/README.md)  |
| [Cuberto](https://cuberto.com/) | 指针跟随与磁吸反馈 | [Cuberto/mouse-follower](https://github.com/Cuberto/mouse-follower) · 工作室工具，鼠标跟随与磁吸 |  |
| [The Boat](https://www.sbs.com.au/theboat/) | 插画与声音 | [greensock/GSAP](https://github.com/greensock/GSAP) · 同类实现，滚动时间线 | [参考](https://www.sbs.com.au/aboutus/2015/04/29/sbs-online-releases-first-ever-interactive-graphic-novel/)  |
| [Spline](https://spline.design/) | 三维场景与交互事件 | [splinetool/react-spline](https://github.com/splinetool/react-spline) · 官方 React 场景组件 |  |
| [Active Theory](https://activetheory.net/) | 沉浸场景与空间导览 | [activetheory/activeframe](https://github.com/activetheory/activeframe) · 工作室工具，WebCodecs 精确帧控 |  |
| [Stripe](https://stripe.com/) | 渐变光场与支付演示 | [paper-design/shaders](https://github.com/paper-design/shaders) · 同类实现，动态渐变材质 |  |
| [Fire Ball 2](https://ykob.github.io/sketch-threejs/sketch/fire_ball_2.html) | 骨骼拖尾 | [ykob/sketch-threejs](https://github.com/ykob/sketch-threejs) · 作者合集，含本例源码 | [参考](https://github.com/ykob/sketch-threejs/tree/main/src/js/sketch/fire_ball_2)  |
| [Two Good Co](https://twogood.com.au/) | 品牌故事与商品浏览 | [greensock/GSAP](https://github.com/greensock/GSAP) · 同类实现，时间线与滚动控制 |  |
| [Basement Studio](https://basement.studio/) | 实时材质与实验字体 | [basementstudio/shader-lab](https://github.com/basementstudio/shader-lab) · 工作室工具，WebGPU 着色器合成 |  |
| [The Evolution of Trust](https://ncase.me/trust/) | 回合反馈 | [ncase/trust](https://github.com/ncase/trust) · 原作者作品仓库 | [参考](https://ncase.me/trust/words.html)  |
| [Rive](https://rive.app/) | 状态机与实时响应 | [rive-app/rive-wasm](https://github.com/rive-app/rive-wasm) · 官方 Web 运行时 |  |
| [Zentry](https://www.awwwards.com/sites/zentry) | 游戏化分镜与场景切换 | [theatre-js/theatre](https://github.com/theatre-js/theatre) · 同类实现，镜头和时序编辑 | [参考](https://zentry.com/) 此处收录 Resn 设计的 2024 年获奖版本。现官网已转向 AI 产品，页面内容有所不同。 |
| [Akufen](https://www.akufen.ca/) | 图层错位与版式切换 | [codrops/ScrollBasedLayoutAnimations](https://github.com/codrops/ScrollBasedLayoutAnimations) · 同类实现，滚动切换布局 |  |
| [GSAP](https://gsap.com/) | 时间线与分段演示 | [greensock/GSAP](https://github.com/greensock/GSAP) · 官方库 |  |
| [earth.nullschool](https://earth.nullschool.net/) | 风场粒子 | [cambecc/earth](https://github.com/cambecc/earth) · 作者公开版，与线上版本可能有差异 | [参考](https://earth.nullschool.net/about.html)  |
| [Framer](https://www.framer.com/) | 悬停预览与布局过渡 | [motiondivision/motion](https://github.com/motiondivision/motion) · 关联库，原 Framer Motion |  |
| [Patatap](https://patatap.com/) | 按键与声音 | [jonobr1/Patatap](https://github.com/jonobr1/Patatap) · 原作者作品仓库 | 画面含快速闪烁，对闪烁敏感请跳过。 |
| [Patrick Heng](https://patrickheng.com/) | 开发者作品与网页实验 | [patrickheng/temporary-portfolio-2016](https://github.com/patrickheng/temporary-portfolio-2016) · 作者旧作，2016 | GitHub 对应作者 2016 年作品，当前个人站已更新。 |
| [React Bits](https://reactbits.dev/) | 文字、光标与背景组件 | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) · 官网指向的组件仓库 |  |
| [Keep Out!](https://www.playkeepout.com/) | 第一人称探索 | [mrdoob/three.js](https://github.com/mrdoob/three.js) · 同类工具，三维场景 | [参考](https://www.littleworkshop.fr/projects/keepout/)  |
| [Aceternity UI](https://ui.aceternity.com/) | 立体卡片与局部光效 | [motiondivision/motion](https://github.com/motiondivision/motion) · 关联库，组件可用的动画实现 |  |

## 灵感资源

| 站点 | 观察主题 | GitHub 关联 | 补充 |
| --- | --- | --- | --- |
| [Awwwards](https://www.awwwards.com/) | 拆解获奖网站的开场 | [mrdoob/three.js](https://github.com/mrdoob/three.js) · 延伸练习 · Three.js 场景 | [参考](https://www.awwwards.com/websites/webgl/)  |
| [CSS Design Awards](https://www.cssdesignawards.com/) | 分开看视觉与易用性 | [argyleink/transition.css](https://github.com/argyleink/transition.css) · 延伸练习 · CSS 转场 |  |
| [The FWA](https://thefwa.com/) | 互动体验的第一步 | [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) · 延伸练习 · React 三维场景 |  |
| [Recent](https://recent.design/) | 寻找品牌动作节奏 | [codrops/ImageTrailEffects](https://github.com/codrops/ImageTrailEffects) · 延伸练习 · 指针图片拖尾 | Godly 的旧网址现已跳转到 Recent。 |
| [landing.love](https://www.landing.love/) | 用整页录屏读节奏 | [locomotivemtl/locomotive-scroll](https://github.com/locomotivemtl/locomotive-scroll) · 延伸练习 · 滚动视差 | 部分访问环境会出现验证或访问限制。 |
| [One Page Love](https://onepagelove.com/) | 单页里的段落衔接 | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) · 延伸练习 · 单页滚动 |  |
| [Mesh3D](https://mesh3d.gallery/) | 分辨镜头和物体运动 | [pmndrs/drei](https://github.com/pmndrs/drei) · 延伸练习 · Drei 场景工具 |  |
| [Muzli](https://muz.li/) | 从跨媒介作品找字效 | [codrops/OnScrollTypographyAnimations](https://github.com/codrops/OnScrollTypographyAnimations) · 延伸练习 · 滚动文字编排 |  |
| [Page Flows](https://pageflows.com/) | 跟着录屏拆任务流程 | [WICG/view-transitions](https://github.com/WICG/view-transitions) · 延伸阅读 · 视图过渡提案 | UI Movement 旧入口现跳转到 Page Flows，部分内容可能需要登录或订阅。 |
| [Mobbin](https://mobbin.com/) | 用前后两屏推敲状态 | [pmndrs/react-spring](https://github.com/pmndrs/react-spring) · 延伸练习 · 弹簧过渡 | 部分内容可能需要登录或订阅。 |
| [GSAP Showcase](https://gsap.com/showcase/) | 看滚动怎样控制时间 | [greensock/GSAP](https://github.com/greensock/GSAP) · 官方动画库 · GSAP |  |
| [LottieFiles](https://lottiefiles.com/) | 挑选有明确终点的图标 | [LottieFiles/dotlottie-web](https://github.com/LottieFiles/dotlottie-web) · 官方播放器 · dotLottie Web |  |
| [Spline Community](https://community.spline.design/) | 拆开可编辑的三维场景 | [splinetool/react-spline](https://github.com/splinetool/react-spline) · 官方组件 · React Spline | 旧社区地址已失效。复制场景可能需要登录，使用前请核对作品许可。 |
| [Shadertoy](https://www.shadertoy.com/) | 从像素读懂流动材质 | [patriciogonzalezvivo/thebookofshaders](https://github.com/patriciogonzalezvivo/thebookofshaders) · 配套阅读 · The Book of Shaders | [参考](https://thebookofshaders.com/) 本次访问遇到浏览器验证，未核实在线编辑器。可先读 The Book of Shaders。 |
| [CodePen](https://codepen.io/) | 一次只改一个动画参数 | [codrops/OnScrollPathAnimations](https://github.com/codrops/OnScrollPathAnimations) · 延伸练习 · SVG 路径动画 | 本次直接访问遇到浏览器验证，编辑和保存功能未实测。 |
| [Codrops](https://tympanus.net/codrops/) | 从演示追到布局代码 | [codrops/ScrollBasedLayoutAnimations](https://github.com/codrops/ScrollBasedLayoutAnimations) · 官方示例 · 滚动布局切换 | 部分访问环境可能要求浏览器验证。 |
| [Three.js Examples](https://threejs.org/examples/) | 从单个示例隔离渲染问题 | [mrdoob/three.js/tree/dev/examples](https://github.com/mrdoob/three.js/tree/dev/examples) · 官方示例源码目录 |  |
| [21st.dev](https://21st.dev/) | 把组件放进真实界面 | [serafimcloud/21st](https://github.com/serafimcloud/21st) · 社区项目 · 组件注册表 |  |
| [React Bits](https://reactbits.dev/) | 文字、光标与背景组件 | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) · 官网指向的组件仓库 |  |
| [Aceternity UI](https://ui.aceternity.com/) | 立体卡片与局部光效 | [motiondivision/motion](https://github.com/motiondivision/motion) · 关联库，组件可用的动画实现 |  |
