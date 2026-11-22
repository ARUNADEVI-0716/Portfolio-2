import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, BookOpen, Download, GraduationCap, Mail, MapPin, Plus, Sparkles } from "lucide-react";
import { Studio } from "@/components/studio/studio";
import { Socials } from "@/components/footer";
import { ProjectExplorer, SkillExplorer } from "@/components/explorers";
import { ContactForm } from "@/components/contact-form";
import { experience, profile, publication, training } from "@/data/portfolio";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {alternates:siteUrl?{canonical:siteUrl}:undefined};

export default function Home() {
  const schema = {"@context":"https://schema.org","@type":"Person",name:profile.name,jobTitle:"Software Developer",sameAs:[profile.github,profile.linkedin],url:siteUrl,affiliation:{"@type":"CollegeOrUniversity",name:profile.college}};
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <section id="home" className="wrap hero">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span/> HELLO, WORLD! I’M</p>
        <h1>Arunadevi <em>M.</em></h1>
        <p className="hero-line">Building intelligent software for real-world problems.</p>
        <p className="hero-text">Computer Science and Engineering student exploring software engineering, artificial intelligence, and human-centered technology.</p>
        <div className="actions"><a href="#projects" className="button button-primary">Explore my work <ArrowDown size={17}/></a><a href={profile.resume} download className="button button-outline"><Download size={16}/> Download résumé</a></div>
        <div className="hero-links"><Socials/><span><MapPin size={15}/> {profile.location}</span></div>
      </div>
      <Studio/>
    </section>
    <section id="about" className="section about">
      <div className="wrap editorial">
        <div><p className="eyebrow">01 / About me</p><h2>Curiosity brought me here. <em>Engineering keeps me going.</em></h2></div>
        <div className="about-copy"><p>I’m a Computer Science and Engineering student in Chennai. I build full-stack applications and backend services, and I’m especially interested in how local AI agents, predictive models, and useful interfaces fit together.</p><p>My work ranges from an on-premise AI workbench to production forecasting at Ashok Leyland. Across those projects, I’ve learned to start with the practical constraint, whether it’s keeping data on local hardware or investigating a sudden drop on an assembly line.</p>
          <div className="education"><GraduationCap size={25} strokeWidth={1.5}/><div><p className="eyebrow">Education</p><h3>B.E. Computer Science and Engineering</h3><p>{profile.college}, Chennai</p><p className="education-data"><span>CGPA {profile.cgpa}</span><span>Expected {profile.graduation}</span></p></div></div>
        </div>
      </div>
    </section>
    <section id="skills" className="section wrap skills-section">
      <p className="eyebrow">02 / Technical skills</p><h2>Inside my <em>toolbox.</em></h2><SkillExplorer/>
    </section>
    <section id="experience" className="section experience-section">
      <div className="wrap editorial">
        <div><p className="eyebrow">03 / Experience</p><h2>Engineering <em>in practice.</em></h2></div>
        <div className="timeline">{experience.map((item,index)=><details key={item.organization} open={index===0}>
          <summary><span className="eyebrow">{item.date}</span><span className="timeline-title">{item.organization}<Plus size={23}/></span><span className="role">{item.role} · {item.focus}</span></summary>
          <ul className="feature-list">{item.details.map(detail=><li key={detail}>{detail}</li>)}</ul><ul className="tags">{item.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
        </details>)}</div>
      </div>
    </section>
    <section id="projects" className="section wrap">
      <p className="eyebrow">04 / Selected projects</p><h2>Things I’ve <em>built.</em></h2>
      <p className="section-intro">A closer look at the software, AI systems, and predictive models I’ve built through coursework, hackathons, and personal projects.</p>
      <ProjectExplorer/>
    </section>
    <section id="research" className="section research-section">
      <div className="wrap editorial">
        <div><p className="eyebrow">05 / Research</p><h2>Beyond <em>the code.</em></h2></div>
        <article className="paper">
          <div className="paper-head"><BookOpen size={22}/><span className="eyebrow">IJCRT · {publication.date}</span></div>
          <h3>{publication.title}</h3><p>{publication.venue}</p><p>{publication.description}</p><ul className="tags">{publication.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
          <a className="text-link" href={publication.url}>Read the publication <ArrowUpRight size={16}/></a>
        </article>
      </div>
    </section>
    <section className="section wrap editorial" id="leadership">
      <div><p className="eyebrow">06 / Leadership & activities</p><h2>Learning <em>together.</em></h2></div>
      <article className="training"><Sparkles size={22} strokeWidth={1.5}/><h3>{training.title}</h3><p>{training.description}</p></article>
    </section>
    <section id="contact" className="section contact-section">
      <div className="wrap editorial contact-layout">
        <div><p className="eyebrow">07 / Get in touch</p><h2>Let’s build something <em>meaningful.</em></h2><p className="section-intro">Have an opportunity, a research question, or a project you’d like to collaborate on? I’d love to hear from you.</p>
        <a className="text-link email" href={`mailto:${profile.email}`}><Mail size={17}/> {profile.email}</a><Socials/><noscript>Use the email link to reach out when JavaScript is disabled.</noscript></div>
        <ContactForm/>
      </div>
    </section>
  </main>;
}
