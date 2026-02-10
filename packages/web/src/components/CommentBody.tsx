import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";

export const CommentBodyFragment = graphql(`
  fragment CommentBodyFragment on PullRequestReviewComment {
    bodyHTML
  }
`);

export function CommentBody({
  comment,
}: {
  comment: FragmentType<typeof CommentBodyFragment>;
}) {
  const data = useFragment(CommentBodyFragment, comment);
  return (
    <div
      className="comment-body"
      dangerouslySetInnerHTML={{ __html: data.bodyHTML }}
    />
  );
}
