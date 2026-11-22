"use client";
import Image from "next/image";
import studioArtwork from "../../../public/studio/studio.webp";
import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles, X } from "lucide-react";
import { ByteChat } from "./byte-chat";

const greetingText="Hi! I’m Arunadevi. Welcome to my studio.";

export function Studio() {
  const [lamp,setLamp]=useState(false);
  const [byteOpen,setByteOpen]=useState(false);
  const [greeting,setGreeting]=useState(0);
  const [celebration,setCelebration]=useState(0);
  const byteClose=useRef<HTMLButtonElement>(null);
  const bytePet=useRef<HTMLButtonElement>(null);

  const closeByte=useCallback(()=>{
    setByteOpen(false);
    bytePet.current?.focus();
  },[]);
  useEffect(()=>{
    if(!byteOpen)return;
    byteClose.current?.focus();
    const escape=(event:KeyboardEvent)=>{if(event.key==="Escape")closeByte();};
    window.addEventListener("keydown",escape);
    return ()=>window.removeEventListener("keydown",escape);
  },[byteOpen,closeByte]);
  useEffect(()=>{
    if(!greeting)return;
    const timeout=window.setTimeout(()=>setGreeting(0),4200);
    return ()=>window.clearTimeout(timeout);
  },[greeting]);
  useEffect(()=>{
    let timeout:number|undefined;
    const celebrate=()=>{
      window.clearTimeout(timeout);
      setCelebration(previous=>previous+1);
      timeout=window.setTimeout(()=>setCelebration(0),1700);
    };
    window.addEventListener("studio:contact-celebration",celebrate);
    return ()=>{
      window.removeEventListener("studio:contact-celebration",celebrate);
      window.clearTimeout(timeout);
    };
  },[]);

  function sayHello() {
    setGreeting(previous=>previous+1);
    if("speechSynthesis" in window && "SpeechSynthesisUtterance" in window &&
       !window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
      const utterance=new SpeechSynthesisUtterance(greetingText);
      utterance.lang="en-IN";
      window.speechSynthesis.speak(utterance);
    }
  }

  return <figure className="studio" aria-label="The developer’s studio">
    <div className="studio-top"><span><span className="live-dot"/> THE DEVELOPER’S STUDIO</span></div>
    <div className="studio-stage" data-lamp={lamp?"on":"off"}>
      <Image className="studio-image" src={studioArtwork} alt="Clay-style illustration of Arunadevi with layered hair and bangs, at a wooden desk beside Byte" sizes="(max-width: 850px) 92vw, 58vw" preload/>
      <span className="studio-lamp-shade" aria-hidden="true"/>
      <button className="studio-hotspot studio-person" type="button" aria-label="Say hello" title="Say hello" onClick={sayHello}/>
      <button className="studio-hotspot studio-lamp" type="button" aria-label="Desk lamp" aria-pressed={lamp} title={lamp?"Switch lamp off":"Switch lamp on"} onClick={()=>setLamp(on=>!on)}/>
      {greeting>0&&<p className="studio-greeting" role="status">{greetingText}</p>}
      {celebration>0&&<span key={celebration} className="studio-celebration" aria-hidden="true"><Sparkles size={25}/></span>}
    </div>
    <figcaption>Tap Arunadevi to say hello, or tap the lamp to switch it on and off.</figcaption>
    <button type="button" className="byte-pet" ref={bytePet} aria-label={byteOpen?"Close corner Byte":"Hi! Chat with Byte"} aria-controls="byte-panel" aria-expanded={byteOpen} onClick={()=>byteOpen?closeByte():setByteOpen(true)}>
      <span className="byte-hello" aria-hidden="true">Hi!</span>
      <span className="byte-pet-head" aria-hidden="true"><i className="byte-antenna"/><i className="byte-pet-face"><i/><i/></i></span>
    </button>
    <aside id="byte-panel" className="byte-panel" hidden={!byteOpen} aria-labelledby="byte-title">
      <button type="button" ref={byteClose} className="close-panel" onClick={closeByte} aria-label="Close Byte"><X size={19}/></button>
      <ByteChat/>
      <a className="text-link byte-toolbox" href="#skills" onClick={()=>{window.dispatchEvent(new Event("studio:ai"));setByteOpen(false);}}>Open the AI toolbox</a>
    </aside>
  </figure>;
}
