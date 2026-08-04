"use client";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
export default function ErrorPage({reset}:{error:Error&{digest?:string};reset:()=>void}){return <section className="section"><div className="container empty-state"><AlertCircle/><h1 style={{fontSize:'4rem'}}>Something interrupted the experience.</h1><p>Try this page again or return to the ZR Gold homepage.</p><button className="button gold" onClick={reset}>Try again</button> <Link className="button outline" href="/">Go home</Link></div></section>}
