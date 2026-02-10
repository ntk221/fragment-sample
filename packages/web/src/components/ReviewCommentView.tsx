import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";
import { CommentHeader } from "./CommentHeader";
import { CommentBody } from "./CommentBody";

export const ReviewCommentFragment = graphql(`
  fragment ReviewCommentFragment on PullRequestReviewComment {
    createdAt
    author {
      ...CommentHeaderFragment
    }
    ...CommentBodyFragment
  }
`);

export function ReviewCommentView({
  comment,
}: {
  comment: FragmentType<typeof ReviewCommentFragment>;
}) {
  const data = useFragment(ReviewCommentFragment, comment);

  return (
    <div className="review-comment">
      <CommentHeader author={data.author} createdAt={data.createdAt} />
      <CommentBody comment={data} />
    </div>
  );
}
