---
name: typora-html-enhancer
description: Upgrades Typora-exported HTML files with a responsive sidebar TOC, multi-theme switching (Light/Dark/Sepia), a reading progress bar, and mobile layout optimizations. Use when the user wants to beautify, format, or enhance a Typora or Markdown HTML export.
---

# Typora HTML Enhancer Skill

This skill automatically upgrades static HTML files (especially those exported from Typora) by injecting a set of modern UI enhancements:
1. **Dynamic Sidebar TOC**: Parses existing headings (h1-h6) and builds a collapsible sidebar navigation tree.
2. **Theme Switcher**: Adds floating buttons to toggle between Light, Dark, and Sepia (Reading) themes.
3. **Reading Progress Bar**: Adds a top progress bar that updates on scroll.
4. **Mobile Responsiveness**: Optimizes padding and layout for screens under 768px.

## 🧠 架构设计：渐进式加载 (Progressive Disclosure) 与上下文保护
**CRITICAL NOTE FOR AGENT**: This skill is strictly designed following the **Progressive Disclosure** principle to protect the context window.
- 冗余的 UI 代码（CSS 样式、JS 逻辑、HTML 模板）已完全分离并存放在 \ssets/\ 目录下（\styles.css\, \script.js\, \ui.html\）。
- **绝对不要 (DO NOT)** 将目标 HTML 文件或 \ssets\ 里的资源文件读入 AI 上下文。
- 整个优化过程由确定性的 Node.js 脚本 \enhance_html.js\ 在后台自动完成。这保证了 **零上下文膨胀**，彻底杜绝了在修改超大 HTML 文件时容易产生的 AI 幻觉问题。

## How to Use

When the user asks to enhance, format, or add styles to an HTML file, run the \enhance_html.js\ script on the target file.

### Step 1: Run the Script
Execute the bundled Node.js script using the \un_shell_command\ tool. Pass the absolute path of the target HTML file as the argument.

`ash
node <path-to-skill-directory>/scripts/enhance_html.js <absolute-path-to-target.html>
`

### Step 2: Verify
Confirm that the script output says \✅ Successfully enhanced\. The target HTML file is modified in-place and is now ready for the user to view.
