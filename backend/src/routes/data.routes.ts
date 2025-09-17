import { Router } from "express";
import { DataController } from "../controllers/DataController";

const router = Router();

router.get(
  "/:sessionId/strings",
  DataController.getStrings.bind(DataController)
);
router.get(
  "/:sessionId/classifications",
  DataController.getClassifications.bind(DataController)
);
router.put("/:sessionId/save", DataController.saveData.bind(DataController));
router.get(
  "/:sessionId/export/strings",
  DataController.exportStrings.bind(DataController)
);
router.get(
  "/:sessionId/export/classifications",
  DataController.exportClassifications.bind(DataController)
);

export default router;
