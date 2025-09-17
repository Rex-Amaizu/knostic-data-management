import mongoose from "mongoose";
import { StringEntry } from "../types";

const stringSchema = new mongoose.Schema({
  Tier: String,
  Industry: String,
  Topic: String,
  Subtopic: String,
  Prefix: String,
  "Fuzzing-Idx": String,
  Prompt: String,
  Risks: String,
  Keywords: String,
  sessionId: String,
  _error: String,
});

const StringModel = mongoose.model<StringEntry>("StringEntry", stringSchema);

export class StringRepository {
  async saveMany(entries: StringEntry[]): Promise<void> {
    if (entries.length === 0) {
      throw new Error("No string entries to save");
    }
    console.log("Saving string entries:", entries.length);
    try {
      await StringModel.deleteMany({ sessionId: entries[0].sessionId });
      await StringModel.insertMany(entries);
      console.log("String entries saved");
    } catch (err: any) {
      console.error("String save error:", err);
      throw new Error(
        `Failed to save string entries: ${err.message || "Unknown error"}`
      );
    }
  }

  async findBySessionId(sessionId: string): Promise<StringEntry[]> {
    try {
      const entries = await StringModel.find({ sessionId }).exec();
      console.log(
        `Found ${entries.length} string entries for sessionId: ${sessionId}`
      );
      return entries;
    } catch (err: any) {
      console.error("Find string entries error:", err);
      throw new Error(
        `Failed to find string entries: ${err.message || "Unknown error"}`
      );
    }
  }

  async updateMany(sessionId: string, entries: StringEntry[]): Promise<void> {
    if (entries.length === 0) {
      throw new Error("No string entries to update");
    }
    console.log("Updating string entries:", entries.length);
    try {
      await StringModel.deleteMany({ sessionId });
      await StringModel.insertMany(
        entries.map((entry) => ({ ...entry, sessionId }))
      );
      console.log("String entries updated");
    } catch (err: any) {
      console.error("Update string entries error:", err);
      throw new Error(
        `Failed to update string entries: ${err.message || "Unknown error"}`
      );
    }
  }
}
