(() => {
  const $ = selector => document.querySelector(selector);
  const page = document.body.dataset.page || 'home';
  const categoriesOnly = categories.filter(category => category.id !== 'all');
  const projectBySlug = slug => projects.find(project => project.slug === slug);
  const categoryById = id => categories.find(category => category.id === id) || categoriesOnly[0];

  const toneMap = {
    default: {
      accent: '#4B7BFF',
      accent2: '#F08A42',
      glowBlue: 'rgba(71,123,255,.14)',
      glowGreen: 'rgba(57,201,154,.1)',
      glowOrange: 'rgba(242,138,69,.1)',
    },
    graphic: {
      accent: '#4B7BFF',
      accent2: '#78A2FF',
      glowBlue: 'rgba(71,123,255,.16)',
      glowGreen: 'rgba(57,201,154,.08)',
      glowOrange: 'rgba(242,138,69,.08)',
    },
    photography: {
      accent: '#35B88A',
      accent2: '#72E0BC',
      glowBlue: 'rgba(71,123,255,.08)',
      glowGreen: 'rgba(57,201,154,.16)',
      glowOrange: 'rgba(242,138,69,.08)',
    },
    spatial: {
      accent: '#4B7BFF',
      accent2: '#35B88A',
      glowBlue: 'rgba(71,123,255,.13)',
      glowGreen: 'rgba(57,201,154,.11)',
      glowOrange: 'rgba(242,138,69,.08)',
    },
    illustration: {
      accent: '#F08A42',
      accent2: '#FFB06F',
      glowBlue: 'rgba(71,123,255,.08)',
      glowGreen: 'rgba(57,201,154,.08)',
      glowOrange: 'rgba(242,138,69,.16)',
    },
    handwork: {
      accent: '#F08A42',
      accent2: '#35B88A',
      glowBlue: 'rgba(71,123,255,.08)',
      glowGreen: 'rgba(57,201,154,.12)',
      glowOrange: 'rgba(242,138,69,.14)',
    },
    neutral: {
      accent: '#4B7BFF',
      accent2: '#35B88A',
      glowBlue: 'rgba(71,123,255,.1)',
      glowGreen: 'rgba(57,201,154,.1)',
      glowOrange: 'rgba(242,138,69,.1)',
    },
  };

  const descriptions = {
    graphic: '包括包装、海报、品牌视觉、文创视觉、商业品宣等。',
    photography: '包括民宿酒店、人物、旅行、商业摄影等。',
    spatial: '包括住宅、室内、陈列和空间方案。',
    illustration: '包括水彩、速写、手稿和图形创作。',
    handwork: '包括扎染、纸质产品、材料实验和真实手工作品。',
  };

  const heroImages = {
    wide: 'assets/images/person/travel-01.webp',
    tall: 'assets/images/person/travel-02.webp',
    indoor: 'assets/images/person/travel-03.webp',
    detail: 'assets/images/person/person-hero.webp',
  };

  const categoryPreview = {
    graphic: projectBySlug('shenzhen-cultural-fair'),
    photography: projectBySlug('homestay-photography'),
    spatial: projectBySlug('duplex-space'),
    illustration: projectBySlug('sketch-watercolor'),
    handwork: projectBySlug('tie-dye-jiama'),
  };

  const viewer = {
    open: false,
    title: '',
    items: [],
    index: 0,
  };

  function formatBreaks(text) {
    return String(text || '').replace(/\n/g, '<br>');
  }

  function projectIndex(project) {
    return String(projects.indexOf(project) + 1).padStart(2, '0');
  }

  function projectUrl(project) {
    return `project.html?id=${project.slug}`;
  }

  function countCategory(id) {
    return projects.filter(project => project.category === id).length;
  }

  function setTone(key) {
    const tone = toneMap[key] || toneMap.default;
    const root = document.documentElement.style;
    root.setProperty('--accent', tone.accent);
    root.setProperty('--accent-2', tone.accent2);
    root.setProperty('--glow-blue', tone.glowBlue);
    root.setProperty('--glow-green', tone.glowGreen);
    root.setProperty('--glow-orange', tone.glowOrange);
    document.body.dataset.tone = key;
  }

  function setActiveNav() {
    const nav = $('.nav');
    const active = document.body.dataset.page || 'home';
    nav.innerHTML = [
      ['首页', 'index.html', 'home'],
      ['作品', 'works.html', 'works'],
      ['摄影', 'photography.html', 'photography'],
      ['关于', 'about.html', 'about'],
      ['联系', 'contact.html', 'contact'],
    ].map(([label, href, id]) => `<a class="${id === active ? 'active' : ''}" href="${href}">${label}</a>`).join('');
    $('.brand').innerHTML = `<b>${profile.initials}</b><span>${profile.name}</span><small>${profile.nameEn}</small>`;
    $('.site-footer').innerHTML = `<span>© ${new Date().getFullYear()} ${profile.name}</span><span>DREA•M VISUAL ARCHIVE</span>`;
    $('.menu-toggle').onclick = () => nav.classList.toggle('open');
  }

  function heroBlock() {
    return `
      <section class="hero-panel drea-page reveal">
        <div class="hero-copy">
          <span class="eyebrow">ZHOU MENGMENG / DESIGN ARCHIVE</span>
          <h1 class="hero-name"><span class="no-break">周梦梦</span><em>DREA•M</em></h1>
          <p class="hero-intro">${formatBreaks(profile.heroIntro)}</p>
          <div class="hero-meta">
            <div><span class="meta">身份</span><strong>${profile.role}</strong></div>
            <div><span class="meta">教育背景</span><strong>${profile.education}</strong></div>
            <div><span class="meta">当前状态</span><strong>${profile.status}</strong></div>
          </div>
          <div class="hero-actions">
            <a class="primary-button" href="works.html">进入作品集</a>
            <a class="ghost-button" href="about.html">查看关于</a>
          </div>
        </div>
        <figure class="hero-visual">
          <div class="hero-frame">
            <img src="${profile.heroImage}" alt="${profile.heroAlt}" fetchpriority="high">
            <span class="frame-number">01</span>
            <span class="frame-caption">PERSONAL ARCHIVE / DREA•M</span>
          </div>
        </figure>
      </section>
    `;
  }

  function categoryRow(category, index) {
    const previewProject = categoryPreview[category.id] || projects[0];
    const number = String(index + 1).padStart(2, '0');
    return `
      <a class="category-row accent-${category.accent}" href="works.html#${category.id}" style="--thumb:url('${previewProject.cover}')">
        <span class="category-number">${number}</span>
        <div class="category-content">
          <span class="eyebrow">${category.en}</span>
          <h3>${category.label}</h3>
          <p>${descriptions[category.id]}</p>
        </div>
        <div class="category-meta">
          <span class="count">${countCategory(category.id)} 项</span>
          <span>进入筛选</span>
        </div>
        <figure class="category-preview">
          <img src="${previewProject.cover}" alt="${category.label} 代表作品" loading="lazy">
        </figure>
      </a>
    `;
  }

  function projectCard(project, layout = 'wide') {
    const category = categoryById(project.category);
    const ratioClass = layout === 'banner' ? 'banner' : layout === 'tall' ? 'tall' : layout === 'square' ? 'square' : 'slim';
    const image = project.cover;
    return `
      <a class="story-card ${ratioClass} accent-${category.accent}" href="${projectUrl(project)}">
        <figure class="media" data-label="${projectIndex(project)}">
          <img src="${image}" alt="${project.title}" ${layout === 'banner' ? 'fetchpriority="high"' : 'loading="lazy"'}>
          <span class="frame-number">${projectIndex(project)}</span>
        </figure>
        <div class="copy">
          <div class="meta-line">
            <span>${project.year || '—'}</span>
            <span>${category.label}</span>
          </div>
          <h4>${project.title}</h4>
          <p>${project.summary}</p>
        </div>
      </a>
    `;
  }

  function figureCard(src, number, alt, ratio = 'tall', label = '') {
    const classes = ratio === 'banner' ? 'banner' : ratio === 'square' ? 'square' : ratio === 'wide' ? 'banner' : 'slim';
    return `
      <figure class="story-card ${classes}">
        <div class="media" data-label="${number}">
          <img src="${src}" alt="${alt}" loading="lazy">
          <span class="frame-number">${number}</span>
        </div>
        ${label ? `<figcaption class="copy"><p>${label}</p></figcaption>` : ''}
      </figure>
    `;
  }

  function openViewer(items, startIndex = 0, title = '') {
    viewer.items = items.map(item => typeof item === 'string' ? { src: item, alt: '' } : item);
    viewer.index = Math.max(0, Math.min(startIndex, viewer.items.length - 1));
    viewer.title = title;
    ensureViewer();
    renderViewer();
    $('.viewer').classList.add('open');
    document.body.dataset.viewerOpen = 'true';
    viewer.open = true;
  }

  function closeViewer() {
    const overlay = $('.viewer');
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.dataset.viewerOpen = 'false';
    viewer.open = false;
  }

  function renderViewer() {
    const overlay = $('.viewer');
    if (!overlay || !viewer.items.length) return;
    const item = viewer.items[viewer.index];
    overlay.querySelector('.viewer-title h2').textContent = viewer.title || '查看图片';
    overlay.querySelector('.viewer-count').textContent = `${String(viewer.index + 1).padStart(2, '0')} / ${String(viewer.items.length).padStart(2, '0')}`;
    const stage = overlay.querySelector('.viewer-stage img');
    stage.src = item.src;
    stage.alt = item.alt || viewer.title || '图片';
    overlay.querySelector('.viewer-note').textContent = item.alt || viewer.title || '';
    overlay.querySelector('.viewer-strip').innerHTML = viewer.items.map((thumb, index) => `
      <img class="viewer-thumb ${index === viewer.index ? 'active' : ''}" data-index="${index}" src="${thumb.src}" alt="${thumb.alt || ''}">
    `).join('');
  }

  function ensureViewer() {
    if ($('.viewer')) return;
    document.body.insertAdjacentHTML('beforeend', `
      <div class="viewer" aria-hidden="true">
        <div class="viewer-shell">
          <div class="viewer-top">
            <div class="viewer-title">
              <span class="viewer-count"></span>
              <h2></h2>
            </div>
            <div class="viewer-actions">
              <button type="button" data-viewer-prev aria-label="上一张">←</button>
              <button type="button" data-viewer-next aria-label="下一张">→</button>
              <button type="button" data-viewer-close aria-label="关闭查看器">×</button>
            </div>
          </div>
          <div class="viewer-stage">
            <img alt="">
          </div>
          <div class="viewer-note"></div>
          <div class="viewer-strip"></div>
        </div>
      </div>
    `);
    const overlay = $('.viewer');
    overlay.addEventListener('click', event => {
      if (event.target === overlay) closeViewer();
    });
    overlay.querySelector('[data-viewer-close]').onclick = closeViewer;
    overlay.querySelector('[data-viewer-prev]').onclick = () => {
      if (!viewer.items.length) return;
      viewer.index = (viewer.index + viewer.items.length - 1) % viewer.items.length;
      renderViewer();
    };
    overlay.querySelector('[data-viewer-next]').onclick = () => {
      if (!viewer.items.length) return;
      viewer.index = (viewer.index + 1) % viewer.items.length;
      renderViewer();
    };
    overlay.querySelector('.viewer-strip').onclick = event => {
      const thumb = event.target.closest('.viewer-thumb');
      if (!thumb) return;
      viewer.index = Number(thumb.dataset.index);
      renderViewer();
    };
    document.addEventListener('keydown', event => {
      if (!viewer.open) return;
      if (event.key === 'Escape') closeViewer();
      if (event.key === 'ArrowLeft') {
        viewer.index = (viewer.index + viewer.items.length - 1) % viewer.items.length;
        renderViewer();
      }
      if (event.key === 'ArrowRight') {
        viewer.index = (viewer.index + 1) % viewer.items.length;
        renderViewer();
      }
    });
  }

  function renderHome() {
    setTone('neutral');
    document.title = '周梦梦 • DREA•M';
    const graduation = projectBySlug('graduation-medal');
    const shenzhen = projectBySlug('shenzhen-cultural-fair');
    const yogurt = projectBySlug('yogurt-packaging');
    const homestay = projectBySlug('homestay-photography');
    const duplex = projectBySlug('duplex-space');
    const commercial = projectBySlug('commercial-promotion');
    const sketch = projectBySlug('sketch-watercolor');
    const paper = projectBySlug('paper-furniture');
    const tieDye = projectBySlug('tie-dye-jiama');

    const selectedCount = projects.filter(project => project.featured).length;
    const selectedProjects = [
      graduation,
      shenzhen,
      yogurt,
      homestay,
      duplex,
      commercial,
      sketch,
      paper,
      tieDye,
    ].filter(Boolean);

    $('#page-content').innerHTML = `
      ${heroBlock()}
      <section class="archive-section drea-page reveal">
        <div class="section-head">
          <div>
            <span class="eyebrow">01 — 05 / CATEGORY INDEX</span>
            <h2 class="section-title">分类序章</h2>
            <p class="section-lead">五个分类都来自真实作品：平面视觉、摄影、空间设计、手绘与手工。点击任意一行进入筛选视图，颜色会轻微切换，但页面仍保持深色基调。</p>
          </div>
          <span class="meta">TOTAL ${projects.length}</span>
        </div>
        <div class="category-index">
          ${categoriesOnly.map((category, index) => categoryRow(category, index)).join('')}
        </div>
      </section>
      <section class="story-section drea-page reveal">
        <div class="section-head">
          <div>
            <span class="eyebrow">SELECTED WORKS</span>
            <h2 class="section-title">精选作品</h2>
            <p class="section-lead">用更大的图片、不同的宽高和更少的字，把真实项目排成一段连续叙事，而不是一排模板卡片。</p>
          </div>
          <span class="meta">${selectedCount} FEATURED</span>
        </div>
        <div class="storyboard">
          <article class="story story-wide">
            <div class="story-kicker">
              <div>
                <span class="eyebrow">01 / GRAPHIC</span>
                <h3>大理大学毕业纪念章</h3>
              </div>
              <p>采用真实项目作为首个视觉锚点，保留主图和简短说明，不扩写不存在的故事。</p>
            </div>
            <div class="story-grid">
              ${projectCard(graduation, 'banner')}
              <div class="story-note">
                <span class="story-label">${graduation.year || '2023'} / ${categoryById(graduation.category).label}</span>
                <p>${graduation.summary}</p>
                <a class="ghost-button" href="${projectUrl(graduation)}">查看项目</a>
              </div>
            </div>
          </article>
          <article class="story story-pair">
            <div class="story-kicker">
              <div>
                <span class="eyebrow">02 / GRAPHIC</span>
                <h3>深圳文博会《山海经》文创项目</h3>
              </div>
              <p>用一张横向主图和一张信息图并排，拉开页面节奏。</p>
            </div>
            <div class="story-grid">
              ${projectCard(shenzhen, 'tall')}
              ${projectCard(yogurt, 'square')}
            </div>
          </article>
          <article class="story story-split">
            <div class="story-kicker">
              <div>
                <span class="eyebrow">03 / PHOTOGRAPHY</span>
                <h3>民宿与酒店商业摄影</h3>
              </div>
              <p>真实摄影项目保留连续画面和少量文字，避免把照片做成普通缩略图列表。</p>
            </div>
            <div class="story-grid">
              ${projectCard(homestay, 'wide')}
              <div class="story-stack">
                <div class="mini-row">
                  ${figureCard(homestay.images[1], `${projectIndex(homestay)}-02`, homestay.title, 'square', '民宿场景')}
                  ${figureCard(homestay.images[2], `${projectIndex(homestay)}-03`, homestay.title, 'square', '人物场景')}
                </div>
                <div class="story-note">
                  <span class="story-label">${categoryById(homestay.category).label}</span>
                  <p>${homestay.summary}</p>
                  <a class="ghost-button" href="${projectUrl(homestay)}">进入摄影项目</a>
                </div>
              </div>
            </div>
          </article>
          <article class="story story-split">
            <div class="story-kicker">
              <div>
                <span class="eyebrow">04 / SPATIAL</span>
                <h3>复式住宅空间设计</h3>
              </div>
              <p>空间类项目用更长的图像比例和更克制的说明，保留线条和结构感。</p>
            </div>
            <div class="story-grid">
              ${projectCard(duplex, 'tall')}
              <div class="story-stack">
                ${figureCard(duplex.images[1], `${projectIndex(duplex)}-02`, duplex.title, 'wide', '空间细节')}
                ${projectCard(projectBySlug('one-bedroom-space'), 'square')}
              </div>
            </div>
          </article>
          <article class="story story-strip">
            <div class="story-kicker">
              <div>
                <span class="eyebrow">05 / GRAPHIC</span>
                <h3>商业品宣图像</h3>
              </div>
              <p>把同一项目的多张图排成连贯条带，让色块、海报和产品图自然接续。</p>
            </div>
            <div class="story-strip-grid">
              ${figureCard(commercial.images[0], `${projectIndex(commercial)}-01`, commercial.title, 'banner', '商业主视觉')}
              ${figureCard(commercial.images[1], `${projectIndex(commercial)}-02`, commercial.title, 'square', '产品图')}
              ${figureCard(commercial.images[2], `${projectIndex(commercial)}-03`, commercial.title, 'square', '小程序海报')}
              ${figureCard(commercial.images[3], `${projectIndex(commercial)}-04`, commercial.title, 'square', '商品图')}
            </div>
          </article>
          <article class="story story-trio">
            <div class="story-kicker">
              <div>
                <span class="eyebrow">06 / STUDIO NOTES</span>
                <h3>手绘、纸质与扎染</h3>
              </div>
              <p>把手绘和手工放进同一段，强调材料感和真实手作，而不是统一的标签墙。</p>
            </div>
            <div class="story-grid">
              ${projectCard(sketch, 'square')}
              ${projectCard(paper, 'square')}
              ${projectCard(tieDye, 'square')}
            </div>
          </article>
        </div>
      </section>
      <section class="road-section drea-page reveal">
        <div class="section-head">
          <div>
            <span class="eyebrow">ON THE WAY</span>
            <h2 class="section-title">在路上</h2>
            <p class="section-lead">只用现有人物旅行照片，不补写地点和故事。这里是一个简短的生活片段，不是作品分类。</p>
          </div>
          <span class="meta">PERSONAL PHOTOS</span>
        </div>
        <div class="road-grid">
          <figure class="road-wide">
            <img src="${heroImages.wide}" alt="旅行风景照片" loading="lazy">
          </figure>
          <figure class="road-tall">
            <img src="${heroImages.tall}" alt="旅行人物照片 1" loading="lazy">
          </figure>
          <figure class="road-tall">
            <img src="${heroImages.indoor}" alt="旅行人物照片 2" loading="lazy">
          </figure>
          <figure class="road-mini">
            <img src="${heroImages.detail}" alt="生活细节照片" loading="lazy">
          </figure>
        </div>
      </section>
      <section class="about-section drea-page reveal">
        <div class="section-head">
          <div>
            <span class="eyebrow">ABOUT / CAPABILITIES</span>
            <h2 class="section-title">关于与能力</h2>
            <p class="section-lead">左边保留原句式，右边用编号和细线整理身份、教育、状态与常用工具，不做标签墙。</p>
          </div>
        </div>
        <div class="about-grid">
          <div>
            <p class="about-quote">${profile.introduction}</p>
            <div class="about-media">
              <figure><img src="${heroImages.detail}" alt="生活照片 1" loading="lazy"></figure>
              <figure><img src="${heroImages.tall}" alt="生活照片 2" loading="lazy"></figure>
              <figure><img src="${heroImages.indoor}" alt="生活照片 3" loading="lazy"></figure>
            </div>
          </div>
          <div class="about-facts">
            <div class="fact-card"><b>身份</b><span>${profile.role}</span></div>
            <div class="fact-card"><b>教育背景</b><span>${profile.education}</span></div>
            <div class="fact-card"><b>当前状态</b><span>${profile.status}</span></div>
            <div class="fact-card"><b>常用工具</b><span>${profile.tools.join(' / ')}</span></div>
            <div class="fact-card"><b>代表项目</b><span>大理大学毕业纪念章 / 深圳文博会《山海经》文创项目 / 洱海酸奶包装设计</span></div>
          </div>
        </div>
      </section>
    `;
    observeReveal();
  }

  function renderWorks() {
    const initial = categoriesOnly.some(category => location.hash === `#${category.id}`) ? location.hash.slice(1) : 'all';
    let state = initial || 'all';
    setTone(state === 'all' ? 'neutral' : state);
    document.title = '作品 · 周梦梦';
    $('#page-content').innerHTML = `
      <section class="works-section drea-page reveal">
        <div class="works-shell">
          <aside class="works-side">
            <div class="sidebar-head">
              <span class="eyebrow">INDEX / WORKS</span>
              <h1 class="section-title">作品</h1>
              <p>桌面端固定索引，手机端横向滑动。切换分类时，版面只轻微改色，不改变整体深色调。</p>
            </div>
            <div class="filter-rail">
              ${categories.map((category, index) => `
                <button class="filter-chip accent-${category.accent || 'blue'}" data-id="${category.id}" type="button">
                  <span class="chip-number">${category.id === 'all' ? '00' : String(index).padStart(2, '0')}</span>
                  <span class="chip-label">
                    <strong>${category.label}</strong>
                    <span>${category.en}</span>
                  </span>
                  <span class="chip-count">${category.id === 'all' ? projects.length : countCategory(category.id)}</span>
                </button>
              `).join('')}
            </div>
          </aside>
          <div class="works-main">
            <div class="works-head">
              <div>
                <span class="eyebrow" id="works-en">ALL WORKS</span>
                <h2 class="section-title">档案筛选</h2>
                <p id="works-desc" class="section-lead">全部作品都来自真实项目，分类数量由数据自动计算。</p>
              </div>
              <span class="meta" id="works-count">${projects.length} ITEMS</span>
            </div>
            <div id="works-grid" class="works-grid"></div>
          </div>
        </div>
      </section>
    `;

    const draw = () => {
      const category = categoryById(state);
      const filtered = state === 'all' ? projects : projects.filter(project => project.category === state);
      setTone(state === 'all' ? 'neutral' : state);
      $('#works-en').textContent = category.en;
      $('#works-desc').textContent = state === 'all' ? '全部作品都来自真实项目，分类数量由数据自动计算。' : descriptions[state];
      $('#works-count').textContent = `${String(filtered.length).padStart(2, '0')} ITEMS`;
      const grid = $('#works-grid');
      grid.classList.remove('works-fade');
      void grid.offsetWidth;
      grid.classList.add('works-fade');
      grid.innerHTML = filtered.map((project, index) => {
        const kind = project.category === 'graphic' ? (index % 4 === 0 ? 'banner' : 'wide')
          : project.category === 'photography' ? (index % 2 === 0 ? 'tall' : 'wide')
          : project.category === 'spatial' ? (index % 3 === 0 ? 'wide' : 'tall')
          : project.category === 'illustration' ? 'square'
          : (index % 2 === 0 ? 'tall' : 'square');
        const cat = categoryById(project.category);
        return `
          <a class="tile accent-${cat.accent}" data-layout="${kind}" href="${projectUrl(project)}">
            <figure class="tile-media" data-index="${projectIndex(project)}">
              <img src="${project.cover}" alt="${project.title}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
            </figure>
            <div class="tile-meta">
              <span>${project.year || '—'}</span>
              <span>${cat.label}</span>
            </div>
            <h3 class="tile-title">${project.title}</h3>
            <p class="tile-copy">${project.summary}</p>
          </a>
        `;
      }).join('');
    };

    $('.filter-rail').addEventListener('click', event => {
      const chip = event.target.closest('.filter-chip');
      if (!chip) return;
      state = chip.dataset.id;
      if (state === 'all') {
        history.replaceState(null, '', 'works.html');
      } else {
        history.replaceState(null, '', `works.html#${state}`);
      }
      draw();
      document.querySelectorAll('.filter-chip').forEach(button => button.classList.toggle('active', button.dataset.id === state));
    });

    draw();
    document.querySelectorAll('.filter-chip').forEach(button => button.classList.toggle('active', button.dataset.id === state));
    observeReveal();
  }

  function renderAbout() {
    setTone('neutral');
    document.title = '关于 · 周梦梦';
    $('#page-content').innerHTML = `
      <section class="about-section drea-page reveal">
        <div class="section-head">
          <div>
            <span class="eyebrow">ABOUT</span>
            <h2 class="section-title">${profile.title}</h2>
            <p class="section-lead">${profile.introduction}</p>
          </div>
        </div>
        <div class="about-grid">
          <div>
            <p class="about-quote">${profile.heroIntro.replace(/\n/g, '<br>')}</p>
            <div class="about-media">
              <figure><img src="${heroImages.detail}" alt="生活照片 1" loading="lazy"></figure>
              <figure><img src="${heroImages.tall}" alt="生活照片 2" loading="lazy"></figure>
              <figure><img src="${heroImages.indoor}" alt="生活照片 3" loading="lazy"></figure>
            </div>
          </div>
          <div class="about-facts">
            <div class="fact-card"><b>身份</b><span>${profile.role}</span></div>
            <div class="fact-card"><b>教育背景</b><span>${profile.education}</span></div>
            <div class="fact-card"><b>当前状态</b><span>${profile.status}</span></div>
            <div class="fact-card"><b>常用工具</b><span>${profile.tools.join(' / ')}</span></div>
            <div class="fact-card"><b>代表项目</b><span>大理大学毕业纪念章 / 深圳文博会《山海经》文创项目 / 洱海酸奶包装设计</span></div>
          </div>
        </div>
      </section>
    `;
    observeReveal();
  }

  function renderContact() {
    setTone('neutral');
    document.title = '联系 · 周梦梦';
    $('#page-content').innerHTML = `
      <section class="contact-section drea-page reveal">
        <div class="contact-panel">
          <span class="eyebrow">CONTACT</span>
          <h1>${profile.contactMessage}</h1>
          <p class="section-lead">如有项目合作、设计委托或作品沟通，欢迎通过以下公开渠道联系。本站不公开电话、出生日期、住址、私人二维码和实时位置。</p>
          <div class="contact-grid">
            <div><b>微信</b><span>${profile.contact.wechat}</span></div>
            <div><b>抖音</b><span>${profile.contact.douyin}</span></div>
          </div>
          <div class="hero-actions">
            <a class="primary-button" href="works.html">查看作品</a>
            <a class="ghost-button" href="index.html">返回首页</a>
          </div>
        </div>
      </section>
    `;
    observeReveal();
  }

  function renderPhotography() {
    setTone('photography');
    document.title = '摄影 · 周梦梦';
    $('#page-content').innerHTML = `
      <section class="photography-section drea-page reveal">
        <div class="section-head">
          <div>
            <span class="eyebrow">PHOTOGRAPHY ARCHIVE</span>
            <h2 class="section-title">摄影</h2>
            <p class="section-lead">只展示真实摄影项目，不把旅行照片混进专业分类里。点击任意系列可以进入全屏查看器，左右切换和缩略图都可用。</p>
          </div>
          <span class="meta">3 SERIES</span>
        </div>
        <div class="photography-series">
          ${photographySeries.map(series => `
            <button class="series-card accent-green" type="button" data-series="${series.slug}">
              <figure class="series-media" data-count="${String(series.images.length).padStart(2, '0')}">
                <img src="${series.images[0]}" alt="${series.title}" fetchpriority="high">
              </figure>
              <h3>${series.title}</h3>
              <p>${series.images.length} 张</p>
            </button>
          `).join('')}
        </div>
      </section>
    `;

    $('.photography-series').addEventListener('click', event => {
      const button = event.target.closest('.series-card');
      if (!button) return;
      const series = photographySeries.find(item => item.slug === button.dataset.series);
      if (!series) return;
      openViewer(series.images.map((src, index) => ({
        src,
        alt: `${series.title} ${String(index + 1).padStart(2, '0')}`,
      })), 0, series.title);
    });

    observeReveal();
  }

  function renderProject() {
    const slug = new URLSearchParams(location.search).get('id');
    const project = projectBySlug(slug);
    if (!project) {
      $('#page-content').innerHTML = `
        <section class="project-section drea-page reveal">
          <p class="section-lead">未找到作品。</p>
          <a class="primary-button" href="works.html">返回作品</a>
        </section>
      `;
      return;
    }

    setTone(project.category);
    document.title = `${project.title} · 周梦梦`;
    const category = categoryById(project.category);
    $('#page-content').innerHTML = `
      <section class="project-section drea-page reveal">
        <div class="project-shell">
          <a class="back-link" href="works.html">← 返回作品</a>
          <header class="project-head">
            <div>
              <span class="eyebrow">${category.en}</span>
              <h1>${project.title}</h1>
            </div>
            <div class="project-copy">
              <p>${project.summary}</p>
              <p><span class="meta">分类</span><br>${category.label}</p>
              ${project.year ? `<p><span class="meta">年份</span><br>${project.year}</p>` : ''}
              ${project.role ? `<p><span class="meta">角色</span><br>${project.role}</p>` : ''}
              ${project.result ? `<p><span class="meta">结果</span><br>${project.result}</p>` : ''}
            </div>
          </header>
          <div class="project-gallery">
            ${project.images.map((src, index) => `
              <figure data-viewer-index="${index}" data-project="${project.slug}" data-size="${index === 0 ? 'wide' : index % 3 === 0 ? 'large' : 'small'}">
                <img src="${src}" alt="${project.title} ${String(index + 1).padStart(2, '0')}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
                <figcaption>${projectIndex(project)}-${String(index + 1).padStart(2, '0')}</figcaption>
              </figure>
            `).join('')}
          </div>
          <div class="hero-actions">
            <a class="primary-button" href="${projectUrl(projects[(projects.indexOf(project) + projects.length - 1) % projects.length])}">← 上一个</a>
            <a class="ghost-button" href="${projectUrl(projects[(projects.indexOf(project) + 1) % projects.length])}">下一个 →</a>
          </div>
        </div>
      </section>
    `;

    $('.project-gallery').addEventListener('click', event => {
      const figure = event.target.closest('figure[data-viewer-index]');
      if (!figure) return;
      openViewer(project.images.map((src, index) => ({
        src,
        alt: `${project.title} ${String(index + 1).padStart(2, '0')}`,
      })), Number(figure.dataset.viewerIndex), project.title);
    });

    observeReveal();
  }

  function observeReveal() {
    const nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => { node.style.opacity = 1; });
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'none';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
  }

  function boot() {
    document.body.dataset.rebuild = 'true';
    setActiveNav();
    ensureViewer();
    const routes = {
      home: renderHome,
      works: renderWorks,
      about: renderAbout,
      photography: renderPhotography,
      contact: renderContact,
      project: renderProject,
    };
    (routes[page] || renderHome)();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
