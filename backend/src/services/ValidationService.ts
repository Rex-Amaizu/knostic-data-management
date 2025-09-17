import { StringEntry, ClassificationEntry } from "../types";

export class ValidationService {
  static validateStrings(
    strings: StringEntry[],
    classifications: ClassificationEntry[]
  ): {
    valid: boolean;
    errors: { rowIndex: number; message: string }[];
    invalidRows: string[];
  } {
    const classMap = new Map<string, boolean>();
    classifications.forEach((c) => {
      const key = `${c.Topic}-${c.SubTopic}-${c.Industry}`;
      classMap.set(key, true);
    });

    const errors: { rowIndex: number; message: string }[] = [];
    const invalidRows: string[] = [];

    strings.forEach((s, idx) => {
      const key = `${s.Topic}-${s.Subtopic}-${s.Industry}`;
      if (!classMap.has(key)) {
        errors.push({
          rowIndex: idx,
          message: `Invalid combo: ${key} not in classifications`,
        });
        invalidRows.push(s._id || idx.toString());
      }
    });

    return { valid: errors.length === 0, errors, invalidRows };
  }
}
