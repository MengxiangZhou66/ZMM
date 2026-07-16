const categories = [
  { id: 'all', label: '全部', en: 'ALL WORKS' },
  { id: 'cultural', label: '文创产品', en: 'CULTURAL & CREATIVE PRODUCT DESIGN' },
  { id: 'visual', label: '摄影影像', en: 'VISUAL & IMAGE EXPRESSION' },
  { id: 'spatial', label: '空间设计', en: 'SPATIAL DESIGN & DISPLAY' },
  { id: 'sketch', label: '手稿绘画', en: 'SKETCHES & GRAPHIC LANGUAGE' },
  { id: 'commercial', label: '商业品宣', en: 'COMMERCIAL PROMOTION' },
  { id: 'research', label: '项目课题', en: 'PROJECTS & RESEARCH' }
];

// 所有说明均整理自作品集 PDF；缺少的信息不显示在页面中。
const projects = [
  { slug: 'graduation-medal', title: '大理大学毕业纪念章', year: '2023', category: 'cultural', featured: true, cover: 'assets/images/zhou-mengmeng/cultural-graduation-medal-01.webp', images: ['assets/images/zhou-mengmeng/cultural-graduation-medal-01.webp'], summary: '大理大学 2023 年毕业设计纪念章。该设计被大理大学学生工作处采用，并对外制作发行限量版。', role: '参与设计', result: '大理大学学生工作处采用，对外制作发行限量版。', tags: ['纪念章', '文创产品'] },
  { slug: 'paper-furniture', title: '创纸新生 · 纸质家居产品', category: 'cultural', featured: true, cover: 'assets/images/zhou-mengmeng/cultural-paper-furniture-01.webp', images: ['assets/images/zhou-mengmeng/cultural-paper-furniture-01.webp'], summary: '纸材家居产品的设计与制作。', tags: ['纸材', '家居产品'] },
  { slug: 'dali-ice-cream', title: '大理文创雪糕与包装', category: 'cultural', featured: true, cover: 'assets/images/zhou-mengmeng/cultural-ice-cream-01.webp', images: ['assets/images/zhou-mengmeng/cultural-ice-cream-01.webp'], summary: '大理文创雪糕包装设计。', tags: ['包装', '地方文创'] },
  { slug: 'tie-dye-jiama', title: '扎染与甲马文创', category: 'cultural', featured: true, cover: 'assets/images/zhou-mengmeng/cultural-tie-dye-01.webp', images: ['assets/images/zhou-mengmeng/cultural-tie-dye-01.webp', 'assets/images/zhou-mengmeng/cultural-jiama-01.webp'], summary: '扎染图案设计与制作，以及甲马文创产品设计。', tags: ['扎染', '甲马', '非遗'] },
  { slug: 'street-stall', title: '街区社区摊位设施设计', category: 'cultural', cover: 'assets/images/zhou-mengmeng/cultural-street-stall-01.webp', images: ['assets/images/zhou-mengmeng/cultural-street-stall-01.webp'], summary: '街区社区摊位设施设计方案。', result: '全国大学生工业设计大赛三等奖。', tags: ['设施设计', '工业产品'] },
  { slug: 'homestay-photography', title: '民宿与酒店商业摄影', category: 'visual', featured: true, cover: 'assets/images/zhou-mengmeng/photo-homestay-01.webp', images: ['assets/images/zhou-mengmeng/photo-homestay-01.webp', 'assets/images/zhou-mengmeng/photo-homestay-02.webp', 'assets/images/zhou-mengmeng/photo-homestay-03.webp'], summary: '民宿、酒店的商业拍摄与后期作品。', role: '拍摄与后期', tags: ['民宿', '酒店', '摄影'] },
  { slug: 'duplex-space', title: '复式住宅空间设计', category: 'spatial', featured: true, cover: 'assets/images/zhou-mengmeng/spatial-duplex-01.webp', images: ['assets/images/zhou-mengmeng/spatial-duplex-01.webp', 'assets/images/zhou-mengmeng/spatial-duplex-02.webp'], summary: '复式公寓方案设计。', tags: ['复式公寓', '空间方案'] },
  { slug: 'one-bedroom-space', title: '一室两厅空间方案', category: 'spatial', cover: 'assets/images/zhou-mengmeng/spatial-one-bedroom-01.webp', images: ['assets/images/zhou-mengmeng/spatial-one-bedroom-01.webp'], summary: '一室两厅方案设计。', tags: ['住宅', '空间方案'] },
  { slug: 'sketch-watercolor', title: '手绘与水彩作品', category: 'sketch', cover: 'assets/images/zhou-mengmeng/sketch-watercolor-01.webp', images: ['assets/images/zhou-mengmeng/sketch-watercolor-01.webp', 'assets/images/zhou-mengmeng/sketch-landscape-01.webp'], summary: '景观速写、水彩、素描与构成练习。', tags: ['水彩', '景观速写'] },
  { slug: 'commercial-promotion', title: '商业品宣图像', category: 'commercial', cover: 'assets/images/zhou-mengmeng/commercial-poster-01.webp', images: ['assets/images/zhou-mengmeng/commercial-poster-01.webp', 'assets/images/zhou-mengmeng/commercial-product-01.webp', 'assets/images/zhou-mengmeng/commercial-miniprogram-01.webp', 'assets/images/zhou-mengmeng/commercial-peak-socks-01.webp', 'assets/images/zhou-mengmeng/commercial-peak-apparel-01.webp', 'assets/images/zhou-mengmeng/commercial-aigc-video-01.webp', 'assets/images/zhou-mengmeng/commercial-jiama-aigc-01.webp', 'assets/images/zhou-mengmeng/commercial-zodiac-01.webp'], summary: '商业宣传海报、小程序产品宣传海报、电商图、AIGC 视频生成剪辑及十二生肖甲马设计。', tags: ['海报', '电商图', 'AIGC'] },
  { slug: 'shenzhen-cultural-fair', title: '深圳文博会项目', year: '2026', category: 'research', featured: true, cover: 'assets/images/zhou-mengmeng/research-shenzhen-cultural-fair-01.webp', images: ['assets/images/zhou-mengmeng/research-shenzhen-cultural-fair-01.webp', 'assets/images/zhou-mengmeng/research-exhibition-poster-01.webp', 'assets/images/zhou-mengmeng/research-exhibition-poster-02.webp'], summary: '参与深圳文博会深圳职业技术大学山海经系列产品设计并呈展。', tags: ['深圳文博会', '山海经', '呈展'] },
  { slug: 'yogurt-packaging', title: '洱海牧歌酸奶包装策划', year: '2026', category: 'research', featured: true, cover: 'assets/images/zhou-mengmeng/commercial-yogurt-packaging-01.webp', images: ['assets/images/zhou-mengmeng/commercial-yogurt-packaging-01.webp'], summary: '参与横向科研项目合作：洱海牧歌酸奶制品包装设计项目。', tags: ['包装策划', '横向科研'] }
];
