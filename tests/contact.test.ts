import test from "node:test";
import assert from "node:assert/strict";
import { sendWeb3Forms, web3FormsEndpoint } from "../src/lib/web3forms";
import { contactSchema } from "../src/lib/contact-schema";

const valid={name:"Sample Visitor",email:"visitor@example.org",organization:"Example Org",reason:"Project collaboration",subject:"A project idea",message:"A long enough sample message.",botcheck:false};

test("validation rejects checked honeypots and fields outside the form schema",()=>{
  assert.ok(contactSchema.safeParse(valid).success);
  for (const input of [{...valid,botcheck:true},{...valid,email:"invalid"},{...valid,subject:"Header\r\ninjected"},{...valid,message:"x".repeat(3001)},{...valid,to:"arbitrary@example.org"}]){
    assert.equal(contactSchema.safeParse(input).success,false);
  }
});

test("Web3Forms receives documented JSON with the access key and no recipient override",async()=>{
  const send:typeof fetch=async(url,options)=>{
    assert.equal(url,web3FormsEndpoint);
    assert.equal(options?.method,"POST");
    const headers=new Headers(options?.headers);
    assert.equal(headers.get("Accept"),"application/json");
    assert.equal(headers.get("Content-Type"),"application/json");
    const sent=JSON.parse(String(options?.body));
    assert.deepEqual(sent,{
      access_key:"test-key",
      name:valid.name,email:valid.email,organization:valid.organization,
      reason:valid.reason,message:valid.message,subject:"Portfolio enquiry: A project idea",
    });
    return Response.json({success:true});
  };
  assert.equal(await sendWeb3Forms(contactSchema.parse(valid),"test-key",send),"accepted");
});

test("acceptance requires both successful HTTP status and literal provider success",async()=>{
  const payload=contactSchema.parse(valid);
  for (const [response,result] of [
    [Response.json({success:true}),"accepted"],
    [Response.json({success:false}),"rejected"],
    [Response.json({success:true},{status:403}),"forbidden"],
    [Response.json({success:false},{status:429}),"rate-limited"],
    [Response.json({success:true},{status:500}),"rejected"],
    [Response.json({success:"true"}),"unconfirmed"],
    [new Response("invalid"),"unconfirmed"],
  ] as const){
    assert.equal(await sendWeb3Forms(payload,"test-key",async()=>response),result);
  }
  assert.equal(await sendWeb3Forms(payload,"test-key",async()=>{throw Error("offline");}),"network-error");
});
