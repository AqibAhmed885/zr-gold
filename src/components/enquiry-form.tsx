"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(7, "Enter a valid phone number."),
  primary: z.string().min(1, "Choose an option."),
  secondary: z.string().optional(), details: z.string().min(12, "Please add at least 12 characters."),
  date: z.string().optional(), budget: z.string().optional(), consent: z.literal(true, { error: "Consent is required." }),
});
type Values = z.infer<typeof schema>;
type Kind = "contact" | "sell" | "refining" | "custom" | "order";

const configs: Record<Kind, { title: string; primary: string; options: string[]; secondary: string; details: string; button: string }> = {
  contact: { title: "Send a contact enquiry", primary: "Enquiry type", options: ["Product question","Cash for Gold","Refining","Custom Jewellery","Bullion","General Enquiry"], secondary: "Subject or order reference (optional)", details: "Message", button: "Prepare contact enquiry" },
  sell: { title: "Request an evaluation", primary: "Item type", options: ["Gold jewellery","Silver jewellery","Broken jewellery","Coins or bars","Precious-metal scrap","Other selected item"], secondary: "Estimated metal, purity, weight and number of items", details: "Describe the items and their condition", button: "Save evaluation request" },
  refining: { title: "Refining enquiry", primary: "Material type", options: ["Gold material","Silver material","Jewellery scrap","Mixed precious-metal material","Trade quantity"], secondary: "Customer type, estimated weight and expected purity", details: "Describe the material and preferred settlement", button: "Save refining enquiry" },
  custom: { title: "Start a custom jewellery enquiry", primary: "Jewellery type", options: ["Ring","Chain","Necklace","Bracelet","Earrings","Pendant","Other"], secondary: "Preferred metal, purity, stone and size", details: "Describe your design inspiration", button: "Save design enquiry" },
  order: { title: "Submit Order Enquiry", primary: "Preferred contact method", options: ["Email","Phone"], secondary: "Cart summary", details: "Notes", button: "Prepare order enquiry" },
};

export function EnquiryForm({ kind, cartSummary }: { kind: Kind; cartSummary?: string }) {
  const config = configs[kind]; const [status,setStatus]=useState<"idle"|"loading"|"done">("idle");
  const { register, handleSubmit, formState: { errors }, reset } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { primary:"", secondary: cartSummary || "", consent: false as true } });
  const onSubmit = async (values: Values) => { setStatus("loading"); await new Promise((resolve)=>setTimeout(resolve,650)); const { consent: _consent, ...draft } = values; void _consent; localStorage.setItem(`zr-${kind}-draft`, JSON.stringify({ ...draft, savedAt: new Date().toISOString() }));
    /*
     * BACKEND TODO — keep disabled until an approved API endpoint is available.
     * await fetch("/api/enquiries", {
     *   method: "POST",
     *   headers: { "Content-Type": "application/json" },
     *   body: JSON.stringify(values),
     * });
     */
    setStatus("done"); reset(); };
  if(status==="done") return <div className="success-box" role="status"><h3>Your enquiry draft is ready</h3><p>The details are saved in this browser. Please call ZR Gold to continue your enquiry.</p><button className="button outline" onClick={()=>setStatus("idle")}>Create another draft</button></div>;
  return <div className="form-card"><p className="eyebrow">Secure enquiry interface</p><h2>{config.title}</h2><form className="form-grid" noValidate onSubmit={handleSubmit(onSubmit)}>
    <Field label="Full name" error={errors.fullName?.message}><input {...register("fullName")} autoComplete="name" aria-invalid={!!errors.fullName}/></Field>
    <Field label="Email" error={errors.email?.message}><input {...register("email")} type="email" autoComplete="email" aria-invalid={!!errors.email}/></Field>
    <Field label="Phone" error={errors.phone?.message}><input {...register("phone")} type="tel" autoComplete="tel" aria-invalid={!!errors.phone}/></Field>
    <Field label={config.primary} error={errors.primary?.message}><select {...register("primary")} aria-invalid={!!errors.primary}><option value="">Select one</option>{config.options.map((option)=><option key={option}>{option}</option>)}</select></Field>
    <Field wide label={config.secondary} error={errors.secondary?.message}><input {...register("secondary")} /></Field>
    {kind !== "contact" && <Field label={kind==="custom"?"Preferred completion date":"Preferred contact date"}><input {...register("date")} type="date" /></Field>}
    {kind === "custom" && <Field label="Budget range"><select {...register("budget")}><option value="">Select a range</option><option>Under $1,000 CAD</option><option>$1,000–$2,500 CAD</option><option>$2,500–$5,000 CAD</option><option>$5,000+ CAD</option></select></Field>}
    <Field wide label={config.details} error={errors.details?.message}><textarea {...register("details")} rows={6} aria-invalid={!!errors.details}/></Field>
    <Field wide label="Attachment interface (not uploaded in demo)"><input type="file" multiple aria-describedby="file-help"/><small id="file-help">Files are not stored or transmitted.</small></Field>
    <label className="check wide"><input type="checkbox" {...register("consent")}/> <span>I consent to the future handling of this enquiry according to the <Link href="/privacy-policy"><u>Privacy Policy</u></Link>. <b>Required.</b>{errors.consent && <span className="error" role="alert"> {errors.consent.message}</span>}</span></label>
    <button disabled={status==="loading"} className="button gold wide" type="submit">{status==="loading"?"Preparing demo…":config.button}</button>
  </form></div>;
}

function Field({ label, error, wide, children }: { label:string; error?:string; wide?:boolean; children:React.ReactNode }) { return <div className={`form-field ${wide?"wide":""}`}><label>{label} {label.includes("optional")||label.includes("Attachment")?"":"*"}</label>{children}{error&&<div className="error" role="alert">{error}</div>}</div>; }
