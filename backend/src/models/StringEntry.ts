import { Schema, model, Document } from "mongoose";

export interface IStringEntry extends Document {
  sessionId: string;
  Tier: string;
  Industry: string;
  Topic: string;
  Subtopic: string;
  Prefix: string;
  "Fuzzing-Idx": string;
  Prompt: string;
  Risks: string;
  Keywords: string;
}

const StringEntrySchema = new Schema<IStringEntry>({
  sessionId: { type: String, required: true },
  Tier: { type: String, required: true },
  Industry: { type: String, required: true },
  Topic: { type: String, required: true },
  Subtopic: { type: String, required: true },
  Prefix: { type: String, required: true },
  "Fuzzing-Idx": { type: String, required: true },
  Prompt: { type: String, required: true },
  Risks: { type: String, required: true },
  Keywords: { type: String, required: true },
});

export default model<IStringEntry>("StringEntry", StringEntrySchema);
