import {
  createLink,
  getAllLinks,
  getLinkByCode,
  deleteLink,
  incrementClick,
} from "../models/url.js";

import { isValidURL, isValidCode } from "../utils/validate.js";

// Generate random code when custom code is not provided
function generateCode(length = 7) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  return Array.from({ length })
    .map(() => chars[Math.floor(Math.random() * chars.length)])
    .join("");
}

// ---------------------------
// Create a short link
// ---------------------------
export async function handleCreateLink(req, res) {
  try {
    const { target_url, code } = req.body;

    // Validate URL
    if (!isValidURL(target_url)) {
      return res
        .status(400)
        .json({
          error: "Invalid URL format. Must include http:// or https://",
        });
    }

    let finalCode = code;

    // If custom code provided → validate format
    if (finalCode) {
      if (!isValidCode(finalCode)) {
        return res
          .status(400)
          .json({ error: "Code must match [A-Za-z0-9]{6,8}" });
      }
    } else {
      // Generate random code
      finalCode = generateCode();
    }

    // Check if code already exists
    const existing = await getLinkByCode(finalCode);
    if (existing) {
      return res.status(409).json({ error: "Custom code already exists" });
    }

    // Create link
    const newLink = await createLink(finalCode, target_url);
    return res.status(201).json(newLink);
  } catch (err) {
    console.error("Create link error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

// ---------------------------
// Get all links
// ---------------------------
export async function handleGetAllLinks(req, res) {
  try {
    const links = await getAllLinks();
    return res.status(200).json(links);
  } catch (err) {
    console.error("Get all links error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

// ---------------------------
// Get link stats
// ---------------------------
export async function handleGetLinkStats(req, res) {
  try {
    const { code } = req.params;

    const link = await getLinkByCode(code);

    if (!link) {
      return res.status(404).json({ error: "Code not found" });
    }

    return res.status(200).json(link);
  } catch (err) {
    console.error("Get link stats error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

// ---------------------------
// Delete link
// ---------------------------
export async function handleDeleteLink(req, res) {
  try {
    const { code } = req.params;

    const deleted = await deleteLink(code);

    if (deleted === 0) {
      return res.status(404).json({ error: "Code not found" });
    }

    return res.status(204).send();
  } catch (err) {
    console.error("Delete link error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

// ---------------------------
// Redirect handler
// ---------------------------
export async function handleRedirect(req, res) {
  try {
    const { code } = req.params;

    const link = await getLinkByCode(code);

    if (!link) {
      return res.status(404).send("Short URL not found");
    }

    // Update click count + last clicked timestamp
    await incrementClick(code);

    // Perform 302 redirect
    return res.redirect(302, link.target_url);
  } catch (err) {
    console.error("Redirect error:", err);
    return res.status(500).send("Server error");
  }
}
