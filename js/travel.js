const travelSeries = photographySeries.find(series => series.slug === 'life-and-faraway');

function travelViewer(series, initial = 0) {
  let index = initial;
  let viewer = document.querySelector('.travel-viewer');
  if (!viewer) {
    viewer = document.createElement('div');
    viewer.className = 'travel-viewer';
    viewer.innerHTML = '<button class="travel-close" aria-label="关闭">×</button><button class="travel-prev" aria-label="上一张">‹</button><img alt="旅行照片"><button class="travel-next" aria-label="下一张">›</button><div class="travel-thumbs"></div>';
    document.body.append(viewer);
  }
  const image = viewer.querySelector('img');
  const draw = () => {
    image.src = series.images[index];
    viewer.querySelector('.travel-thumbs').innerHTML = series.images.map((src, position) => `<img src="${src}" data-index="${position}" alt="">`).join('');
    viewer.querySelectorAll('.travel-thumbs img')[index].classList.add('active');
  };
  const step = delta => { index = (index + delta + series.images.length) % series.images.length; draw(); };
  const close = () => viewer.classList.remove('open');
  viewer.classList.add('open'); draw();
  viewer.querySelector('.travel-close').onclick = close;
  viewer.querySelector('.travel-prev').onclick = () => step(-1);
  viewer.querySelector('.travel-next').onclick = () => step(1);
  viewer.querySelector('.travel-thumbs').onclick = event => { if (event.target.dataset.index !== undefined) { index = Number(event.target.dataset.index); draw(); } };
  document.onkeydown = event => { if (!viewer.classList.contains('open')) return; if (event.key === 'Escape') close(); if (event.key === 'ArrowLeft') step(-1); if (event.key === 'ArrowRight') step(1); };
}

function home() {
  const featured = projects.filter(project => project.featured), montage = projects.slice(0, 11);
  $('#page-content').innerHTML = `<section class="hero"><div class="reveal"><span class="eyebrow">${profile.role.toUpperCase()} / ${profile.initials}</span><h1>${profile.name}</h1><small>${profile.nameEn}</small><p>${profile.subtitle}</p><p class="meta">视觉设计师 · 环境设计背景<br>文创 / 摄影 / 空间</p><a class="button" href="works.html">查看作品 →</a></div><figure class="reveal hero-person"><img src="${profile.heroImage}" alt="周梦梦旅行人像" fetchpriority="high"><i>01</i></figure></section><section class="section"><div class="section-head"><div><span class="eyebrow">SELECTED PROJECTS</span><h2>精选项目</h2></div><a href="works.html">全部作品 →</a></div><div class="editorial">${featured.map(card).join('')}</div></section><section class="section life-section"><div class="section-head"><div><span class="eyebrow">LIFE & FARAWAY</span><h2>生活与远方</h2></div><button class="text-link" data-travel-open>查看影像</button></div><div class="travel-editorial">${travelSeries.images.map((image, index) => `<button class="travel-photo travel-photo-${index + 1}" data-travel-index="${index}" aria-label="查看旅行照片"><img src="${image}" alt="旅行照片" loading="lazy"></button>`).join('')}</div></section><section class="section"><span class="eyebrow">CREATIVE FIELDS</span><div class="fields">${categories.filter(category => category.id !== 'all').map(category => `<div class="field"><span class="meta">${category.en}</span><strong>${String(projects.filter(project => project.category === category.id).length).padStart(2, '0')}</strong><span>${category.label}</span></div>`).join('')}</div></section><section class="section"><div class="section-head"><h2>图像片段</h2><span class="meta">IMAGE MONTAGE</span></div><div class="montage">${montage.map(project => `<a href="${url(project)}"><img src="${project.cover}" alt="${project.title}" loading="lazy"></a>`).join('')}</div></section><section class="section aboutgrid"><div><span class="eyebrow">PROFILE</span><p class="aboutcopy">${profile.introduction}</p></div><div class="facts"><p><b>EDUCATION</b>${profile.education}</p><p><b>TOOLS</b>${profile.tools.join(' / ')}</p><p><b>INTERESTS</b>${profile.interests.join(' / ')}</p></div></section><section class="closing"><h2>设计、影像与生活<br>仍在继续。</h2><a class="button" href="works.html">查看全部作品</a>　<a class="button" href="contact.html">联系合作</a></section>`;
  document.querySelectorAll('[data-travel-index]').forEach(button => button.onclick = () => travelViewer(travelSeries, Number(button.dataset.travelIndex)));
  $('[data-travel-open]').onclick = () => travelViewer(travelSeries);
}

function photography() {
  $('#page-content').innerHTML = `<section class="works"><aside class="sidebar"><span class="eyebrow">PHOTOGRAPHY SERIES</span><p>民宿、商业人像与场景人物。</p></aside><div><h1 class="title">摄影</h1><div class="editorial">${photographySeries.map(series => `<a class="card" href="#" data-series="${series.slug}"><figure><img src="${series.images[0]}" alt="${series.title}"></figure><h3>${series.title}</h3><span class="meta">${series.images.length} IMAGES</span></a>`).join('')}</div></div></section>`;
  document.querySelectorAll('[data-series]').forEach(link => link.onclick = event => { event.preventDefault(); travelViewer(photographySeries.find(series => series.slug === link.dataset.series)); });
}

function about() {
  $('#page-content').innerHTML = `<section class="section"><span class="eyebrow">ABOUT</span><h1 class="title">${profile.name}</h1><div class="aboutgrid section"><p class="aboutcopy">${profile.introduction}</p><div class="facts"><p><b>SKILLS</b>${profile.skills.join(' / ')}</p><p><b>TOOLS</b>${profile.tools.join(' / ')}</p></div></div><div class="about-travel" aria-label="生活照片">${[2, 3, 0].map(index => `<button data-about-index="${index}" aria-label="查看照片"><img src="${travelSeries.images[index]}" alt="生活照片" loading="lazy"></button>`).join('')}</div><div class="timeline">${profile.experience.map(item => `<div><span class="meta">${item.period}</span><span><b>${item.role}</b><br>${item.organization}<br><small>${item.detail}</small></span></div>`).join('')}</div><div class="section"><span class="eyebrow">AWARDS & RESULTS</span>${profile.awards.map(item => `<p>${item}</p>`).join('')}</div></section>`;
  document.querySelectorAll('[data-about-index]').forEach(button => button.onclick = () => travelViewer(travelSeries, Number(button.dataset.aboutIndex)));
}
