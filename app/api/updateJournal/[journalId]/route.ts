import { connectDB } from "@/app/api/mongodb";
import Journal from "@/models/Journal";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import { decodeToken } from "@/app/api/auth";

export const reqSchema = z.object({
  title: z.string().optional(),
  content: z.string().optional(),
  mood: z
    .enum([
      "happy",
      "sad",
      "neutral",
      "angry",
      "awesome",
      "tired",
      "confused",
      "scared",
    ])
    .optional(),
  date: z.string().optional(),
});

export async function PUT(
  req: NextRequest,
  { params }: { params: { journalId: string } }
) {
  const token = req.headers.get("Authorization")?.split(" ")[1];
  if (!token)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();

    const decodedToken = await decodeToken(token);
    if (!decodedToken)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const journalId = params.journalId;
    if (!journalId)
      return NextResponse.json(
        { message: "Journal ID is required" },
        { status: 400 }
      );

    const body = await req.json();

    const parsedBody = reqSchema.safeParse(body);
    if (!parsedBody.success) {
      console.log(parsedBody.error);

      return NextResponse.json(
        { message: "Invalid request data" },
        { status: 400 }
      );
    }

    const journal = await Journal.findById(journalId);
    if (!journal)
      return NextResponse.json(
        { message: "Journal not found" },
        { status: 404 }
      );

    const updatedJournal = await Journal.findByIdAndUpdate(
      journalId,
      { $set: parsedBody.data },
      { new: true }
    );

    if (!updatedJournal)
      return NextResponse.json(
        { message: "Failed to update journal" },
        { status: 500 }
      );

    return NextResponse.json({
      message: "Journal updated successfully",
      journal: updatedJournal,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
