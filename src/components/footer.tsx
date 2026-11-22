import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/portfolio";

export function Socials() {
  return <div className="socials">
    <a href={profile.github}><Github size={17}/> GitHub</a>
    <a href={profile.linkedin}><Linkedin size={17}/> LinkedIn</a>
  </div>;
}

export function Footer() {
  return <footer className="footer"><div className="wrap footer-inner">
    <div><Link href="/#home" className="wordmark"><span className="monogram">AM</span> Arunadevi M.</Link><p>Designed with curiosity. Built with code.</p></div>
    <div><Socials/><a className="footer-email" href={`mailto:${profile.email}`}><Mail size={16}/> Email</a><Link href="/#contact" className="footer-email">Contact privacy</Link></div>
    <div><a href="#top" className="text-link">Back to top <ArrowUp size={16}/></a><p>© {new Date().getFullYear()} Arunadevi M</p></div>
  </div></footer>;
}
