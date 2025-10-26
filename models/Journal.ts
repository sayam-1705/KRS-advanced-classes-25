import mongoose from "mongoose";

const journalSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  mood: {
    type: String,
    required: true,
    enum: [
      "happy",
      "sad",
      "neutral",
      "angry",
      "awesome",
      "tired",
      "confused",
      "scared",
    ],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

export default mongoose.models.Journal ||
  mongoose.model("Journal", journalSchema);
