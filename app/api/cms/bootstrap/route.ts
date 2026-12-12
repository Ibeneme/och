import { NextResponse } from "next/server";
import { getSiteBootstrapData } from "@/src/lib/cms/serverData";

export async function GET() {
  const data = await getSiteBootstrapData();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
