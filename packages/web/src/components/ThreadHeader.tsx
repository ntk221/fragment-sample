import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";

export const ThreadHeaderFragment = graphql(`
  fragment ThreadHeaderFragment on PullRequestReviewThread {
    isResolved
    isOutdated
  }
`);

export function ThreadHeader({
  thread,
}: {
  thread: FragmentType<typeof ThreadHeaderFragment>;
}) {
  const data = useFragment(ThreadHeaderFragment, thread);
  return (
    <div className="thread-header">
      {data.isResolved && <span className="badge resolved">Resolved</span>}
      {data.isOutdated && <span className="badge outdated">Outdated</span>}
    </div>
  );
}
