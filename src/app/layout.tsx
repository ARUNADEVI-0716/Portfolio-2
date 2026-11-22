import type { Metadata } from "next";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { siteUrl } from "@/lib/site-url";

const title = "Arunadevi M | Software Developer & AI/ML Enthusiast";
const description = "Computer Science and Engineering student in Chennai building full-stack software and exploring applied AI, agentic systems, and intelligent software engineering.";
export const metadata: Metadata = {
  title: {default:title,template:"%s | Arunadevi M"},
  description,
  metadataBase:new URL(siteUrl ?? "http://localhost:3000"),
  openGraph:{title,description,type:"website",siteName:"Arunadevi M · The Developer’s Studio"},
  twitter:{card:"summary_large_image"},
};

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body id="top"><a className="skip" href="#main">Skip to content</a><Navigation/>{children}<Footer/></body></html>;
}
