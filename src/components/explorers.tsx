"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, FolderCode } from "lucide-react";
import { filters, projects, skillGroups, type Filter } from "@/data/portfolio";
import { ProjectArt, ProjectScreenshot } from "./project-art";

export function SkillExplorer() {
  const [group,setGroup] = useState(0);
  const [skill,setSkill] = useState("");
  const reduced = useReducedMotion();
  useEffect(() => {
    const onExplore = () => {setGroup(4);setSkill("");};
    window.addEventListener("studio:ai",onExplore);
    return () => window.removeEventListener("studio:ai",onExplore);
  },[]);
  const matches = projects.filter(project=>project.tech.includes(skill));
  return <div className="toolbox">
    <div className="skill-groups" role="group" aria-label="Skill categories">
      {skillGroups.map((item,index)=><button key={item.label} aria-pressed={group===index} onClick={()=>{setGroup(index);setSkill("");}}>{item.label}<span aria-hidden="true">{group===index?"−":"+"}</span></button>)}
    </div>
    <motion.div key={group} initial={reduced?false:{opacity:.6,y:4}} animate={{opacity:1,y:0}} className="skill-detail">
      <h3>{skillGroups[group].label}</h3>
      <div className="tags" role="group" aria-label="Skills">{skillGroups[group].skills.map(item=><button aria-pressed={skill===item} key={item} onClick={()=>setSkill(skill===item?"":item)}>{item}</button>)}</div>
      <div className="skill-matches" aria-live="polite">{skill?matches.length?<><p>Projects using {skill}</p>{matches.map(project=><Link key={project.slug} href={`/projects/${project.slug}`}>{project.title} <ArrowUpRight size={15}/></Link>)}</>:<p>No featured projects are linked to {skill} yet.</p>:<p>Select a skill to see related projects.</p>}</div>
    </motion.div>
  </div>;
}

export function ProjectExplorer() {
  const [filter,setFilter] = useState<Filter>("All projects");
  const reduced = useReducedMotion();
  const visible = projects.filter(project=>filter==="All projects"||project.filters.includes(filter));
  return <>
    <div className="filters" role="group" aria-label="Project filters">{filters.map(item=><button key={item} aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}</div>
    <p className="sr-only" role="status">{visible.length} projects shown</p>
    <motion.div key={filter} initial={reduced?false:{opacity:.65,y:6}} animate={{opacity:1,y:0}} className="project-list">
      {visible.map(project=>{
        const index = projects.indexOf(project);
        const screenshot = project.screenshots?.[0];
        const featured = Boolean(screenshot) || index<3;
        return <article key={project.slug} className={`project-row ${featured?"featured":"compact"}`}>
          {screenshot ? <ProjectScreenshot screenshot={screenshot}/> : featured ? <ProjectArt art={project.art}/> : <div className="project-index"><FolderCode size={23} strokeWidth={1.4}/><span>0{index+1}</span></div>}
          <div className="project-copy"><p className="eyebrow">{project.label}</p><h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3><p>{project.summary}</p>
          <Link className="text-link" href={`/projects/${project.slug}`}>Read case study <ArrowUpRight size={16}/></Link></div>
        </article>;
      })}
    </motion.div>
  </>;
}
