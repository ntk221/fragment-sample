import { DiffLine, type DiffLineData } from "./DiffLine";

export type DiffHunkData = {
  header: string;
  lines: DiffLineData[];
};

export function DiffHunkView({
  hunk,
}: {
  hunk: DiffHunkData;
}) {
  return (
    <div className="diff-hunk">
      <div className="hunk-header">{hunk.header}</div>
      {hunk.lines.map((line, i) => (
        <DiffLine key={i} line={line} />
      ))}
    </div>
  );
}
