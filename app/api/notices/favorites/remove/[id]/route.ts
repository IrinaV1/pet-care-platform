import { NextResponse } from "next/server";
import { isAxiosError } from "axios";
import { api } from "../../../../api";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function DELETE(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const { data } = await api.delete(`/notices/favorites/remove/${id}`);

    return NextResponse.json(data);
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        error.response?.data ?? { message: "Failed to remove favorite" },
        { status: error.response?.status ?? 500 },
      );
    }

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
