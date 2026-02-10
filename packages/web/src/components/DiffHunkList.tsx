import { DiffHunkView, type DiffHunkData } from "./DiffHunkView";

export function DiffHunkList({
  hunks,
}: {
  hunks: DiffHunkData[];
}) {
  return (
    <div className="hunk-list">
      {hunks.map((hunk, i) => (
        <DiffHunkView key={i} hunk={hunk} />
      ))}
    </div>
  );
}
