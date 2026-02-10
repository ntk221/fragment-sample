import type { FragmentType } from "../gql/fragment-masking";
import { FileTreeItemFragment, FileTreeItem } from "./FileTreeItem";

export function FileTreePanel({
  files,
}: {
  files: readonly FragmentType<typeof FileTreeItemFragment>[];
}) {
  return (
    <div className="file-tree-panel">
      <h3>Files</h3>
      {files.map((file, i) => (
        <FileTreeItem key={i} file={file} />
      ))}
    </div>
  );
}
