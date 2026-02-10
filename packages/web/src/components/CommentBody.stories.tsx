import type { Meta, StoryObj } from "@storybook/react";
import { CommentBody, CommentBodyFragment } from "./CommentBody";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: CommentBody,
} satisfies Meta<typeof CommentBody>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PlainText: Story = {
  args: {
    comment: makeFragmentData(
      { __typename: "PullRequestReviewComment", bodyHTML: "<p>Looks good to me!</p>" },
      CommentBodyFragment,
    ),
  },
};

export const RichContent: Story = {
  args: {
    comment: makeFragmentData(
      {
        __typename: "PullRequestReviewComment",
        bodyHTML:
          "<p>We should use <code>useMemo</code> here to avoid re-renders.</p><pre><code>const value = useMemo(() =&gt; compute(), [dep]);</code></pre>",
      },
      CommentBodyFragment,
    ),
  },
};
