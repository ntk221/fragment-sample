import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";
import { ReviewThreadView } from "./ReviewThreadView";

export const ThreadListFragment = graphql(`
  fragment ThreadListFragment on PullRequestReviewThread {
    id
    line
    ...ReviewThreadFragment
  }
`);

export function ThreadList({
  threads,
}: {
  threads: readonly FragmentType<typeof ThreadListFragment>[];
}) {
  return (
    <div className="thread-list">
      {threads.map((threadRef, i) => (
        <ThreadListItem key={i} thread={threadRef} />
      ))}
    </div>
  );
}

function ThreadListItem({
  thread,
}: {
  thread: FragmentType<typeof ThreadListFragment>;
}) {
  const data = useFragment(ThreadListFragment, thread);
  return <ReviewThreadView key={data.id} thread={data} />;
}
