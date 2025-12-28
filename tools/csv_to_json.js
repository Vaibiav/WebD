import fs from "fs";
import path from "path";
import csv from "csv-parser";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Absolute paths
const inputCSV = path.join(__dirname, "../raw-data/india_post.csv");
const outputJSON = path.join(__dirname, "../public/data.json");

const results = [];

fs.createReadStream(inputCSV)
  .pipe(csv())
  .on("data", (row) => {
    results.push({
      // EXACT column names from your CSV
      pincode: row.pincode || null,
      officeName: row.officename || null,
      officeType: row.officetype || null,
      delivery: row.delivery || null,
      district: row.district || null,
      state: row.statename || null,
      circle: row.circlename || null,
      region: row.regionname || null,
      division: row.divisionname || null,
      latitude: row.latitude || null,
      longitude: row.longitude || null
    });
  })
  .on("end", () => {
    fs.writeFileSync(
      outputJSON,
      JSON.stringify(results, null, 2)
    );
    console.log(`✅ data.json generated successfully (${results.length} rows)`);
  })
  .on("error", (err) => {
    console.error("❌ CSV Read Error:", err.message);
  });
