import { NextResponse } from "next/server";
import { isAxiosError } from "axios";
import { api } from "../../../api";

export async function PATCH(request: Request) {
  try {
    const body = await request.json();

    const { data } = await api.patch("/users/current/edit", body);

    return NextResponse.json(data);
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? {
          message: "Failed to update user",
        },
        {
          status: error.response?.status ?? 500,
        },
      );
    }

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
