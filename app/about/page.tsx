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

const localIcons: Record<string,string> = {
"Google Sheets": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#0F9D58" d="M4 2h10l6 6v14H4z"/><path fill="#87CEAC" d="M14 2v6h6z"/><path fill="none" stroke="#fff" stroke-width="1.3" d="M7.5 11h9v7h-9zM7.5 14.5h9M12 11v7"/></svg>',
"Google Apps Script": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M12 1 22 7v5l-10-6-5 3-5-3z"/><path fill="#34A853" d="M2 7l5 3v6l5 3v5L2 18z"/><path fill="#FBBC04" d="m12 19 5-3v-6l5 3v5l-10 6z"/><path fill="#EA4335" d="m8 10 4-2 4 2v5l-4 2-4-2z"/></svg>',
"CapCut": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M3 5h18L3 19h18M3 19V15L21 5v4L3 19M3 5v4l18 10v-4"/></svg>'
};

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
      <section className={styles.section}><div className={styles.sectionHead}><p className={styles.kicker}>03 / TOOLKIT</p><h2>Skills &amp; Tools</h2></div><div className={styles.skills}>{skills.map(([category,items])=><div className={styles.skillRow} key={category}><h3>{category}</h3><ul>{items.map(item=><li key={item}>{marks[item] && <span className={styles.mark} aria-hidden="true"><img src={localIcons[item] ? "data:image/svg+xml,"+encodeURIComponent(localIcons[item]) : "https://api.iconify.design/"+marks[item].replace(":","/")+".svg?color=%23ffffff"} alt="" width="22" height="22" style={{objectFit:"contain"}}/></span>}{item}</li>)}</ul></div>)}</div></section>
      <section className={styles.end}><p className={styles.kicker}>04 / CONTACT</p><h2>Let’s work together.</h2><a className={styles.contact} href="mailto:hello@evelynli.work">hello@evelynli.work <span aria-hidden="true">↗</span></a></section>
    </div>
    <footer className="footer shell"><p>© 2026 Evelyn Li</p><div><a href="mailto:hello@evelynli.work">Email</a><Link href="/">Back to work ↗</Link></div></footer>
  </main>;
}
