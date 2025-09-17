import mongoose from "mongoose";
import { ClassificationEntry } from "../types";

const classificationSchema = new mongoose.Schema({
  Topic: String,
  SubTopic: String,
  Industry: String,
  Classification: String,
  sessionId: String,
});

const ClassificationModel = mongoose.model<ClassificationEntry>(
  "ClassificationEntry",
  classificationSchema
);

export class ClassificationRepository {
  async saveMany(entries: ClassificationEntry[]): Promise<void> {
    if (entries.length === 0) {
      throw new Error("No classification entries to save");
    }
    console.log("Saving classification entries:", entries.length);
    try {
      await ClassificationModel.deleteMany({ sessionId: entries[0].sessionId });
      await ClassificationModel.insertMany(entries);
      console.log("Classification entries saved");
    } catch (err: any) {
      console.error("Classification save error:", err);
      throw new Error(
        `Failed to save classification entries: ${
          err.message || "Unknown error"
        }`
      );
    }
  }

  async findBySessionId(sessionId: string): Promise<ClassificationEntry[]> {
    try {
      const entries = await ClassificationModel.find({ sessionId }).exec();
      console.log(
        `Found ${entries.length} classification entries for sessionId: ${sessionId}`
      );
      return entries;
    } catch (err: any) {
      console.error("Find classification entries error:", err);
      throw new Error(
        `Failed to find classification entries: ${
          err.message || "Unknown error"
        }`
      );
    }
  }

  async updateMany(
    sessionId: string,
    entries: ClassificationEntry[]
  ): Promise<void> {
    if (entries.length === 0) {
      throw new Error("No classification entries to update");
    }
    console.log("Updating classification entries:", entries.length);
    try {
      await ClassificationModel.deleteMany({ sessionId });
      await ClassificationModel.insertMany(
        entries.map((entry) => ({ ...entry, sessionId }))
      );
      console.log("Classification entries updated");
    } catch (err: any) {
      console.error("Update classification entries error:", err);
      throw new Error(
        `Failed to update classification entries: ${
          err.message || "Unknown error"
        }`
      );
    }
  }
}
