import type { DiffHunkData } from "../components/DiffHunkView";
import type { DiffLineData } from "../components/DiffLine";

export function parsePatchToHunks(patch: string): DiffHunkData[] {
  const hunks: DiffHunkData[] = [];
  const hunkRegex = /^@@\s[^@]+@@.*$/gm;
  const parts = patch.split(hunkRegex);
  const headers = patch.match(hunkRegex) || [];

  for (let i = 0; i < headers.length; i++) {
    const body = parts[i + 1] || "";
    const lines: DiffLineData[] = body
      .split("\n")
      .filter((line) => line !== "")
      .map((line, idx) => {
        let type: DiffLineData["type"] = "context";
        if (line.startsWith("+")) type = "added";
        else if (line.startsWith("-")) type = "deleted";
        return {
          number: idx + 1,
          content: line,
          type,
        };
      });

    hunks.push({
      header: headers[i],
      lines,
    });
  }

  return hunks;
}
