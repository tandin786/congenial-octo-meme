import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return Response.json({ error: "No token" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { userId: string };

    const user = await prisma.user.findUnique({
  where: { id: decoded.userId },
  select: {
    id: true,
    name: true,
    email: true,
    createdAt: true
  }
});

    return Response.json({ user });

  } catch (error) {
    return Response.json({ error: "Invalid token" }, { status: 401 });
  }
}

export async function PUT(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return Response.json({ error: "No token" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { userId: string };

    const body = await req.json();
    const { age, bio, gender } = body;

    const updatedUser = await prisma.user.update({
      where: { id: decoded.userId },
      data: {
        age,
        bio,
        gender,
      },
      select: {
        id: true,
        name: true,
        email: true,
        age: true,
        bio: true,
        gender: true,
        createdAt: true
      }
    });

    return Response.json({ user: updatedUser });

  } catch (error) {
  console.error("PROFILE UPDATE ERROR:", error);
  return Response.json(
    { error: error instanceof Error ? error.message : error },
    { status: 500 }
  )
}
}