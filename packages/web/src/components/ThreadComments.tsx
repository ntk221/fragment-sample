import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";
import { ReviewCommentView } from "./ReviewCommentView";

export const ThreadCommentsFragment = graphql(`
  fragment ThreadCommentsFragment on PullRequestReviewThread {
    comments(first: 50) {
      nodes {
        id
        ...ReviewCommentFragment
      }
    }
  }
`);

export function ThreadComments({
  thread,
}: {
  thread: FragmentType<typeof ThreadCommentsFragment>;
}) {
  const data = useFragment(ThreadCommentsFragment, thread);

  return (
    <div className="thread-comments">
      {data.comments.nodes.map((comment) => (
        <ReviewCommentView key={comment.id} comment={comment} />
      ))}
    </div>
  );
}
