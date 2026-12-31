import { siteConfig } from "@/config/site.config";
import crypto from "crypto"
import jwt, { type JwtPayload } from "jsonwebtoken";

function gen(host: string): string {
    return jwt.sign(
        {
            host,
        },
        process.env.JWT_SECRET!,
        {
            algorithm: "HS256",
            expiresIn: "1h"
        }
    )
}


export async function POST(request: Request) {
    const res = await request.json();
    if (!res.password) 
        return Response.json({ message: "Unauthorized", success: false }, { status: 401 });
    const host = request.headers.get("host")?.split(":")[0] ?? "";
    const domaindata = siteConfig[host] ?? null;
    if (!domaindata) 
        return Response.json({ message: "Unauthorized", success: false }, { status: 401 });
    if (!domaindata.newsletters)
        return Response.json({ message: "Unauthorized", success: false }, { status: 401 });
    const [salt, storedHash] = (process.env.PASSWORD ?? "").split(":")
    const hash = crypto.scryptSync(res.password, salt, 64)
    const buffer = Buffer.from(storedHash, 'hex')
    const result = crypto.timingSafeEqual(hash, buffer);
    if (!result) 
        return Response.json({ message: "Unauthorized", success: false }, { status: 401 });
    else {
        const token = await gen(host)
        return Response.json({ message: "Success", success: true, token: token }, { status: 200 });
    }
}