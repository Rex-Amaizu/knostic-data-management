import csvParser from "csv-parser";
import { Parser } from "json2csv";
import { Readable } from "stream";
import { StringEntry, ClassificationEntry } from "../types";

export class CsvService {
  static async parseStrings(
    csvBuffer: Buffer
  ): Promise<Omit<StringEntry, "_id" | "_error">[]> {
    return new Promise((resolve, reject) => {
      if (!csvBuffer || csvBuffer.length === 0) {
        return reject(new Error("Strings CSV file is empty"));
      }

      const results: Omit<StringEntry, "_id" | "_error">[] = [];
      const requiredFields = [
        "Tier",
        "Industry",
        "Topic",
        "Subtopic",
        "Prefix",
        "Fuzzing-Idx",
        "Prompt",
        "Risks",
        "Keywords",
      ];

      Readable.from(csvBuffer)
        .pipe(csvParser())
        .on("data", (data: Record<string, any>) => {
          console.log("Raw strings data:", data);
          const missingFields = requiredFields.filter(
            (field) => !(field in data)
          );
          if (missingFields.length > 0) {
            return reject(
              new Error(
                `Invalid strings row, missing fields: ${missingFields.join(
                  ", "
                )}`
              )
            );
          }
          results.push(data as Omit<StringEntry, "_id" | "_error">);
        })
        .on("end", () => {
          if (results.length === 0) {
            return reject(new Error("No valid data parsed from strings CSV"));
          }
          console.log("Parsed strings count:", results.length);
          resolve(results);
        })
        .on("error", (err) => {
          console.error("Strings parse error:", err);
          reject(new Error(`Failed to parse strings CSV: ${err.message}`));
        });
    });
  }

  static async parseClassifications(
    csvBuffer: Buffer
  ): Promise<Omit<ClassificationEntry, "_id">[]> {
    return new Promise((resolve, reject) => {
      if (!csvBuffer || csvBuffer.length === 0) {
        return reject(new Error("Classifications CSV file is empty"));
      }

      const results: Omit<ClassificationEntry, "_id">[] = [];
      const requiredFields = [
        "Topic",
        "SubTopic",
        "Industry",
        "Classification",
      ];

      Readable.from(csvBuffer)
        .pipe(csvParser())
        .on("data", (data: Record<string, any>) => {
          console.log("Raw classifications data:", data);
          const missingFields = requiredFields.filter(
            (field) => !(field in data)
          );
          if (missingFields.length > 0) {
            return reject(
              new Error(
                `Invalid classifications row, missing fields: ${missingFields.join(
                  ", "
                )}`
              )
            );
          }
          results.push(data as Omit<ClassificationEntry, "_id">);
        })
        .on("end", () => {
          if (results.length === 0) {
            return reject(
              new Error("No valid data parsed from classifications CSV")
            );
          }
          console.log("Parsed classifications count:", results.length);
          resolve(results);
        })
        .on("error", (err) => {
          console.error("Classifications parse error:", err);
          reject(
            new Error(`Failed to parse classifications CSV: ${err.message}`)
          );
        });
    });
  }

  static generateCsv(data: Record<string, any>[], fields: string[]): string {
    const parser = new Parser({ fields });
    return parser.parse(data);
  }
}
