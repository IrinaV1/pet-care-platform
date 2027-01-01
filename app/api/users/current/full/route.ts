import { NextResponse } from "next/server";
import { api } from "@/app/api/api";

export async function GET() {
  try {
    const res = await api.get("/users/current/full");

    return NextResponse.json(res.data);
  } catch (error) {
    console.error("Failed to get current user full:", error);

    return NextResponse.json(
      { message: "Failed to get current user full" },
      { status: 500 },
    );
  }
}
