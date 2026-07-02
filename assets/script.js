
  // ===== 大纲切换 =====
  const tocToggle = document.getElementById('tocToggle');
  const tocSidebar = document.getElementById('tocSidebar');
  const toggleIcon = document.getElementById('toggleIcon');
  const body = document.body;
  let sidebarOpen = false;

  function openSidebar() {
    tocSidebar.classList.remove('collapsed');
    tocToggle.classList.add('shifted');
    body.classList.add('sidebar-open');
    toggleIcon.textContent = '✕';
    sidebarOpen = true;
    localStorage.setItem('tocOpen', '1');
  }
  function closeSidebar() {
    tocSidebar.classList.add('collapsed');
    tocToggle.classList.remove('shifted');
    body.classList.remove('sidebar-open');
    toggleIcon.textContent = '☰';
    sidebarOpen = false;
    localStorage.setItem('tocOpen', '0');
  }
  tocToggle.addEventListener('click', function() {
    sidebarOpen ? closeSidebar() : openSidebar();
  });
  document.addEventListener('click', function(e) {
    if (window.innerWidth <= 768 && sidebarOpen) {
      if (!tocSidebar.contains(e.target) && !tocToggle.contains(e.target)) closeSidebar();
    }
  });
  if (localStorage.getItem('tocOpen') === '1' && window.innerWidth > 768) openSidebar();

  // ===== 展开/折叠 =====
  const tocTree = document.getElementById('tocTree');

  tocTree.addEventListener('click', function(e) {
    const btn = e.target.closest('.toc-expand');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const branch = btn.closest('.toc-branch');
    const subtree = branch.querySelector(':scope > .toc-subtree');
    if (!subtree) return;
    const expanded = subtree.classList.contains('expanded');
    if (expanded) {
      subtree.classList.remove('expanded');
      btn.setAttribute('data-expanded', 'false');
      btn.setAttribute('aria-label', '展开');
    } else {
      subtree.classList.add('expanded');
      btn.setAttribute('data-expanded', 'true');
      btn.setAttribute('aria-label', '折叠');
    }
  });

  document.getElementById('tocExpandAll').addEventListener('click', function() {
    tocTree.querySelectorAll('.toc-subtree').forEach(st => st.classList.add('expanded'));
    tocTree.querySelectorAll('.toc-expand[data-expanded="false"]').forEach(btn => {
      btn.setAttribute('data-expanded', 'true');
      btn.setAttribute('aria-label', '折叠');
    });
  });

  document.getElementById('tocCollapseAll').addEventListener('click', function() {
    tocTree.querySelectorAll('.toc-subtree').forEach(st => st.classList.remove('expanded'));
    tocTree.querySelectorAll('.toc-expand[data-expanded="true"]').forEach(btn => {
      btn.setAttribute('data-expanded', 'false');
      btn.setAttribute('aria-label', '展开');
    });
  });

  // ===== 主题切换 =====
  const themes = ['light', 'dark', 'sepia'];
  function setTheme(theme) {
    themes.forEach(t => body.classList.remove('theme-' + t));
    body.classList.add('theme-' + theme);
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
    localStorage.setItem('readerTheme', theme);
  }
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', function() { setTheme(this.dataset.theme); });
  });
  const savedTheme = localStorage.getItem('readerTheme') || 'light';
  body.classList.add('theme-' + savedTheme);
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === savedTheme);
  });

  // ===== 平滑滚动 + 高亮 =====
  const tocLinks = document.querySelectorAll('.toc-link');
  const headings = Array.from(document.querySelectorAll('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]'));

  tocLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.getElementById(this.getAttribute('href').slice(1));
      if (target) {
        window.scrollTo({ top: target.offsetTop - 20, behavior: 'smooth' });
        if (window.innerWidth <= 768) closeSidebar();
      }
    });
  });

  function highlightCurrent() {
    if (headings.length === 0) return;
    let current = headings[0];
    const scrollPos = window.pageYOffset + 80;
    for (let i = headings.length - 1; i >= 0; i--) {
      if (headings[i].offsetTop <= scrollPos) { current = headings[i]; break; }
    }
    tocLinks.forEach(l => l.classList.remove('active'));
    const active = document.querySelector('.toc-link[href="#' + current.id + '"]');
    if (active) {
      active.classList.add('active');
      active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      // 自动展开父级
      let parent = active.closest('.toc-subtree');
      while (parent) {
        parent.classList.add('expanded');
        const branch = parent.closest('.toc-branch');
        if (branch) {
          const btn = branch.querySelector(':scope > .toc-row > .toc-expand');
          if (btn) { btn.setAttribute('data-expanded', 'true'); btn.setAttribute('aria-label', '折叠'); }
          parent = branch.closest('.toc-subtree');
        } else break;
      }
    }
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('readProgress').style.width = (docH > 0 ? (window.pageYOffset / docH) * 100 : 0) + '%';
  }

  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(function() { highlightCurrent(); ticking = false; });
      ticking = true;
    }
  });
  highlightCurrent();

  // 快捷键
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') { e.preventDefault(); tocToggle.click(); }
  });
