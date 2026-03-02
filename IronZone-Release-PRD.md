# 📋 PRODUCT REQUIREMENTS DOCUMENT
## IronZone Fitness Template — Gumroad Release Preparation

> **Assigned To:** Antigravity Dev Team
> **Version:** 1.0 | **Date:** March 2026 | **Status:** ⚠️ NOT READY — Fixes Required

---

## 🗂️ Project Meta

| Field | Details |
|---|---|
| Document Type | Pre-Release Cleanup PRD |
| Product | IronZone React Gym Website Template |
| Platform | Gumroad (Digital Product Marketplace) |
| Current Status | ⚠️ NOT READY — Fixes Required Before Upload |
| Target Status | ✅ Ready for Gumroad Publish |
| Deadline | Before First Gumroad Upload |
| Assigned To | Antigravity Dev Team |
| Reported By | Product Owner |

---

## 1. Overview

The IronZone Fitness Club template is a premium MERN stack gym website built with React, Vite, Node.js, Express, and MongoDB. It is ready to be sold on Gumroad as a digital download product.

However, before the ZIP file is uploaded and the product is published, **two critical issues must be resolved** and one minor issue reviewed. This document details the exact tasks, acceptance criteria, and expected deliverables for the Antigravity team.

---

## 2. Problems Identified

### 🔴 2.1 CRITICAL — `node_modules` Included in ZIP

The ZIP file currently contains the entire `node_modules` directory inside `client/`. This folder alone accounts for **over 5,000 files** and bloats the package unnecessarily.

**Why this is a problem:**
- Buyers do not need `node_modules` — they run `npm install` themselves after download
- Makes the ZIP file extremely large, causing slow downloads and a poor buyer experience
- Looks unprofessional and signals the package was not properly prepared
- Gumroad has file size limits — large uploads cause upload failures or delivery issues

---

### 🔴 2.2 CRITICAL — `server/config/db.js` is Empty

The file `server/config/db.js` exists in the repository but contains **0 bytes** — it is completely empty. This file is responsible for establishing the MongoDB database connection and is referenced by the backend.

Buyers who attempt to run the backend will encounter immediate errors because the database connection is never initialized. This must be filled with standard Mongoose connection code before the product ships.

---

### 🟡 2.3 MINOR — Duplicate README Files

There is a `README.md` in the project root (the main buyer-facing setup guide) and a separate `README.md` inside `client/`. The client-level README appears to be a leftover Vite scaffold placeholder. This should be reviewed and either removed or replaced with meaningful content to avoid confusing buyers.

---

## 3. Task List

| # | Task | Description | Priority | Owner |
|---|---|---|---|---|
| T-01 | Remove `node_modules` from `client/` | Delete the entire `client/node_modules/` directory before zipping. Also verify `server/node_modules` is excluded. | 🔴 HIGH | Antigravity |
| T-02 | Add `.gitignore` exclusion check | Confirm `.gitignore` at root and in `client/` includes `node_modules` so it is never accidentally re-included. | 🔴 HIGH | Antigravity |
| T-03 | Fix `server/config/db.js` | Add standard Mongoose MongoDB connection code to this file. See Section 4 for the exact code required. | 🔴 HIGH | Antigravity |
| T-04 | Review `client/README.md` | Check if it is a Vite scaffold placeholder. If so, delete it or replace with a short note pointing to the root README. | 🟡 MED | Antigravity |
| T-05 | Repackage & validate ZIP | Re-zip the cleaned project. Verify ZIP has no `node_modules`. Test frontend runs after `npm install`. Test backend connects to MongoDB with a valid `MONGO_URI`. | 🔴 HIGH | Antigravity |

---

## 4. Required Code for `db.js`

Add the following standard Mongoose connection code to `server/config/db.js`:

```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

> **Note:** This function reads `MONGO_URI` from the `.env` file (already included as `.env.example` in the server folder). Buyers are instructed in the README to rename `.env.example` to `.env` and add their own connection string.

---

## 5. Acceptance Criteria

The task is complete and the ZIP is ready for Gumroad upload when **ALL** of the following are confirmed:

| # | Criteria | Status |
|---|---|---|
| AC-01 | ZIP contains no `node_modules` folder in `client/` or `server/` | ⬜ Pending |
| AC-02 | ZIP file size is under 15 MB | ⬜ Pending |
| AC-03 | Running `npm install && npm run dev` in `client/` launches the app on `localhost:5173` | ⬜ Pending |
| AC-04 | `server/config/db.js` contains working Mongoose connection code | ⬜ Pending |
| AC-05 | Backend connects to MongoDB successfully when `MONGO_URI` is provided | ⬜ Pending |
| AC-06 | `client/README.md` is either removed or updated (not a Vite placeholder) | ⬜ Pending |
| AC-07 | Root `README.md` is intact and complete | ⬜ Pending |

---

## 6. Deliverable

Upon completion, Antigravity should deliver:

- A clean ZIP file named `IronZone-Template-v1.0.zip` with all fixes applied
- Confirmation that all 7 acceptance criteria above are met
- A brief message noting any other issues spotted during the cleanup *(optional but appreciated)*

---

## 7. Out of Scope

The following are **NOT** part of this task and should not be changed:

- No design or UI changes to the template
- No new features or pages to be added
- No changes to the README content *(except removing the client placeholder)*
- No changes to pricing, license, or Gumroad listing — that is handled by the product owner

---

> 💬 **Questions?** Contact the product owner before making any changes outside this scope.
