import { Router } from "express";
import { requireAuth } from "@clerk/express";
import * as commentController from "../controllers/commentController";

const router = Router();

// POST /api/comments/:productId - 댓글 추가
router.post("/:productId", requireAuth(), commentController.createComment);

router.delete("/:commentId", requireAuth(), commentController.deleteComment);

export default router;