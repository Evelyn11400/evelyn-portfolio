import Link from "next/link";
import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About — Evelyn Li",
  description: "Creative designer and marketing professional based in New York.",
};

const experience = [
  ["iDen Group", "Marketing Manager", "Jun 2026 – Present"],
  ["iDen Group", "Social Media Content Creator Intern", "Feb – Jun 2025"],
  ["Tencent", "Search Experience Design Intern", "Jun – Sep 2024"],
  ["Meituan", "Government Affairs Intern", "Jul – Aug 2023"],
];
const skills = [
  ["Visual & Graphic Design", ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Figma", "Canva"]],
  ["Video & Motion", ["Adobe Premiere Pro", "CapCut", "Video Editing"]],
  ["Digital Marketing", ["Social Media Marketing", "Content Creation", "Campaign Planning", "Email Marketing", "SMS Marketing"]],
  ["Web & Development", ["HTML", "CSS", "JavaScript", "Python", "WordPress", "AI-Assisted Development", "Cursor"]],
  ["Analytics & Operations", ["Microsoft Excel", "Google Sheets", "Google Apps Script"]],
] as const;
const marks: Record<string,string> = {"Adobe Photoshop":"logos:adobe-photoshop","Adobe Illustrator":"logos:adobe-illustrator","Adobe InDesign":"logos:adobe-indesign","Adobe Premiere Pro":"logos:adobe-premiere","Figma":"logos:figma","Canva":"devicon:canva","CapCut":"simple-icons:capcut","HTML":"logos:html-5","CSS":"logos:css-3","JavaScript":"logos:javascript","Python":"logos:python","WordPress":"logos:wordpress-icon","Cursor":"simple-icons:cursor","Microsoft Excel":"vscode-icons:file-type-excel","Google Sheets":"logos:google-sheets","Google Apps Script":"logos:google-apps-script"};

export default function AboutPage() {
  const portrait = existsSync(join(process.cwd(), "public", "evelyn-portrait.webp"));
  return <main className={styles.page} id="top">
    <header className="site-nav shell"><Link className="wordmark" href="/" aria-label="Evelyn Li home">EL<span>.</span></Link><nav aria-label="Main navigation"><Link href="/#work">Work</Link><Link href="/about" aria-current="page">About</Link><a href="mailto:hello@evelynli.work">Contact</a></nav></header>
    <div className={styles.wrap}>
      <section className={styles.hero}>
        <div className={styles.intro}><p className={styles.kicker}>01 / ABOUT ME · NEW YORK</p><h1>Hi, I’m<br/>Evelyn Li<span>.</span></h1><h2>Creative Designer &amp; Marketing Professional</h2><p>I’m a New York-based creative designer and marketing professional with a background in Integrated Design &amp; Media from New York University.</p><p>My work spans visual design, social media, video production, and digital experiences. My marketing management experience informs how I approach audience needs, brand identity, and business objectives.</p><a className={styles.contact} href="mailto:hello@evelynli.work">Get in touch <span aria-hidden="true">↗</span></a></div>
        {portrait ? <figure className={styles.portrait}><img src="/evelyn-portrait.webp" alt="Evelyn Li at her graduation" width="1020" height="1457"/><figcaption>NEW YORK · EVELYN LI</figcaption></figure> : <div className={styles.typePanel} aria-hidden="true"><span>EL.</span><small>DESIGN / MARKETING / MEDIA</small></div>}
      </section>
      <section className={styles.section}><div className={styles.sectionHead}><p className={styles.kicker}>02 / CAREER</p><h2>Experience</h2></div><div className={styles.entries}>{experience.map(([company,role,date],i)=><article className={styles.entry} key={role}><span className={styles.index}>0{i+1}</span><div><h3>{company}</h3><p>{role}</p></div><time>{date}</time></article>)}<article className={styles.entry}><span className={styles.index}>05</span><div><h3>New York University</h3><p>Integrated Design &amp; Media</p></div><span className={styles.date}>Education</span></article></div></section>
      <section className={styles.section}><div className={styles.sectionHead}><p className={styles.kicker}>03 / TOOLKIT</p><h2>Skills &amp; Tools</h2></div><div className={styles.skills}>{skills.map(([category,items])=><div className={styles.skillRow} key={category}><h3>{category}</h3><ul>{items.map(item=><li key={item}>{marks[item] && <span className={styles.mark} aria-hidden="true"><img src={"https://api.iconify.design/"+marks[item].replace(":","/")+".svg?color=%23ffffff"} alt="" width="22" height="22" style={{objectFit:"contain"}}/></span>}{item}</li>)}</ul></div>)}</div></section>
      <section className={styles.end}><p className={styles.kicker}>04 / CONTACT</p><h2>Let’s work together.</h2><a className={styles.contact} href="mailto:hello@evelynli.work">hello@evelynli.work <span aria-hidden="true">↗</span></a></section>
    </div>
    <footer className="footer shell"><p>© 2026 Evelyn Li</p><div><a href="mailto:hello@evelynli.work">Email</a><Link href="/">Back to work ↗</Link></div></footer>
  </main>;
}
