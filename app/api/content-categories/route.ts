import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";

export async function GET() {
  try {
    return NextResponse.json(await backendRequest("/public/website/content-categories"));
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json({ data: [], message: detail.message }, { status: detail.status });
  }
}
