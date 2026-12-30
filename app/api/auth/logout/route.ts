import { NextResponse } from "next/server";
import { api } from "../../api";
import { cookies } from "next/headers";
import { isAxiosError } from "axios";

export async function POST() {
  try {
    await api.post("users/signout");

    const cookieStore = await cookies();

    cookieStore.delete("token");

    return NextResponse.json(
      { message: "Logged out successfully" },
      { status: 200 },
    );
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        {
          error:
            error.response?.data?.message ??
            error.response?.data?.error ??
            error.message,
        },
        { status: error.response?.status ?? 500 },
      );
    }

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
