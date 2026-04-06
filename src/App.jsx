import './App.css'

const metrics = [
  { label: '前端项目', value: '0 → 1' },
  { label: '协同方向', value: 'Web / 小程序 / 现场联调' },
  { label: '教育背景', value: 'KU · CS' },
]

const focusCards = [
  {
    title: '工业平台前端',
    text: '主导热力与水利项目平台从 0 到 1 落地，把系统真正接到业务现场。',
  },
  {
    title: '工具产品能力',
    text: '持续关注效率工具与桌面软件，把“可用”推进到“好用”。',
  },
  {
    title: '跨端协同经验',
    text: '覆盖网页端、小程序与硬件联调，理解产品交付的完整链路。',
  },
]

const compactExperience = [
  '河南森侧科技有限公司｜前端工程师：主导工业项目平台建设与迭代。',
  '郑州华控信息科技有限公司：系统学习 Honeywell PKS 与工业控制通讯逻辑。',
  '堪萨斯大学｜计算机科学本科：具备软件工程、操作系统、数据库与系统设计基础。',
]

const downloads = [
  {
    title: 'CAD 编辑器标准版',
    subtitle: 'Windows Installer',
    href: '/CAD-TextEditor.exe',
    cta: '下载标准版',
  },
  {
    title: 'CAD 编辑器中文版本',
    subtitle: '中文命名安装包',
    href: '/CAD文字编辑器.exe',
    cta: '下载中文版本',
  },
]

function App() {
  return (
    <div className="page-shell page-shell--minimal">
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <header className="topbar topbar--minimal">
        <span className="topbar__label">FALLEN</span>
        <nav className="topbar__nav">
          <a href="#focus">能力</a>
          <a href="#downloads">下载</a>
          <a href="#contact">联系</a>
        </nav>
      </header>

      <main className="layout layout--minimal">
        <section className="hero-simple">
          <div className="hero-simple__intro fade-up fade-delay-1">
            <span className="hero-badge">前端工程师 · 工业项目平台开发方向</span>
            <h1>山高路远</h1>
            <h1>来者皆是知音</h1>
            <p className="hero-description">
              我是 Fallen，关注前端工程、工业项目平台与效率工具产品。
              我希望把技术做成真正可落地、可交付、可被持续使用的作品。
            </p>

            <div className="hero-actions">
              <a className="button button--primary" href="#downloads">
                下载 CAD 编辑器
              </a>
              <a className="button button--ghost" href="mailto:Chengyuan_Bai@163.com">
                联系我
              </a>
            </div>
          </div>

          <div className="hero-simple__visual fade-up fade-delay-2">
            <div className="hero-pattern" aria-hidden="true">
              <span className="hero-pattern__dot hero-pattern__dot--one" />
              <span className="hero-pattern__dot hero-pattern__dot--two" />
              <span className="hero-pattern__grid" />
            </div>

            <div className="signal-orb signal-orb--large" />
            <div className="signal-orb signal-orb--small" />

            <div className="hero-panel hero-panel--floating glass-card">
              <span className="hero-panel__tag">核心信息</span>
              <ul className="metric-list">
                {metrics.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </li>
                ))}
              </ul>
              <div className="hero-panel__divider" />
              <div className="hero-mini-card">
                <span>Current Focus</span>
                <strong>Industrial Frontend · Product Utility · Delivery</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="focus-section fade-up fade-delay-2" id="focus">
          <div className="section-heading section-heading--compact">
            <span className="section-heading__label">FOCUS</span>
            <h2>我能带来的价值</h2>
          </div>

          <div className="focus-grid">
            {focusCards.map((item, index) => (
              <article className="focus-card neon-card" key={item.title}>
                <span className="focus-card__index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section fade-up fade-delay-3">
          <div className="story-block glass-card">
            <span className="section-heading__label">PROFILE</span>
            <h2>重要经历，简明呈现。</h2>
            <ul className="story-list">
              {compactExperience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="download-section fade-up fade-delay-4" id="downloads">
          <div className="section-heading section-heading--compact">
            <span className="section-heading__label">DOWNLOADS</span>
            <h2>可直接下载体验</h2>
          </div>

          <div className="download-grid">
            {downloads.map((item) => (
              <article className="download-card neon-card" key={item.title}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
                <a className="button button--primary" href={item.href} download>
                  {item.cta}
                </a>
              </article>
            ))}

            <article className="download-card download-card--contact neon-card" id="contact">
              <div>
                <h3>联系与合作</h3>
                <p>Chengyuan_Bai@163.com</p>
              </div>
              <a className="button button--ghost" href="mailto:Chengyuan_Bai@163.com">
                发送邮件
              </a>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
