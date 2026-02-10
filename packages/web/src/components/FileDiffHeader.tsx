import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";

export const FileDiffHeaderFragment = graphql(`
  fragment FileDiffHeaderFragment on PullRequestChangedFile {
    path
    additions
    deletions
  }
`);

export function FileDiffHeader({
  file,
}: {
  file: FragmentType<typeof FileDiffHeaderFragment>;
}) {
  const data = useFragment(FileDiffHeaderFragment, file);
  return (
    <div className="file-diff-header">
      <span className="file-path">{data.path}</span>
      <span className="file-stats">
        <span className="additions">+{data.additions}</span>
        <span className="deletions">-{data.deletions}</span>
      </span>
    </div>
  );
}
