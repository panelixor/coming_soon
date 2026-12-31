import { siteConfig } from "@/config/site.config";
import { db } from "@/prisma/db";

export async function POST(request: Request) {
  const res = await request.json();
  const host = request.headers.get("host")?.split(":")[0] ?? "";
  const domaindata = siteConfig[host] ?? null;
  if (!domaindata)
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!domaindata.newsletters)
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  const email = String(res.email ?? "").trim().toLowerCase();
  const getEmail = await db.orm.public.subscriptions.where({
    email,
    domain: host,
  }).first()
  if (!getEmail) {
    await db.orm.public.subscriptions.create({
      email,
      domain: host
    })
  }
  return Response.json({ message: "Created Successfully", email }, { status: 201 });
}
