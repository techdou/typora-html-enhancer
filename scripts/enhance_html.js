const fs = require('fs');
const path = require('path');

const targetFile = process.argv[2];

if (!targetFile) {
  console.error("Usage: node enhance_html.js <path-to-html-file>");
  process.exit(1);
}

if (!fs.existsSync(targetFile)) {
  console.error(`File not found: ${targetFile}`);
  process.exit(1);
}

const assetsDir = path.join(__dirname, '..', 'assets');
const cssContent = fs.readFileSync(path.join(assetsDir, 'styles.css'), 'utf8');
const uiContent = fs.readFileSync(path.join(assetsDir, 'ui.html'), 'utf8');
const scriptContent = fs.readFileSync(path.join(assetsDir, 'script.js'), 'utf8');

const tocGeneratorScript = `
// === 动态 TOC 生成器 ===
(function() {
  const tocTree = document.getElementById('tocTree');
  if (!tocTree || tocTree.children.length > 0) return; // 如果已经有内容则不生成
  
  const headings = Array.from(document.querySelectorAll('.typora-export-content h1[id], .typora-export-content h2[id], .typora-export-content h3[id], .typora-export-content h4[id], .typora-export-content h5[id], .typora-export-content h6[id]'));
  if (headings.length === 0) return;

  function buildTocNode(node, isLeaf) {
    const level = parseInt(node.tagName.substring(1));
    return \`
      <div class="toc-row toc-h\${level}">
        \${isLeaf ? '<span class="toc-expand-placeholder"></span>' : '<button class="toc-expand" data-expanded="true" aria-label="折叠">▼</button>'}
        <a href="#\${node.id}" data-target="\${node.id}" class="toc-link">\${node.innerText}</a>
      </div>
    \`;
  }

  let tocHTML = '';
  let stack = [];
  
  headings.forEach((h, i) => {
    const level = parseInt(h.tagName.substring(1));
    const next = headings[i+1];
    const nextLevel = next ? parseInt(next.tagName.substring(1)) : 1;
    const isLeaf = !next || nextLevel <= level;
    
    while(stack.length > 0 && stack[stack.length-1] >= level) {
      tocHTML += \`</ul></li>\`;
      stack.pop();
    }
    
    if (isLeaf) {
      tocHTML += \`<li class="toc-branch toc-leaf">\${buildTocNode(h, true)}</li>\`;
    } else {
      tocHTML += \`<li class="toc-branch">\${buildTocNode(h, false)}<ul class="toc-subtree expanded">\`;
      stack.push(level);
    }
  });
  
  while(stack.length > 0) {
    tocHTML += \`</ul></li>\`;
    stack.pop();
  }
  
  tocTree.innerHTML = tocHTML;
})();
`;

let htmlContent = fs.readFileSync(targetFile, 'utf8');

// 1. 注入 CSS
if (!htmlContent.includes('id="reader-enhancements"')) {
    htmlContent = htmlContent.replace('</head>', `\n<style id="reader-enhancements">\n${cssContent}\n</style>\n</head>`);
} else {
    console.log("CSS already injected. Skipping CSS injection.");
}

// 2. 注入 UI HTML
if (!htmlContent.includes('id="tocSidebar"')) {
    htmlContent = htmlContent.replace(/<body[^>]*>/i, match => `${match}\n\n${uiContent}\n`);
} else {
    console.log("UI HTML already injected. Skipping UI injection.");
}

// 3. 注入 JS
if (!htmlContent.includes('// ===== 主题切换 =====') && !htmlContent.includes('// ===== 动态 TOC 生成器 ===')) {
    htmlContent = htmlContent.replace('</body>', `\n<script>\n${tocGeneratorScript}\n${scriptContent}\n</script>\n</body>`);
} else {
    console.log("JS already injected. Skipping JS injection.");
}

fs.writeFileSync(targetFile, htmlContent, 'utf8');
console.log(`✅ Successfully enhanced: ${targetFile}`);
