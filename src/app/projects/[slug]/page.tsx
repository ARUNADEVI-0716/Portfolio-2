import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { ProjectArt, ProjectScreenshot } from "@/components/project-art";
import { siteUrl } from "@/lib/site-url";

type Props = {params:Promise<{slug:string}>};
export const dynamicParams = false;
export function generateStaticParams() {return projects.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const {slug} = await params;
  const project = projects.find(item=>item.slug===slug);
  return project ? {title:project.title,description:project.summary,alternates:siteUrl?{canonical:`${siteUrl}/projects/${slug}`}:undefined,openGraph:{title:project.title,description:project.summary}} : {};
}
export default async function ProjectPage({params}:Props) {
  const {slug} = await params;
  const index = projects.findIndex(item=>item.slug===slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index+1)%projects.length];
  const [cover,...extraScreenshots] = project.screenshots ?? [];
  return <main id="main" className="wrap case">
    <Link href="/#projects" className="text-link"><ArrowLeft size={16}/> All projects</Link>
    <header className="case-header"><p className="eyebrow">Case study / 0{index+1} · {project.label}</p><h1>{project.title}</h1><p className="lede">{project.summary}</p>
    <div className="actions"><a className="button button-primary" href={`${profile.github}/${project.repo}`}><Github size={17}/> GitHub repository</a>{project.demo&&<a className="button button-outline" href={project.demo}>Live demo <ArrowUpRight size={16}/></a>}</div>
    {project.context&&<p className="case-context">{project.context}</p>}</header>
    {cover ? <ProjectScreenshot screenshot={cover} fullSize/> : <ProjectArt art={project.art}/>}
    <div className="case-body">
      <section><p className="eyebrow">01 / Motivation</p><h2>The problem</h2><p>{project.problem}</p></section>
      <section><p className="eyebrow">02 / Implementation</p><h2>Technical approach</h2><p>{project.approach}</p><ol className="architecture" aria-label="Conceptual system flow">{project.steps.map(step=><li key={step}>{step}</li>)}</ol></section>
      <section><p className="eyebrow">03 / Capabilities</p><h2>Key features</h2><ul className="feature-list">{project.features.map(feature=><li key={feature}>{feature}</li>)}</ul></section>
      <section><p className="eyebrow">04 / Stack</p><h2>Technologies</h2><ul className="tags">{project.tech.map(tech=><li key={tech}>{tech}</li>)}</ul></section>
    </div>
    {extraScreenshots.length>0 && <section className="case-screens"><h2>Project screenshots</h2>{extraScreenshots.map(screenshot=><ProjectScreenshot key={screenshot.src} screenshot={screenshot} fullSize/>)}</section>}
    <Link className="next-project" href={`/projects/${next.slug}`}><span className="eyebrow">Next project</span><span>{next.title}</span><ArrowUpRight/></Link>
  </main>;
}
