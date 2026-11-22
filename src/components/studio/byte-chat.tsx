"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Bot, Send } from "lucide-react";
import { answerByte, byteSuggestions, type ByteAnswer } from "@/lib/byte";

export function ByteChat() {
  const [question,setQuestion]=useState("");
  const [turns,setTurns]=useState<{question:string;answer:ByteAnswer}[]>([]);
  const [pending,setPending]=useState(false);
  const lock=useRef(false);
  const log=useRef<HTMLDivElement>(null);
  const input=useRef<HTMLInputElement>(null);
  const lastAnswer=turns.at(-1)?.answer;
  const suggestions=lastAnswer?.href?.startsWith("/projects/")?
    ["What technology does it use?","What else has she built?","Tell me about her research."]:
    turns.length?["What has Arunadevi built?","Tell me about her research.","How can I contact her?"]:byteSuggestions;
  useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight;},[turns,pending]);

  async function ask(raw:string) {
    const value=raw.trim();
    if(value.length<2||lock.current)return;
    lock.current=true;
    input.current?.focus();
    setPending(true);
    setQuestion("");
    const prior=turns.at(-1);
    const previous=prior?.answer.href?.startsWith("/projects/") ? prior.answer.label : prior?.question;
    let reply=answerByte(value,previous);
    try {
      const response=await fetch("/api/byte",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({question:value,previous}),signal:AbortSignal.timeout(9500)
      });
      if(response.ok)reply=await response.json() as ByteAnswer;
    } catch {
      // The public portfolio index can answer even when the network is unavailable.
    } finally {
      setTurns(items=>[...items.slice(-14),{question:value,answer:reply}]);
      setPending(false);
      lock.current=false;
    }
  }

  function submit(event:FormEvent<HTMLFormElement>) {event.preventDefault();void ask(question);}
  return <div className="byte-chat">
    <header className="byte-heading"><span className="byte-avatar"><Bot size={22}/></span><div><h3 id="byte-title">Hi, I’m Byte.</h3><p>Ask me about Arunadevi’s work, skills, or studies.</p></div></header>
    <div className="byte-log" ref={log} role="log" aria-label="Byte conversation">
      {turns.map((turn,index)=><div className="byte-turn" key={index}><p className="byte-question"><span className="sr-only">You: </span>{turn.question}</p><div className="byte-answer"><p><span className="sr-only">Byte: </span>{turn.answer.text}</p>{turn.answer.href&&<a className="text-link" href={turn.answer.href}>{turn.answer.label} <ArrowUpRight size={14}/></a>}</div></div>)}
      {pending&&<p className="byte-answer">Byte is thinking…</p>}
    </div>
    <div className="byte-suggestions" role="group" aria-label="Suggested questions">{suggestions.map(item=><button type="button" key={item} disabled={pending} onClick={()=>void ask(item)}>{item}</button>)}</div>
    <form className="byte-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="byte-question">Ask Byte a question</label>
      <input ref={input} id="byte-question" placeholder="Ask Byte a question…" maxLength={300} value={question} onChange={event=>setQuestion(event.target.value)}/>
      <button className="button button-primary" type="submit" disabled={pending||question.trim().length<2} aria-label="Send question"><Send size={17}/></button>
    </form>
    <p className="byte-privacy">Public portfolio topics only. Please leave out personal information.</p>
  </div>;
}
