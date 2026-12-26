
import { getSiteConfig } from "@/lib/sites";
import ComingSoon from "./coming-soon";

export default async function Home() {
  const getSite = await getSiteConfig();

  if (!getSite) return null;
  return <ComingSoon site={getSite}/>
}
