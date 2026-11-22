import { z } from "zod";

export const reasons = ["Internship opportunity","Job opportunity","Project collaboration","Research collaboration","General enquiry"] as const;
const header = (min:number,max:number) => z.string().trim().min(min).max(max).regex(/^[^\r\n\x00-\x1f\x7f]*$/, "Use a single line of text.");
export const contactSchema = z.object({
  name:header(2,100), email:z.email().max(254), organization:header(0,120),
  reason:z.enum(reasons), subject:header(3,140), message:z.string().trim().min(10).max(3000),
  botcheck:z.boolean().refine(value=>!value,"The submission could not be accepted.")
}).strict();
export type ContactValues = z.infer<typeof contactSchema>;
