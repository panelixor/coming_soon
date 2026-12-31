import { siteConfig } from "@/config/site.config";
import { db } from "@/prisma/db";
import jwt, { type JwtPayload } from "jsonwebtoken";

function verify(token: string, host: string): boolean {
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!, {
            algorithms: ["HS256"],
        }) as JwtPayload;

        if (host !== undefined && payload.host !== host) {
            return false
        }
        return true;
    } catch {
        return false;
    }
}

export async function POST(request: Request) {
    const host = request.headers.get("host")?.split(":")[0] ?? "";
    const auth = request.headers.get("Authorization")
    if (!auth?.startsWith("Bearer "))
        return Response.json({ message: "Fetched Successfully", data: [] }, { status: 200 });
    const token = auth.slice(7);
    const verification = verify(token, host);
    if (!verification)
        return Response.json({ message: "Fetched Successfully", data: [] }, { status: 200 });
    const domaindata = siteConfig[host] ?? null;
    if (!domaindata.newsletters)
        return Response.json({ message: "Fetched Successfully", data: [] }, { status: 200 });
    const data = await db.orm.public.subscriptions
        .select("email", "domain", "isDeleted", "createdAt", "updatedAt")
        .where({
            domain: host
        })
        .all() ?? []
        
    return Response.json({ message: "Fetched Successfully", data }, { status: 200 });
}