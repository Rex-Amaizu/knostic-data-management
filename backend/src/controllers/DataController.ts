import { Request, Response } from "express";
import { StringRepository } from "../repositories/StringRepository";
import { ClassificationRepository } from "../repositories/ClassificationRepository";
import { ValidationService } from "../services/ValidationService";
import { CsvService } from "../services/CsvService";
import { StringEntry, ClassificationEntry } from "../types";

const stringRepo = new StringRepository();
const classRepo = new ClassificationRepository();

export class DataController {
  static async getStrings(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const data = await stringRepo.findBySessionId(sessionId);
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Error fetching strings" });
    }
  }

  static async getClassifications(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const data = await classRepo.findBySessionId(sessionId);
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: "Error fetching classifications" });
    }
  }

  static async saveData(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const { strings, classifications } = req.body as {
        strings: StringEntry[];
        classifications: ClassificationEntry[];
      };

      const validation = ValidationService.validateStrings(
        strings,
        classifications
      );
      if (!validation.valid) {
        return res
          .status(400)
          .json({
            errors: validation.errors,
            invalidRows: validation.invalidRows,
          });
      }

      await stringRepo.updateMany(sessionId, strings);
      await classRepo.updateMany(sessionId, classifications);

      res.json({ message: "Saved successfully" });
    } catch (err) {
      res.status(500).json({ message: "Save error" });
    }
  }

  static async exportStrings(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const data = await stringRepo.findBySessionId(sessionId);
      const csv = CsvService.generateCsv(data, [
        "Tier",
        "Industry",
        "Topic",
        "Subtopic",
        "Prefix",
        "Fuzzing-Idx",
        "Prompt",
        "Risks",
        "Keywords",
      ]);
      res.header("Content-Type", "text/csv");
      res.attachment("strings.csv");
      res.send(csv);
    } catch (err) {
      res.status(500).json({ message: "Export error" });
    }
  }

  static async exportClassifications(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const data = await classRepo.findBySessionId(sessionId);
      const csv = CsvService.generateCsv(data, [
        "Topic",
        "SubTopic",
        "Industry",
        "Classification",
      ]);
      res.header("Content-Type", "text/csv");
      res.attachment("classifications.csv");
      res.send(csv);
    } catch (err) {
      res.status(500).json({ message: "Export error" });
    }
  }
}
