import mongoose from "mongoose";

const visitingCardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      unique: true, // one card per user
    },
    fullName: String,
    jobTitle: String,
    companyName: String,
    email: String,
    phone: String,
    website: String,
    linkedin: String,
    github: String,
  },
  { timestamps: true }
);

export default mongoose.model("VisitingCard", visitingCardSchema);
