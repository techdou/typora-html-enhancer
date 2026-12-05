# Typora HTML Enhancer 📝 | Typora HTML 增强器

<!-- techdou-show:begin -->

[English](README.en.md)

![Typora HTML Enhancer 项目配图](.github/readme/techdou-show.webp)

<!-- techdou-show:end -->

给 Typora 或 Markdown 导出的静态 HTML 加上侧边目录、主题切换和阅读进度条，方便在桌面和手机上阅读长文。

<a id="中文"></a>

## 功能特性

- 从页面已有的 `h1` 至 `h6` 标题生成可折叠侧边目录。
- 用浮动控件切换浅色、深色和 Sepia 柔和主题。
- 顶部进度条随页面滚动更新。
- 为 768 px 以下的屏幕调整间距与布局。

## 使用场景

适合为静态讲义、教程和长篇 Markdown 导出补充导航。输入为已导出的 HTML 文件。原文引用的外部图片等资源仍按其原来的路径加载。

## 使用方法

需要 Node.js。把导出的 HTML 路径交给已加载 [SKILL.md](SKILL.md) 的 Agent，也可直接运行脚本。用实际绝对路径替换示例中的安装目录和目标文件。保留原始导出时，请先把它复制到新的目标路径。

```bash
node <path-to-skill-directory>/scripts/enhance_html.js <absolute-path-to-target.html>
```

脚本会**就地修改目标 HTML**。看到 `Successfully enhanced` 后，在浏览器中打开目标文件，检查目录、主题和进度条。

[增强脚本](scripts/enhance_html.js)从同一技能目录读取 [CSS](assets/styles.css)、[JavaScript](assets/script.js) 和 [HTML 片段](assets/ui.html) 并注入页面。Agent 只需传入路径，脚本直接读取文件内容。

## 许可

[MIT](LICENSE)。
