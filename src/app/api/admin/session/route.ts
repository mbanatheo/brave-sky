import { NextResponse } from "next/server";
import { getCurrentUser, isAdminUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  const isAdmin = isAdminUser(user);

  return NextResponse.json(
    {
      authenticated: Boolean(user),
      isAdmin,
      email: user?.email ?? null,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}
