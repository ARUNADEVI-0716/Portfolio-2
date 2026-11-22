import { experience, profile, projects, publication, skillGroups, training } from "../data/portfolio";

export type ByteAnswer = {text:string; label?:string; href?:string};
export const byteSuggestions = ["What has Arunadevi built?","Where does she study?","Tell me about her internships."];
const overview:ByteAnswer = {text:`Arunadevi M is a Computer Science and Engineering student and software developer based in ${profile.location}. She builds full-stack applications, backend systems, and applied AI tools.`,label:"About Arunadevi",href:"#about"};
const projectOverview:ByteAnswer={text:`Her portfolio includes ${projects.map(project=>project.title).join(", ")}. Ask about one by name and I can explain what it does.`,label:"Browse projects",href:"#projects"};
const projectAliases=[/sovereign|workbench|local llm/,/firewall|prompt injection/,/nexus|credit.vision|credit scor/,/resume analyzer|ats|recruitment/,/dropout|edushield/];
const normalize=(value:string)=>value.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"");

export function answerByte(question:string,previousQuestion=""):ByteAnswer {
  const query=normalize(question);
  const followsProject=/\b(it|that|this|there|its|one)\b|^how does|^what tech/.test(query);
  const previous=normalize(previousQuestion);
  const directProject=projectAliases.findIndex(pattern=>pattern.test(query));
  const projectIndex=directProject>=0?directProject:followsProject?projectAliases.findIndex(pattern=>pattern.test(previous)):-1;
  if (/\b(phone|salary|age|birthday|address|relationship|religion|gpa password|password|secret|income)\b/.test(query)) {
    return {text:"I only share professional details from Arunadevi’s public portfolio. Try asking about her education, work, or projects."};
  }
  if (projectIndex>=0) {
    const project=projects[projectIndex];
    const text=/tech|stack|languages|tools|built with/.test(query)?
      `${project.title} uses ${project.tech.join(", ")}.`:
      /how|approach|architect|work\b/.test(query)?project.approach:project.summary;
    return {text,label:project.title,href:`/projects/${project.slug}`};
  }
  if (/project|built|portfolio examples|github repo/.test(query))return projectOverview;
  if (/education|college|universit|study|studies|cgpa|graduat|degree|student/.test(query)) return {text:`She is pursuing a B.E. in Computer Science and Engineering at ${profile.college}, Chennai. Her CGPA is ${profile.cgpa} and her expected graduation is ${profile.graduation}.`,label:"Education",href:"#about"};
  if (/intern|employ|experience|trainee|ashok|3skill|work(ed|ing)? for/.test(query)) {
    const roles=experience.filter(role=>query.includes(role.organization.toLowerCase()));
    return {text:(roles.length?roles:experience).map(role=>`${role.organization}: ${role.role} (${role.date}). ${role.focus}.`).join(" "),label:"Experience",href:"#experience"};
  }
  if (/research|publish|publication|paper|stft|waste overflow/.test(query)) return {text:`Her July 2026 publication in the ${publication.venue} is “${publication.title}.” ${publication.description}`,label:"Research",href:"#research"};
  if (/leadership|organize|volunteer|training|event|sttp/.test(query))return {text:`She helped organize “${training.title}.” ${training.description}`,label:"Leadership",href:"#leadership"};
  if (/skill|language|stack|framework|frontend|backend|python|machine learning/.test(query)) {
    const group=skillGroups.find(item=>query.includes(item.label.toLowerCase()));
    return {text:group?`Her ${group.label.toLowerCase()} skills include ${group.skills.join(", ")}.`:"Her portfolio lists Python, JavaScript, TypeScript, C and C++, along with React, Node.js, FastAPI, and machine learning tools such as Scikit-learn and XGBoost.",label:"Explore skills",href:"#skills"};
  }
  if (/contact|email|reach|hire|collaborat/.test(query))return {text:"Use the contact section to reach Arunadevi about opportunities, research, or project collaboration.",label:"Contact Arunadevi",href:"#contact"};
  if (/resume|cv\b/.test(query))return {text:"You can view the public version of Arunadevi’s résumé here.",label:"View résumé",href:profile.resume};
  if (/linkedin|github/.test(query))return {text:"Here’s Arunadevi’s public profile.",label:query.includes("linkedin")?"LinkedIn":"GitHub",href:query.includes("linkedin")?profile.linkedin:profile.github};
  if (/about (her|arunadevi|you)|who (is|are)|location|based|where.*from|^tell me about arunadevi/.test(query))return overview;
  return {text:"I don’t have an answer to that in Arunadevi’s public portfolio. I can help with her projects, education, experience, research, or skills."};
}

export const byteContext=JSON.stringify({
  summary:overview.text,
  education:{college:profile.college,degree:"B.E. Computer Science and Engineering",cgpa:profile.cgpa,graduation:profile.graduation},
  experience,projects:projects.map(({title,summary,approach,tech})=>({title,summary,approach,tech})),
  publication,training,skillGroups,
});
