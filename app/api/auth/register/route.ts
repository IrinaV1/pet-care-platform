import { NextRequest, NextResponse } from "next/server";
import { api, ApiError } from "../../api";

import { cookies } from "next/headers";
import { parseSetCookie } from "cookie";
import { isAxiosError } from "axios";
import { logErrorResponse } from "../../_utils/utils";

export async function POST(req: NextRequest) {
  const body = await req.json();
  try {
    const apiRes = await api.post("users/signup", body);

    const cookieStore = await cookies();

    cookieStore.set("token", apiRes.data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    const user = { ...apiRes.data };
    delete user.token;

    return NextResponse.json(user);
  } catch (error) {
    const apiError = error as ApiError;

    return NextResponse.json(
      {
        error:
          apiError.response?.data?.message ??
          apiError.response?.data?.error ??
          apiError.message,
      },
      { status: apiError.response?.status ?? 500 },
    );
  }
}
