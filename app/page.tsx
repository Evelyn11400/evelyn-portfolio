import Link from "next/link";

const capabilities = [
  "Digital Design", "Social Media", "Video Editing", "Brand Design",
  "Creative Marketing", "Content Strategy", "Campaign Design", "Content Creation",
  "UI/UX Design", "Product Strategy", "Visual Storytelling", "Growth Design",
  "Figma", "Adobe Creative Cloud",
];

function TempoPreview() {
  return (
    <div className="tempo-featured-stage" aria-label="Tempo app screens">
      <div className="tempo-screen-pair">
        <figure className="tempo-featured-screen tempo-featured-today">
          <img src="/tempo/09%20%C2%B7%20Today.png" alt="Tempo Today screen showing daily pressure and upcoming events" width={786} height={1704} loading="lazy" decoding="async"/>
        </figure>
        <figure className="tempo-featured-screen tempo-featured-insights">
          <img src="/tempo/16%20%C2%B7%20Insights.png" alt="Tempo Insights screen showing weekly energy patterns" width={786} height={1704} loading="lazy" decoding="async"/>
        </figure>
      </div>
    </div>
  );
}

export default function Home() {
  return <main className="portfolio-home" id="main">
    <a className="portfolio-skip" href="#work">Skip to selected work</a>
    <header className="site-nav shell"><Link className="wordmark" href="#top" aria-label="Evelyn Li home">EL<span>.</span></Link><nav aria-label="Main navigation"><Link href="#work">Work</Link><Link href="/about">About</Link><a href="mailto:hello@evelynli.work">Contact</a></nav></header>
    <section className="hero shell home-hero-motion" id="top">
      <div className="availability home-reveal home-reveal-1"><span/> AVAILABLE FOR DESIGN &amp; CREATIVE MARKETING ROLES</div>
      <h1 className="home-hero-title"><span className="hero-line hero-line-clip"><span className="hero-line-inner">Digital designer</span></span><span className="hero-line hero-line-clip"><span className="hero-line-inner">&amp; <em>creative marketer.</em></span></span></h1>
      <div className="hero-bottom home-reveal home-reveal-4"><p>I’m Evelyn Li. I bring <strong>design</strong> and <strong>digital storytelling</strong> together with marketing strategy to create engaging experiences that drive business growth.</p><a className="circle-link" href="#work" aria-label="View selected work">↓</a></div>
    </section>
    <div className="ticker home-reveal home-reveal-5" aria-hidden="true"><div>{[...capabilities,...capabilities].map((item,i)=><span key={`${item}-${i}`}>{item}<b>✦</b></span>)}</div></div>
    <section className="work-section shell" id="work">
      <div className="section-heading"><span aria-hidden="true">01</span><h2>Selected work</h2><p>Digital campaigns, visual storytelling and thoughtful product experiences.</p></div>
      <section className="creative-practice" aria-labelledby="creative-heading">
        <h3 className="work-category-heading" id="creative-heading">Creative practice</h3>
        <div className="creative-practice-list">
          <article className="practice-row">
            <h4>Social Media &amp; Marketing</h4>
            <p>Audience-focused campaigns and social content for Instagram and Xiaohongshu. Email and SMS promotions connect brand messaging with customer engagement.</p>
          </article>
          <article className="practice-row">
            <h4>Video &amp; Motion</h4>
            <p>Short-form video editing for Reels, TikTok and Xiaohongshu, with a focus on pacing, visual storytelling and captions.</p>
          </article>
          <article className="practice-row">
            <h4>Brand &amp; Visual Design</h4>
            <p>Visual design for promotional campaigns, menus and digital graphics. Consistent layouts and typography bring brand messaging to life.</p>
          </article>
        </div>
      </section>
      <section className="product-work" id="product-design" aria-labelledby="product-heading">
      <h3 className="work-category-heading" id="product-heading">Product design</h3>
      <Link className="project-card tempo-featured-card" href="/work/tempo">
        <div className="project-meta"><span>01 Case Study</span><span>2025</span></div><TempoPreview/>
        <div className="project-copy"><div><h3>Tempo</h3><p>Planning life around energy, not just time.</p></div><span className="project-arrow"><span className="project-arrow-char" aria-hidden="true">↗</span></span></div>
        <div className="tags"><span>UX Research</span><span>Product Strategy</span><span>Mobile UI</span></div>
      </Link>
      </section>
    </section>
    <footer className="footer shell"><p>© 2026 Evelyn Li</p><div><a href="mailto:hello@evelynli.work">Email</a><a href="#top">Back to top ↑</a></div></footer>
  </main>;
}
