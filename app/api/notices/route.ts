import { NextRequest, NextResponse } from "next/server";
import { api } from "../api";
import { isAxiosError } from "axios";
import { logErrorResponse } from "../_utils/utils";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const res = await api.get("/notices", {
      params: {
        page: searchParams.get("page") ?? 1,
        limit: searchParams.get("limit") ?? 6,
        keyword: searchParams.get("keyword") ?? undefined,
        category: searchParams.get("category") ?? undefined,
        species: searchParams.get("species") ?? undefined,
        sex: searchParams.get("sex") ?? undefined,
        locationId: searchParams.get("locationId") ?? undefined,
        byDate: searchParams.get("byDate") ?? undefined,
        byPrice: searchParams.get("byPrice") ?? undefined,
        byPopularity: searchParams.get("byPopularity") ?? undefined,
      },
    });

    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    if (isAxiosError(error)) {
      logErrorResponse(error.response?.data);

      return NextResponse.json(
        { error: error.message },
        { status: error.response?.status ?? 500 },
      );
    }

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
