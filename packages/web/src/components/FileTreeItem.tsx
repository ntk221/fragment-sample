import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";

export const FileTreeItemFragment = graphql(`
  fragment FileTreeItemFragment on PullRequestChangedFile {
    path
    additions
    deletions
  }
`);

export function FileTreeItem({
  file,
}: {
  file: FragmentType<typeof FileTreeItemFragment>;
}) {
  const data = useFragment(FileTreeItemFragment, file);
  return (
    <div className="file-tree-item">
      <span className="file-name">{data.path}</span>
      <span className="file-stats">
        <span className="additions">+{data.additions}</span>
        <span className="deletions">-{data.deletions}</span>
      </span>
    </div>
  );
}
