import { api } from "@/app/api/api";
import { NextRequest, NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_req: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const { data } = await api.delete(`/users/current/pets/remove/${id}`);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Remove pet error:", error);

    return NextResponse.json(
      { message: "Failed to remove pet" },
      { status: 500 },
    );
  }
}
