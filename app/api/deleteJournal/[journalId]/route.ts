import { connectDB } from "@/app/api/mongodb";
import Journal from "@/models/Journal";
import { NextRequest, NextResponse } from "next/server";
import { decodeToken } from "@/app/api/auth";

export async function DELETE(
  req: NextRequest,
  { params }: { params: { journalId: string } }
) {
  const token = req.headers.get("Authorization")?.split(" ")[1];
  if (!token)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    await connectDB();

    const decodedToken = await decodeToken(token);
    if (!decodedToken)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const journalId = params.journalId;
    console.log(journalId);

    if (!journalId)
      return NextResponse.json(
        { error: "Journal ID is required" },
        { status: 400 }
      );

    const journal = await Journal.findOne({ _id: journalId });
    if (!journal)
      return NextResponse.json({ error: "Journal not found" }, { status: 404 });

    await Journal.findByIdAndDelete(journalId);

    return NextResponse.json(
      { message: "Journal deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
