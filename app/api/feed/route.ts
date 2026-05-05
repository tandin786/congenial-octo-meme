import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    // 🔐 No token → return empty feed safely
    if (!authHeader) {
      return Response.json({ users: [] }, { status: 200 });
    }

  const token = authHeader.split(" ")[1];

// 🚨 EXTRA SAFETY CHECK
if (!token || token === "null" || token === "undefined") {
  return Response.json({ users: [] }, { status: 200 });
}

    // 🔐 Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { userId: string };

    // 🧠 Get already swiped users (safe fallback)
    let excludedIds: string[] = [];

    try {
      const swipes = await prisma.swipe.findMany({
        where: {
          fromUserId: decoded.userId,
        },
        select: {
          toUserId: true,
        },
      });

      excludedIds = swipes.map((s) => s.toUserId);
    } catch (err) {
      console.log("⚠️ Swipe fetch failed:", err);
      excludedIds = [];
    }

    // 👥 Fetch users for feed
    const users = await prisma.user.findMany({
      where: {
        id: {
          notIn: [decoded.userId, ...excludedIds],
        },
      },
      select: {
        id: true,
        name: true,
        age: true,
        bio: true,
        gender: true,
      },
      take: 10,
    });

    return Response.json({ users: users || [] });

  } catch (error) {
    console.log("🔥 FEED ERROR:", error);

    // 🚨 NEVER crash frontend
    return Response.json({ users: [] }, { status: 200 });
  }
}