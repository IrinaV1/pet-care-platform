import { NextResponse } from "next/server";
import { api } from "@/app/api/api";
import { isAxiosError } from "axios";

export async function GET() {
  try {
    const res = await api.get("/users/current/full");

    return NextResponse.json(res.data);
  } catch (error) {
    if (isAxiosError(error)) {
      console.error("GET CURRENT USER FULL:", error.message);
      console.error("API STATUS:", error.response?.status);
      console.error("API DATA:", error.response?.data);
    } else {
      console.error("GET CURRENT USER FULL:", error);
    }

    return NextResponse.json(
      { message: "Failed to get current user full" },
      { status: 500 },
    );
  }
}
