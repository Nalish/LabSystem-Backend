import { Router } from "express";
import {
  getAllContacts,
  getContactById,
  createContact,
  deleteContact,
} from "../controllers/contactController";

const router = Router();

router.get("/", getAllContacts);
router.get("/:id", getContactById);
router.post("/", createContact);
router.delete("/:id", deleteContact);

export default router;
