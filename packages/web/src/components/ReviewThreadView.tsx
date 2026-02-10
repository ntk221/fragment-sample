import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";
import { ThreadHeader } from "./ThreadHeader";
import { ThreadComments } from "./ThreadComments";

export const ReviewThreadFragment = graphql(`
  fragment ReviewThreadFragment on PullRequestReviewThread {
    id
    ...ThreadHeaderFragment
    ...ThreadCommentsFragment
  }
`);

export function ReviewThreadView({
  thread,
}: {
  thread: FragmentType<typeof ReviewThreadFragment>;
}) {
  const data = useFragment(ReviewThreadFragment, thread);

  return (
    <div className="review-thread">
      <ThreadHeader thread={data} />
      <ThreadComments thread={data} />
    </div>
  );
}
