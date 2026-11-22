import type { ContactValues } from "./contact-schema";

export type SubmissionResult="accepted"|"forbidden"|"rate-limited"|"rejected"|"unconfirmed"|"network-error";
export const web3FormsEndpoint="https://api.web3forms.com/submit";

export async function sendWeb3Forms(value:ContactValues,accessKey:string,send:typeof fetch=fetch):Promise<SubmissionResult> {
  try {
    const response=await send(web3FormsEndpoint,{
      method:"POST",
      headers:{"Content-Type":"application/json",Accept:"application/json"},
      signal:AbortSignal.timeout(9000),
      redirect:"error",
      body:JSON.stringify({
        access_key:accessKey,
        ...(value.botcheck?{botcheck:true}:{}),
        name:value.name,
        email:value.email,
        subject:`Portfolio enquiry: ${value.subject}`,
        ...(value.organization?{organization:value.organization}:{}),
        reason:value.reason,
        message:value.message,
      }),
    });
    if(response.status===403)return "forbidden";
    if(response.status===429)return "rate-limited";
    if(!response.ok)return "rejected";
    const result:unknown=await response.json().catch(()=>null);
    if (result && typeof result==="object" && "success" in result) {
      if (result.success===true)return "accepted";
      if (result.success===false)return "rejected";
    }
    return "unconfirmed";
  } catch {return "network-error";}
}
