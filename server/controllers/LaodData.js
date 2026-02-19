import csv from "async-csv";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const CSV_PATH = path.join(dirname, "..", "data", "terrorData.csv");

async function loadData() {
  const csvString = await fs.readFile(CSV_PATH, "utf-8");

  const rows = await csv.parse(csvString, {columns:true});
  return rows;
}

export default loadData;

console.log(await loadData())
