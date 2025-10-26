import Journal from "@/models/Journal";
import { connectDB } from "../mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();
    const journals = await Journal.find({});
    return NextResponse.json(journals, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to fetch journals" },
      { status: 500 }
    );
  }
}
