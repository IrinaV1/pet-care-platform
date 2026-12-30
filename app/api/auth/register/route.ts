import { NextRequest, NextResponse } from "next/server";
import { api } from "../../api";

import { cookies } from "next/headers";

import { isAxiosError } from "axios";
import { logErrorResponse } from "../../_utils/utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const apiRes = await api.post("users/signup", body);

    if (apiRes.data?.token) {
      const cookieStore = await cookies();

      cookieStore.set("token", apiRes.data.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
    }
    const user = { ...apiRes.data };
    delete user.token;

    return NextResponse.json(user);
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data ?? error.message);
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
    logErrorResponse({ message: (error as Error).message });
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
