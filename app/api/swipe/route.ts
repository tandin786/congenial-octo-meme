import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return Response.json({ error: "No token" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      userId: string;
    };

    const { toUserId, action } = await req.json();

    // 1. Save swipe
    const swipe = await prisma.swipe.create({
      data: {
        fromUserId: decoded.userId,
        toUserId,
        action,
      },
    });

    // 2. Check if match exists
    const match = await prisma.swipe.findFirst({
      where: {
        fromUserId: toUserId,
        toUserId: decoded.userId,
        action: "LIKE",
      },
    });

    if (action === "LIKE" && match) {
      return Response.json({
        message: "It's a MATCH ❤️",
      });
    }

    return Response.json({ swipe });
  } catch (error) {
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}