import express from "express";
import { handleRedirect } from "../controllers/url.js";

const router = express.Router();

// GET /:code → redirect to target URL
router.get("/:code", handleRedirect);

export default router;
