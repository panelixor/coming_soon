import { getSiteConfig } from "@/lib/sites";
import Image from "next/image";

export default async function Home() {
  const getSite = await getSiteConfig();
  if (!getSite) return null;
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-screen gap-4">
      <Image
        src={getSite.logoUrl}
        alt="LOGO"
        width={200}
        height={200}
        className="h-auto max-w-full aspect-square rounded-2xl"
      />
      <div>
        <h1 
          className="text-[40px] font-bold"
          style={
            getSite ? 
              {
                color: getSite.textColor
              } :
              undefined
          }
        >
          Coming Soon
        </h1>
        <p 
          className="text-[17px] w-100"
          style={
            getSite ? 
              {
                color: getSite.textColor
              } :
              undefined
          }
        >
          We're working hard to bring you something amazing. Stay tuned for
          updates!
        </p>
      </div>
    </div>
  );
}
