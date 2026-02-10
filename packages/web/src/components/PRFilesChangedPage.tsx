import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";
import { FileTreePanel } from "./FileTreePanel";
import { DiffPanel } from "./DiffPanel";

export const PRFilesChangedPageFragment = graphql(`
  fragment PRFilesChangedPageFragment on PullRequest {
    files(first: 100) {
      nodes {
        path
        ...FileTreeItemFragment
        ...FileDiffFragment
      }
    }
    reviewThreads(first: 100) {
      nodes {
        path
        ...ThreadListFragment
      }
    }
  }
`);

export const PRFilesChangedQuery = graphql(`
  query PRFilesChanged($owner: String!, $repo: String!, $number: Int!) {
    repository(owner: $owner, name: $repo) {
      pullRequest(number: $number) {
        ...PRFilesChangedPageFragment
      }
    }
  }
`);

export function PRFilesChangedPage({
  pullRequest,
}: {
  pullRequest: FragmentType<typeof PRFilesChangedPageFragment>;
}) {
  const data = useFragment(PRFilesChangedPageFragment, pullRequest);

  const threadsByPath = new Map<string, typeof data.reviewThreads.nodes>();
  for (const thread of data.reviewThreads.nodes) {
    const arr = threadsByPath.get(thread.path) ?? [];
    arr.push(thread);
    threadsByPath.set(thread.path, arr);
  }

  const items = data.files.nodes.map((file) => ({
    file,
    threads: threadsByPath.get(file.path) ?? [],
  }));

  return (
    <div className="files-changed-page">
      <FileTreePanel files={data.files.nodes} />
      <DiffPanel items={items} />
    </div>
  );
}
