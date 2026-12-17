import Link from "next/link";

const capabilities = [
  "Digital Design", "Social Media", "Video Editing", "Brand Design",
  "Creative Marketing", "Content Strategy", "Campaign Design", "Content Creation",
  "UI/UX Design", "Product Strategy", "Visual Storytelling", "Growth Design",
  "Figma", "Adobe Creative Cloud",
];

function TempoPreview() {
  return (
    <div className="tempo-stage" aria-label="Tempo mobile product preview">
      <div className="orb orb-one" /><div className="orb orb-two" />
      <div className="phone phone-back" aria-hidden="true">
        <div className="phone-bar" /><p className="phone-kicker">YOUR WEEK</p>
        <div className="week-dots">{["M","T","W","T","F"].map((day,index)=><span key={`${day}-${index}`} className={index===3?"active":""}>{day}</span>)}</div>
        <div className="mini-event wide"/><div className="mini-event"/><div className="mini-event warm"/>
      </div>
      <div className="phone phone-front">
        <div className="phone-bar" /><p className="phone-kicker">GOOD MORNING, MAYA</p><h3>Today</h3>
        <div className="energy-card"><div className="energy-ring"><span>72%</span></div><div><b>Balanced</b><small>Your afternoon may feel busy.</small></div></div>
        <p className="phone-label">UP NEXT</p>
        <div className="event-row"><i className="dot violet"/><div><b>Client presentation</b><small>11:00 AM · High energy</small></div></div>
        <div className="event-row"><i className="dot blue"/><div><b>Lunch break</b><small>1:00 PM · Recovery</small></div></div>
      </div>
    </div>
  );
}

export default function Home() {
  return <main>
    <header className="site-nav shell"><Link className="wordmark" href="#top" aria-label="Evelyn Li home">EL<span>.</span></Link><nav aria-label="Main navigation"><Link href="#work">Work</Link><Link href="/about">About</Link><a href="mailto:hello@evelynli.work">Contact</a></nav></header>
    <section className="hero shell home-hero-motion" id="top">
      <div className="availability home-reveal home-reveal-1"><span/> AVAILABLE FOR DESIGN &amp; CREATIVE MARKETING ROLES</div>
      <h1 className="home-hero-title"><span className="hero-line home-reveal home-reveal-2">Digital designer</span><span className="hero-line home-reveal home-reveal-3">&amp; <em>creative marketer.</em></span></h1>
      <div className="hero-bottom home-reveal home-reveal-4"><p>I’m Evelyn Li. I bring <strong>design</strong> and <strong>digital storytelling</strong> together with marketing strategy to create engaging experiences that drive business growth.</p><a className="circle-link" href="#work" aria-label="View selected work">↓</a></div>
    </section>
    <div className="ticker home-reveal home-reveal-5" aria-hidden="true"><div>{[...capabilities,...capabilities].map((item,i)=><span key={`${item}-${i}`}>{item}<b>✦</b></span>)}</div></div>
    <section className="work-section shell" id="work">
      <div className="section-heading"><span>01</span><h2>Selected work</h2><p>Digital campaigns, visual storytelling and thoughtful product experiences.</p></div>
      <section className="creative-practice" aria-labelledby="creative-heading">
        <h3 className="work-category-heading" id="creative-heading">Creative practice</h3>
        <div className="creative-practice-grid">
          <article>
            <h4>Social Media &amp; Marketing</h4>
            <p>Audience-focused campaigns and social content for Instagram and Xiaohongshu. Email and SMS promotions connect brand messaging with customer engagement.</p>
            <div className="tags"><span>Content Strategy</span><span>Digital Campaigns</span></div>
          </article>
          <article>
            <h4>Video &amp; Motion</h4>
            <p>Short-form video editing for Reels, TikTok and Xiaohongshu, with a focus on pacing, visual storytelling and captions.</p>
            <div className="tags"><span>Video Editing</span><span>Short-form Content</span></div>
          </article>
          <article>
            <h4>Brand &amp; Visual Design</h4>
            <p>Visual design for promotional campaigns, menus and digital graphics. Consistent layouts and typography bring brand messaging to life.</p>
            <div className="tags"><span>Graphic Design</span><span>Visual Communication</span></div>
          </article>
        </div>
      </section>
      <section className="product-work" id="product-design" aria-labelledby="product-heading">
      <h3 className="work-category-heading" id="product-heading">Product design</h3>
      <Link className="project-card motion-project-card" href="/work/tempo">
        <div className="project-meta"><span>01 Case Study</span><span>2025</span></div><TempoPreview/>
        <div className="project-copy"><div><h3>Tempo</h3><p>Planning life around energy, not just time.</p></div><span className="project-arrow"><span className="project-arrow-char" aria-hidden="true">↗</span></span></div>
        <div className="tags"><span>UX Research</span><span>Product Strategy</span><span>Mobile UI</span></div>
      </Link>
      </section>
    </section>
    <footer className="footer shell"><p>© 2026 Evelyn Li</p><div><a href="mailto:hello@evelynli.work">Email</a><a href="#top">Back to top ↑</a></div></footer>
  </main>;
}
