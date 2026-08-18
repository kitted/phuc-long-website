import { NextResponse } from "next/server";
import { backendError, backendRequest } from "@/app/lib/backend";

export async function GET(request: Request) {
  const group = new URL(request.url).searchParams.get("group");
  try {
    return NextResponse.json(await backendRequest(`/public/website/config${group ? `?group=${encodeURIComponent(group)}` : ""}`));
  } catch (error) {
    const detail = backendError(error);
    return NextResponse.json({ data: {}, message: detail.message }, { status: detail.status });
  }
}
