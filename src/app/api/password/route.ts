import { siteConfig } from "@/config/site.config";
import crypto from "crypto"

export async function POST(request: Request) {
    const res = await request.json();
    if (!res.password) 
        return Response.json({ error: "Unauthorized" }, { status: 401 });
    const host = request.headers.get("host")?.split(":")[0] ?? "";
    const domaindata = siteConfig[host] ?? null;
    if (!domaindata) 
        return Response.json({ error: "Unauthorized" }, { status: 401 });
    if (!domaindata.newsletters)
        return Response.json({ error: "Unauthorized" }, { status: 401 });
    const [salt, storedHash] = (process.env.PASSWORD ?? "").split(":")
    const hash = crypto.scryptSync(res.password, salt, 64)
    const buffer = Buffer.from(storedHash, 'hex')
    return crypto.timingSafeEqual(hash, buffer)
}