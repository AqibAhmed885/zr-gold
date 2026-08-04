import Image from "next/image";
import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`logo ${light ? "light" : ""}`} aria-label="ZR Gold home"><Image className="logo-image" src="/images/brand/zr-gold-logo.png" alt="" width={52} height={52} priority/><span><b>ZR</b> GOLD<small>PRECIOUS METALS</small></span></Link>;
}
