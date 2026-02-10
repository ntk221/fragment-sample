import type { Meta, StoryObj } from "@storybook/react";
import { ReviewCommentView, ReviewCommentFragment } from "./ReviewCommentView";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: ReviewCommentView,
} satisfies Meta<typeof ReviewCommentView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    comment: makeFragmentData(
      {
        __typename: "PullRequestReviewComment",
        createdAt: "2024-01-15T10:30:00Z",
        bodyHTML: "<p>Should we add rate limiting here?</p>",
        author: {
          __typename: "User",
          login: "security-reviewer",
          avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
        },
      },
      ReviewCommentFragment,
    ),
  },
};

export const WithCodeSnippet: Story = {
  args: {
    comment: makeFragmentData(
      {
        __typename: "PullRequestReviewComment",
        createdAt: "2024-03-20T14:00:00Z",
        bodyHTML:
          '<p>Consider using <code>Promise.all</code>:</p><pre><code>const [a, b] = await Promise.all([fetchA(), fetchB()]);</code></pre>',
        author: {
          __typename: "User",
          login: "perf-expert",
          avatarUrl: "https://avatars.githubusercontent.com/u/3?v=4",
        },
      },
      ReviewCommentFragment,
    ),
  },
};
