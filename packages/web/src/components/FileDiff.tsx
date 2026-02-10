import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";
import { FileDiffHeader } from "./FileDiffHeader";
import { DiffHunkList } from "./DiffHunkList";
import { ThreadListFragment, ThreadList } from "./ThreadList";
import { parsePatchToHunks } from "../utils/parsePatch";

export const FileDiffFragment = graphql(`
  fragment FileDiffFragment on PullRequestChangedFile {
    path
    patch
    ...FileDiffHeaderFragment
  }
`);

export function FileDiff({
  file,
  threads,
}: {
  file: FragmentType<typeof FileDiffFragment>;
  threads: readonly FragmentType<typeof ThreadListFragment>[];
}) {
  const data = useFragment(FileDiffFragment, file);
  const hunks = parsePatchToHunks(data.patch);

  return (
    <div className="file-diff">
      <FileDiffHeader file={data} />
      <DiffHunkList hunks={hunks} />
      {threads.length > 0 && <ThreadList threads={threads} />}
    </div>
  );
}
