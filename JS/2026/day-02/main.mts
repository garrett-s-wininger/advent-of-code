#!/usr/bin/env node

import fs from "fs";
import { rearrangeForDistance, solve, WAYPOINTS } from "./solution.mts";

const args = process.argv;

if (args.length != 3) {
    console.error(`Usage: ${process.argv[0]} ${process.argv[1]} <file>`);
    process.exit(1);
}

const filePath = args[2] as string;
let data: string;

try {
    data = fs.readFileSync(filePath, "utf-8").trim();
} catch (error) {
    console.error("Error reading file:", error);
    process.exit(1);
}

const program = Array.from(data, (char, index) => {
    const waypoint = WAYPOINTS.find((value) => value === char);
    if (!waypoint) {
        throw new Error(`Invalid waypoint character '${char}' at index ${index}`);
    }

    return waypoint;
});

console.log(`Robot travelled a distance of: ${solve(program, 'r')} unit(s).`);

rearrangeForDistance(program, 'r');
console.log(`With optimized distance, robot travelled: ${solve(program, 'r')} unit(s).`);
