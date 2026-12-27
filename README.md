# 弈境 · 中国象棋

[在线对弈](https://pengpengdai.github.io/xiangqi-arena/)

直接打开网页即可游玩。支持四档电脑难度、双人同屏、点击与拖放、悔棋、棋谱、日夜主题和皮肤定制。双人模式使用同一台设备，不提供联网匹配。

## 本地运行

用现代浏览器打开 `index.html`，无需服务器。网页内嵌引擎与神经网络，首次载入约 7 MB。皮肤偏好保存在当前浏览器。

修改模板、脚本或样式后，用 Node.js 执行 `node build.cjs` 重新生成 `index.html`，并一起提交到 main。GitHub Pages 使用仓库根目录发布。

## 第三方引擎

高手、大师和地狱难度使用 KuihuaFish，基于 Pikafish 的 WebAssembly 版本。引擎来自 xiaokuihua-engine-xiangqi 1.0.1。

- [引擎对应源码、补丁与编译说明](fish/SOURCE.md)
- [引擎 GPL 许可证](fish/COPYING.md)
- [NNUE 模型来源与 CC0 说明](fish/NNUE-LICENSE.md)
