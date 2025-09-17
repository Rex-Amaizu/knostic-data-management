import { Request, Response } from "express";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import { CsvService } from "../services/CsvService";
import { StringRepository } from "../repositories/StringRepository";
import { ClassificationRepository } from "../repositories/ClassificationRepository";
import { StringEntry, ClassificationEntry } from "../types";

const upload = multer({ storage: multer.memoryStorage() });

const stringRepo = new StringRepository();
const classRepo = new ClassificationRepository();

export class UploadController {
  static upload = [
    upload.fields([
      { name: "strings", maxCount: 1 },
      { name: "classifications", maxCount: 1 },
    ]),
    async (req: Request, res: Response) => {
      try {
        const sessionId = uuidv4();
        if (!req.files || Array.isArray(req.files)) {
          console.error("Invalid files:", req.files);
          return res
            .status(400)
            .json({
              message: "Both CSV files required",
              error: "Invalid file upload structure",
            });
        }

        const stringsFile = req.files["strings"]?.[0];
        const classificationsFile = req.files["classifications"]?.[0];

        if (!stringsFile || !classificationsFile) {
          console.error("Missing files:", {
            strings: !!stringsFile,
            classifications: !!classificationsFile,
          });
          return res.status(400).json({
            message: "Both CSV files required",
            error: `Missing ${!stringsFile ? "strings" : ""}${
              !stringsFile && !classificationsFile ? " and " : ""
            }${!classificationsFile ? "classifications" : ""} file(s)`,
          });
        }

        console.log("Files received:", {
          strings: stringsFile.originalname,
          classifications: classificationsFile.originalname,
        });

        const strings = await CsvService.parseStrings(stringsFile.buffer);
        const classifications = await CsvService.parseClassifications(
          classificationsFile.buffer
        );

        console.log("Parsed data:", {
          stringsCount: strings.length,
          classificationsCount: classifications.length,
        });

        // Save to Mongo
        await stringRepo.saveMany(strings.map((s) => ({ ...s, sessionId })));
        await classRepo.saveMany(
          classifications.map((c) => ({ ...c, sessionId }))
        );

        console.log("Data saved to MongoDB for session:", sessionId);

        res.json({ sessionId, strings, classifications });
      } catch (err: any) {
        console.error("Upload error:", err);
        res.status(500).json({
          message: "Failed to process upload",
          error: err.message || "Unknown error during parsing or saving",
        });
      }
    },
  ];
}
