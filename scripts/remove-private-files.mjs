// Runs after the build (npm "postbuild").
//
// Vite copies everything in public/ into the published site, but the supplier catalogue files there
// (qimati-catalog.json, qimati-variants.json, ...) are only needed while building: the app bundles the parts it
// uses (see vite.config.js). Deleting them from dist keeps the supplier's name and prices off kanyajewellers.com.
// public/prices.json stays: the order script checks card payments against it, and it holds only KANYA's own prices.
import fs from "node:fs";
import path from "node:path";

const DIST = "dist";
const removed = fs.readdirSync(DIST).filter((name) => /^qimati-.*\.json$/i.test(name));
for (const name of removed) fs.rmSync(path.join(DIST, name));
console.log(`supplier files removed from dist: ${removed.join(", ") || "none"}`);
