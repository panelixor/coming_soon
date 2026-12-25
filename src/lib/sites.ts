import { headers } from "next/headers"
import { siteTypes } from "../types/site.types"
import { siteConfig } from "@/config/site.config";

export async function getSiteConfig(): Promise<siteTypes | null> {
    const host = (await headers()).get("host")?.split(":")[0] ?? "";
    return siteConfig[host] ?? null;
}