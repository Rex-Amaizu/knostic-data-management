import { Schema, model, Document } from "mongoose";

export interface IClassificationEntry extends Document {
  sessionId: string;
  Topic: string;
  SubTopic: string;
  Industry: string;
  Classification: string;
}

const ClassificationEntrySchema = new Schema<IClassificationEntry>({
  sessionId: { type: String, required: true },
  Topic: { type: String, required: true },
  SubTopic: { type: String, required: true },
  Industry: { type: String, required: true },
  Classification: { type: String, required: true },
});

export default model<IClassificationEntry>(
  "ClassificationEntry",
  ClassificationEntrySchema
);
