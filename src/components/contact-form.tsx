"use client";
import { useRef, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Send } from "lucide-react";
import { contactSchema, reasons, type ContactValues } from "@/lib/contact-schema";
import { sendWeb3Forms, type SubmissionResult } from "@/lib/web3forms";

const initial:ContactValues = {name:"",email:"",organization:"",reason:"General enquiry",subject:"",message:"",botcheck:false};
const accessKey=process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
const messages:Record<SubmissionResult,string>={
  accepted:"Your message was accepted for sending. Thank you for reaching out!",
  forbidden:"The contact service blocked submissions from this site. Please use the email link.",
  "rate-limited":"Too many submissions. Please try again later or use the email link.",
  rejected:"The contact service could not accept your message. Please try again later or use the email link.",
  unconfirmed:"I couldn’t confirm whether your message was accepted. Wait a few minutes before trying again, or use the email link.",
  "network-error":"The connection failed before I could confirm delivery. Wait a few minutes before retrying, or use the email link.",
};
const fields = [
  ["name","Full name","text","name",100],
  ["email","Email address","email","email",254],
  ["organization","Organization (optional)","text","organization",120],
  ["subject","Subject","text","off",140],
] as const;

export function ContactForm() {
  const {register,handleSubmit,reset,formState:{errors,isSubmitting}} = useForm<ContactValues>({resolver:zodResolver(contactSchema),defaultValues:initial});
  const [status,setStatus] = useState<{ok:boolean;message:string}>();
  const inFlight = useRef(false);
  async function submit(values:ContactValues) {
    setStatus(undefined);
    if(!accessKey){
      setStatus({ok:false,message:"The contact form is not configured. Please use the email link."});
      return;
    }
    const result=await sendWeb3Forms(values,accessKey);
    const accepted=result==="accepted";
    setStatus({ok:accepted,message:messages[result]});
    if(accepted){
      reset();
      window.dispatchEvent(new Event("studio:contact-celebration"));
    }
  }
  async function submitForm(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current=true;
    try {await handleSubmit(submit,()=>setStatus(undefined))(event);}
    finally {inFlight.current=false;}
  }
  return <form className="postcard" method="post" onSubmit={submitForm} noValidate aria-describedby="contact-privacy">
    <div className="postcard-head"><h3>Send a message</h3><span className={status?.ok?"stamp stamp-sent":"stamp"} aria-hidden="true"><Mail size={24} strokeWidth={1.45}/></span></div>
    <div className="form-grid">
      {fields.map(([key,label,type,auto,max])=><div key={key} className={key==="subject"?"field wide":"field"}>
        <label htmlFor={key}>{label}</label><input id={key} type={type} autoComplete={auto} maxLength={max} required={key!=="organization"} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`${key}-error`:undefined} {...register(key)}/>
        {errors[key]&&<span id={`${key}-error`} className="field-error">{errors[key]?.message}</span>}
      </div>)}
      <div className="field reason"><label htmlFor="reason">Reason for reaching out</label><select id="reason" {...register("reason")}>{reasons.map(reason=><option key={reason}>{reason}</option>)}</select></div>
      <div className="field wide"><label htmlFor="message">Message</label><textarea id="message" rows={5} maxLength={3000} required aria-invalid={!!errors.message} aria-describedby={errors.message?"message-error":undefined} {...register("message")}/>
       {errors.message&&<span id="message-error" className="field-error">{errors.message.message}</span>}</div>
    </div>
    <div hidden aria-hidden="true"><label htmlFor="botcheck">Leave unchecked</label><input id="botcheck" type="checkbox" autoComplete="off" tabIndex={-1} {...register("botcheck")}/></div>
    <p id="contact-privacy" className="privacy">Web3Forms processes your submission and forwards it to me so I can reply.</p>
    <button type="submit" className="button button-primary" disabled={isSubmitting}>{isSubmitting?"Sending…":"Send message"}<Send size={16} className={isSubmitting?"sending":undefined}/></button>
    {status&&<p role={status.ok?"status":"alert"} className={status.ok?"form-status success":"form-status failure"}>{status.message}</p>}
  </form>;
}
