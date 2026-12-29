import { Router } from "express";
import { BookReviewController } from "../controllers/book-review.controller";
import { authHandler } from "../utils/auth-handler.utils";

const router = Router();
const bookReviewController = new BookReviewController();

router.get("/:id", async (req, res, next) =>
  bookReviewController.getBookReviews(res, req, next),
);

router.post(
  "/",
  authHandler((req, res, next) =>
    bookReviewController.createBookReview(req, res, next),
  ),
);

router.patch(
  "/:id",
  authHandler((req, res, next) =>
    bookReviewController.updateBookReview(req, res, next),
  ),
);

export default router;
