import { readdirSync, readFileSync, writeFileSync } from "fs";
const inputFile = readdirSync("/input")[0];
const text = readFileSync("/input/" + inputFile, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + inputFile.replace(/\.in$/, ".out"), swapped);
