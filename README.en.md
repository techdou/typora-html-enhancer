# Typora HTML Enhancer 📝 | Typora HTML 增强器

<!-- techdou-show:begin -->

[简体中文](README.md)

![Typora HTML Enhancer project illustration](.github/readme/techdou-show.webp)

<!-- techdou-show:end -->

Add a sidebar table of contents, theme controls, and a progress bar to static HTML exported from Typora or Markdown. The layout adapts for reading long documents on desktop and mobile.

<a id="english"></a>

## Features

- Build a collapsible sidebar table of contents from existing `h1` through `h6` headings.
- Switch between Light, Dark, and Sepia with a floating control.
- Track scroll position with a progress bar at the top of the page.
- Adjust spacing and layout for screens narrower than 768 px.

## When to use

Use it to add navigation and reading controls to a static handout, tutorial, or long Markdown export. The input is an exported HTML file. Assets already referenced by the document continue to load from their original paths.

## Usage

Use Node.js. Give the exported HTML path to an agent that has loaded [SKILL.md](SKILL.md), or run the bundled script with the actual absolute paths. To keep the original export, make a copy and pass that copy as the target.

```bash
node <path-to-skill-directory>/scripts/enhance_html.js <absolute-path-to-target.html>
```

The script **modifies the target HTML in place**. After it reports `Successfully enhanced`, open the file and check navigation, theme switching, and the progress bar.

The [enhancement script](scripts/enhance_html.js) reads the bundled [CSS](assets/styles.css), [JavaScript](assets/script.js), and [HTML snippet](assets/ui.html) and injects them into the page. The agent can pass the path directly to the script.

## License

[MIT](LICENSE).
