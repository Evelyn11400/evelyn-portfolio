import Link from "next/link";
import styles from "./home-work.module.css";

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
  return <main className={`portfolio-home ${styles.home}`} id="main">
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
      <div className={styles.grid}>
        {[
          {title:"Social Media & Marketing",desc:"Campaign design, social content, email and SMS marketing.",kind:"social",number:"01"},
          {title:"Video & Motion",desc:"Short-form video editing, visual storytelling and motion.",kind:"video",number:"02"},
          {title:"Brand & Visual Design",desc:"Promotional graphics, editorial layouts and brand visuals.",kind:"brand",number:"03"},
        ].map(item=><article className={styles.card} key={item.kind}>
          <div className={styles.meta}><span>{item.number} / {item.title}</span><span>In progress</span></div>
          <div className={styles.visual}><img src={"/placeholders/"+item.kind+".svg"} alt={item.title+" illustrative placeholder"} width={800} height={600}/></div>
          <h3>{item.title}</h3><p>{item.desc}</p>
        </article>)}
        <Link className={styles.card} href="/work/tempo" id="product-design">
          <div className={styles.meta}><span>04 / Product Design</span><span>2025</span></div>
          <div className={styles.visual}><TempoPreview/></div>
          <h3>Product Design <span aria-hidden="true">↗</span></h3><p>Tempo — an energy-aware calendar. Explore the case study.</p>
        </Link>
      </div>
    </section>
    <footer className="footer shell"><p>© 2026 Evelyn Li</p><div><a href="mailto:hello@evelynli.work">Email</a><a href="#top">Back to top ↑</a></div></footer>
  </main>;
}
