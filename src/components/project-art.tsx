import { Boxes, CircuitBoard, FileText, GitBranch, ScanLine, ShieldCheck, Workflow } from "lucide-react";
import Image from "next/image";
import type { PortfolioImage } from "@/data/portfolio";
type Art = "workbench" | "firewall" | "nexus" | "resume" | "dropout";
const treatments = {
  workbench:{icon:Boxes,left:"TASK",core:"LOCAL ROUTER",right:"AGENTS",nodes:["OCR","RAG","TOOLS"]},
  firewall:{icon:ShieldCheck,left:"PROMPT",core:"POLICY ENGINE",right:"DECISION",nodes:["SIGNALS","SCORE","AUDIT"]},
  nexus:{icon:GitBranch,left:"SIGNALS",core:"RISK MODEL",right:"EXPLANATION",nodes:["BUREAU","XGBOOST","BIAS"]},
  resume:{icon:FileText,left:"RÉSUMÉ",core:"SKILL MATCH",right:"FEEDBACK",nodes:["PARSE","MATCH","REVIEW"]},
  dropout:{icon:ScanLine,left:"DATA",core:"PREDICTION",right:"SUPPORT",nodes:["FEATURES","RISK","WHAT IF"]},
};
export function ProjectScreenshot({screenshot,fullSize=false}:{screenshot:PortfolioImage;fullSize?:boolean}) {
  return <figure className="project-art project-screenshot">
    <Image {...screenshot} alt={screenshot.alt} unoptimized/>
    {fullSize&&<figcaption><a className="text-link" href={screenshot.src} target="_blank" rel="noopener noreferrer">Open full-size screenshot <span className="sr-only">(new tab)</span></a></figcaption>}
  </figure>;
}

export function ProjectArt({art}:{art:Art}) {
  const {icon:Icon,left,core,right,nodes} = treatments[art];
  return <figure className={`project-art art-${art}`}>
    <div className="art-grid" aria-hidden="true">
      <div className="art-flow"><span>{left}</span><i/><div className="art-core"><Icon strokeWidth={1.35}/><b>{core}</b></div><i/><span>{right}</span></div>
      <div className="art-nodes">{nodes.map(node=><span key={node}>{node}</span>)}</div>
      <Workflow size={19} strokeWidth={1.4} className="art-mark"/>
    </div>
    <figcaption><CircuitBoard size={13}/> Conceptual architecture</figcaption>
  </figure>;
}
