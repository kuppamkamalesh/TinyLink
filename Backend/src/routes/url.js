import express from "express";
import {
  handleCreateLink,
  handleGetAllLinks,
  handleGetLinkStats,
  handleDeleteLink,
} from "../controllers/url.js";

const router = express.Router();

// POST /api/links — create short link
router.post("/", handleCreateLink);

// GET /api/links — list all links
router.get("/", handleGetAllLinks);

// GET /api/links/:code — stats for one code
router.get("/:code", handleGetLinkStats);

// DELETE /api/links/:code — delete link
router.delete("/:code", handleDeleteLink);

export default router;
