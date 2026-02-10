import { graphql } from "../gql";
import type { FragmentType } from "../gql/fragment-masking";
import { useFragment } from "../gql/fragment-masking";

export const CommentHeaderFragment = graphql(`
  fragment CommentHeaderFragment on User {
    login
    avatarUrl
  }
`);

export function CommentHeader({
  author,
  createdAt,
}: {
  author: FragmentType<typeof CommentHeaderFragment>;
  createdAt: string;
}) {
  const data = useFragment(CommentHeaderFragment, author);

  return (
    <div className="comment-header">
      <img src={data.avatarUrl} alt={data.login} className="avatar" />
      <span className="author-name">{data.login}</span>
      <time className="timestamp">{createdAt}</time>
    </div>
  );
}
