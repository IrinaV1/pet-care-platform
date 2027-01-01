import { api } from "@/app/api/api";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { data } = await api.post("/users/current/pets/add", body);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Add pet error:", error);

    return NextResponse.json({ message: "Failed to add pet" }, { status: 500 });
  }
}
