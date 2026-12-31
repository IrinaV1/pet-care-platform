import { NextResponse } from "next/server";
import { isAxiosError } from "axios";
import { api } from "../../api";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    const { data } = await api.get(`/notices/${id}`);

    return NextResponse.json(data);
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? {
          message: "Failed to get notice",
        },
        { status: error.response?.status ?? 500 },
      );
    }
    if (isAxiosError(error)) {
      console.log("Backend status:", error.response?.status);
      console.log("Backend URL:", error.config?.url);
      console.log("Backend response:", error.response?.data);

      return NextResponse.json(
        error.response?.data ?? {
          message: "Failed to get notice",
        },
        { status: error.response?.status ?? 500 },
      );
    }
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
