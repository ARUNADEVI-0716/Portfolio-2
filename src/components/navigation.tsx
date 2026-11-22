"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [["Home","home"],["About","about"],["Experience","experience"],["Projects","projects"],["Research","research"],["Contact","contact"]];

export function Navigation() {
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState("home");
  const [progress,setProgress] = useState(0);
  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setActive([...links].reverse().find(([,id]) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= window.innerHeight * .28;
      })?.[1] ?? "home");
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    window.addEventListener("keydown",escape);
    return () => {
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
      window.removeEventListener("keydown",escape);
    };
  },[open]);
  return <header className="header">
    <div className="wrap nav">
      <Link href="/#home" className="wordmark"><span className="monogram">AM</span><span>Arunadevi M<span className="accent">.</span></span></Link>
      <button type="button" className="menu-toggle" id="menu-toggle" aria-controls="site-links" aria-expanded={open} aria-label={open?"Close navigation":"Open navigation"} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="site-links" className={open?"navlinks open":"navlinks"} aria-label="Main">
        {links.map(([label,id])=><Link key={id} href={"/#"+id} onClick={()=>setOpen(false)} aria-current={active===id?"location":undefined}>{label}</Link>)}
        <a className="button button-small button-outline" href={profile.resume}>Résumé</a>
      </nav>
    </div>
    <div className="progress" style={{transform:`scaleX(${progress})`}} aria-hidden="true"/>
  </header>;
}
