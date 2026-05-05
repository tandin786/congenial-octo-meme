import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    console.log("EMAIL:", email);
    console.log("PASSWORD INPUT:", password);

    // find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    console.log("USER FOUND:", user);

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    console.log("HASH IN DB:", user.password);

    // compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    console.log("PASSWORD VALID:", isPasswordValid);

    if (!isPasswordValid) {
      return Response.json(
        { error: "Invalid password" },
        { status: 401 }
      );
    }

    // generate token
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" }
    );

    return Response.json({ token });

  } catch (error) {
    console.log("LOGIN ERROR:", error);

    return Response.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}