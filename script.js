// 作品一覧を描画し、表示言語と絞り込み条件を管理する。
const LANGUAGE_KEY = 'moriomics_portfolio_language';
const categories = window.PORTFOLIO_CATEGORIES;
const projects = window.PORTFOLIO_PROJECTS.filter(project => project.visible).sort((a, b) => a.order - b.order);
const featured = projects.filter(project => project.featuredOrder != null).sort((a, b) => a.featuredOrder - b.featuredOrder);
const kinds = {
  all: { ja: 'すべての種類', en: 'All types' },
  'data-analysis': { ja: 'データ分析', en: 'Data analysis' },
  'analysis-tool': { ja: '解析ツール', en: 'Analysis tool' },
  application: { ja: 'アプリケーション', en: 'Application' }
};
const platforms = {
  notebook: { ja: 'Notebook', en: 'Notebook' },
  web: { ja: 'Web', en: 'Web' },
  desktop: { ja: 'デスクトップ', en: 'Desktop' },
  extension: { ja: 'ブラウザ拡張', en: 'Browser extension' }
};
const copy = {
  ja: {
    title: 'moriomics | ライフサイエンスとデータ分析',
    description: 'moriomicsのポートフォリオ。生命科学のデータ解析、統計解析Notebook、研究・実務を支えるツールを掲載しています。',
    navigation: 'メインナビゲーション', language: '表示言語', skip: '本文へ移動',
    headline: '生命科学の問いを、データから探る',
    intro: 'ライフサイエンスを主な対象に、データ分析と統計解析を学び、分析コードや研究を支えるツールを公開しています。',
    explore: '代表作品を見る', focus: '取り組みの軸', domain: '対象', life: 'ライフサイエンス',
    practice: '主な実践', analytics: 'データ分析・統計解析', support: '分析を支える技術', development: 'ソフトウェア開発',
    selected: '代表作品', projects: '全プロジェクト', category: 'カテゴリーから探す', all: 'すべて',
    kind: '成果物の種類', reset: '絞り込みをリセット', skillsNav: '技術', skills: '作品で確認できる技術',
    about: 'プロフィール',
    profile: 'ライフサイエンス、データ分析、統計解析を主軸とするキャリアを目指しています。学習と個人制作を通じて、解析の手順や前提を記録し、分析や実験を支えるソフトウェアを開発しています。',
    emptyCategory: 'このカテゴリーの掲載作品はまだありません。',
    emptyFilter: '選択した条件に一致する作品はありません。',
    count: (shown, total) => `${total} 件中 ${shown} 件を表示`,
    details: '方法・制約と根拠', github: 'コードを読む', notebook: 'Notebookを開く', webApp: 'Webアプリを開く', source: '根拠資料'
  },
  en: {
    title: 'moriomics | Life science and data analysis',
    description: 'Portfolio by moriomics featuring life science data analysis, statistical notebooks, and tools for research and practical work.',
    navigation: 'Main navigation', language: 'Display language', skip: 'Skip to content',
    headline: 'Exploring life science questions through data',
    intro: 'I study and practise data analysis and statistics with a focus on life sciences. I publish analysis code and tools that support research.',
    explore: 'Explore selected work', focus: 'Areas of focus', domain: 'Subject area', life: 'Life sciences',
    practice: 'Main practice', analytics: 'Data analysis and statistics', support: 'Supporting skill', development: 'Software development',
    selected: 'Selected work', projects: 'All projects', category: 'Browse by category', all: 'All',
    kind: 'Deliverable type', reset: 'Reset filters', skillsNav: 'Technologies', skills: 'Technologies used in projects',
    about: 'Profile',
    profile: 'I aim to build a career centred on life sciences, data analysis and statistics. Through self-directed projects, I document analytical steps and assumptions and build software for analysis and laboratory work.',
    emptyCategory: 'There are no published projects in this category yet.',
    emptyFilter: 'No projects match the selected filters.',
    count: (shown, total) => `Showing ${shown} of ${total} projects`,
    details: 'Methods, limitations and evidence', github: 'Read code', notebook: 'Open notebook', webApp: 'Open web app', source: 'Evidence'
  }
};
const skills = [
  {
    title: { ja: 'データ整形と可視化', en: 'Data preparation and visualisation' },
    summary: { ja: 'Python・pandasで発現データを整形し、候補選定の過程を可視化。', en: 'Python and pandas for preparing expression data and visualising candidate selection.' },
    projectId: 'cellular-senescence-transcriptome-analysis'
  },
  {
    title: { ja: '統計手法の実装', en: 'Statistical methods' },
    summary: { ja: 'GEO解析 Notebook に OLS 回帰、Spearman 相関、Welch の t 検定を実装。', en: 'OLS regression, Spearman correlation and Welch’s t-test in a GEO analysis notebook.' },
    projectId: 'geo-age-expression'
  },
  {
    title: { ja: '研究を支えるツール開発', en: 'Software for research workflows' },
    summary: { ja: 'HTML・CSS・JavaScriptで実験計算の画面を構成し、PubChem APIと連携。', en: 'HTML, CSS and JavaScript for a laboratory calculator that integrates the PubChem API.' },
    projectId: 'mol-calculator'
  }
];

const byId = id => document.getElementById(id);
let language = 'ja';
try {
  if (localStorage.getItem(LANGUAGE_KEY) === 'en') language = 'en';
} catch {
  // Storage may be blocked in private or local preview contexts.
}
let category = 'all';
let kind = 'all';
const words = () => copy[language];
const translate = value => value[language];
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function link(url, label, projectTitle) {
  if (!url) return '';
  const aria = projectTitle ? ` aria-label="${escape(label)} · ${escape(projectTitle)}"` : '';
  return `<a href="${escape(url)}"${aria}>${escape(label)}</a>`;
}

// 同じ作品を代表枠と一覧に出すため、ID に表示先の接頭辞を付ける。
function card(project, prefix) {
  const labels = words();
  const title = translate(project.title);
  const heading = `${prefix}-${project.id}`;
  const meta = [categories[project.categoryId], kinds[project.kindId], platforms[project.platformId]]
    .map(value => escape(translate(value))).join(' · ');
  const technologies = project.technologies.map(value => `<li>${escape(value)}</li>`).join('');
  const sources = project.sources.map(source => link(source.url, labels.source, title)).join('');
  return `<article class="card" id="${heading}" aria-labelledby="${heading}-title">
    <p class="meta">${meta}</p>
    <h3 id="${heading}-title">${escape(title)}</h3>
    <p>${escape(translate(project.summary))}</p>
    <ul class="tags">${technologies}</ul>
    ${project.limitations ? `<p class="limit">${escape(translate(project.limitations))}</p>` : ''}
    <div class="links">
      ${link(project.links.webApp, labels.webApp, title)}
      ${link(project.links.notebook, labels.notebook, title)}
      ${link(project.links.github, labels.github, title)}
    </div>
    <details class="details">
      <summary>${labels.details}</summary>
      ${project.methodSummary ? `<p>${escape(translate(project.methodSummary))}</p>` : ''}
      ${sources}
    </details>
  </article>`;
}

// カテゴリーと成果物の種類の両方に一致する作品を表示する。
function renderResults() {
  const inCategory = projects.filter(project => category === 'all' || project.categoryId === category);
  const found = inCategory.filter(project => kind === 'all' || project.kindId === kind);
  byId('category-all').setAttribute('aria-pressed', String(category === 'all'));
  for (const button of byId('categories').children) {
    button.setAttribute('aria-pressed', String(category === button.value));
  }
  byId('count').textContent = words().count(found.length, projects.length);
  byId('projectGrid').innerHTML = found.map(project => card(project, 'project')).join('');
  const empty = byId('empty');
  empty.hidden = found.length > 0;
  empty.textContent = inCategory.length ? words().emptyFilter : words().emptyCategory;
}

// 表示言語を切り替えても、選択中の絞り込み条件を引き継ぐ。
function render() {
  const labels = words();
  const otherLanguage = language === 'ja' ? 'en' : 'ja';
  document.documentElement.lang = language;
  document.title = labels.title;
  document.querySelector('meta[name="description"]').content = labels.description;
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = labels[node.dataset.text];
  for (const node of document.querySelectorAll('[data-label]')) node.setAttribute('aria-label', labels[node.dataset.label]);
  byId('langJa').setAttribute('aria-pressed', String(language === 'ja'));
  byId('langEn').setAttribute('aria-pressed', String(language === 'en'));
  byId('featured').innerHTML = featured.map(project => card(project, 'selected')).join('');
  byId('category-all').textContent = `${labels.all} (${projects.length})`;
  byId('categories').innerHTML = Object.entries(categories).map(([id, name]) => {
    const count = projects.filter(project => project.categoryId === id).length;
    return `<button class="category" type="button" value="${id}" aria-pressed="false">
      <span><strong>${escape(translate(name))}</strong><small lang="${otherLanguage}">${escape(name[otherLanguage])}</small></span>
      <span class="category-count">${count}</span>
    </button>`;
  }).join('');
  byId('kind').innerHTML = Object.entries(kinds).map(([id, name]) =>
    `<option value="${id}">${escape(translate(name))}</option>`
  ).join('');
  byId('kind').value = kind;
  byId('skill-grid').innerHTML = skills.map(skill => {
    const project = projects.find(entry => entry.id === skill.projectId);
    if (!project) return '';
    return `<article class="card"><h3>${escape(translate(skill.title))}</h3>
      <p>${escape(translate(skill.summary))}</p>
      ${link(project.links.notebook || project.links.github, translate(project.title))}
    </article>`;
  }).join('');
  renderResults();
}

function setLanguage(nextLanguage) {
  if (language === nextLanguage) return;
  language = nextLanguage;
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    // Language switching still works for the current page.
  }
  render();
}

// 言語切り替えと絞り込みに画面の操作を結び付ける。
byId('langJa').addEventListener('click', () => setLanguage('ja'));
byId('langEn').addEventListener('click', () => setLanguage('en'));
byId('category-all').addEventListener('click', () => {
  category = 'all';
  renderResults();
});
byId('categories').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  category = button.value;
  renderResults();
});
byId('kind').addEventListener('change', event => {
  kind = event.target.value;
  renderResults();
});
byId('reset').addEventListener('click', () => {
  category = 'all';
  kind = 'all';
  byId('kind').value = kind;
  renderResults();
});
byId('year').textContent = new Date().getFullYear();
render();
byId('filters').hidden = false;
