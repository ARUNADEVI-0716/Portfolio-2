import test from "node:test";
import assert from "node:assert/strict";
import { answerByte } from "../src/lib/byte";

test("Byte answers with portfolio facts and a source link",()=>{
  const education=answerByte("Where does she study?");
  assert.match(education.text,/Sri Venkateswara College/);
  assert.equal(education.href,"#about");
  assert.equal(answerByte("Tell me about her internships").href,"#experience");
});

test("Byte resolves a project follow-up and declines unknown details",()=>{
  const next=answerByte("What tech does it use?","Sovereign AI Workbench");
  assert.match(next.text,/ChromaDB/);
  assert.equal(next.href,"/projects/sovereign-ai-workbench");
  assert.match(answerByte("What is her home address?").text,/professional details/);
  assert.match(answerByte("Who won the world cup?").text,/don’t have an answer/);
});
