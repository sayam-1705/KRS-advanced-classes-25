import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/app/api/mongodb";
import z from "zod";
import Journal from "@/models/Journal";
import { decodeToken } from "@/app/api/auth";
import User from "@/models/User";

export const reqSchema = z.object({
  title: z.string(),
  content: z.string(),
  mood: z.enum([
    "happy",
    "sad",
    "neutral",
    "angry",
    "awesome",
    "tired",
    "confused",
    "scared",
  ]),
  date: z.string().date(),
});

export async function POST(req: NextRequest) {
  const token = req.headers.get("Authorization")?.split(" ")[1];
  if (!token)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();

    const decodedToken = await decodeToken(token);
    if (!decodedToken)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();

    const user = await User.findById(decodedToken.id);
    if (!user)
      return NextResponse.json({ error: "User not found" }, { status: 404 });

    const parsedBody = reqSchema.safeParse(body);
    if (!parsedBody.success) {
      console.log(parsedBody.error);
      return NextResponse.json(
        { error: "Invalid request data" },
        { status: 400 }
      );
    }

    const { title, content, mood, date } = parsedBody.data;

    const newJournal = new Journal({
      title,
      content,
      mood,
      date: new Date(date),
      userId: user._id,
    });

    await newJournal.save();

    return NextResponse.json(
      { message: "Journal created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
