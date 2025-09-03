// routes/newsTickerRoutes.ts
import express from "express";
import {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews
} from "../controllers/newstickerController";

const router = express.Router();

router.route("/")
  .get(getAllNews)
  .post(createNews);

router.route("/:id")
  .get(getNewsById)
  .put(updateNews)
  .delete(deleteNews);

export default router;
