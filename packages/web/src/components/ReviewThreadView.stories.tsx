import type { Meta, StoryObj } from "@storybook/react";
import { ReviewThreadView, ReviewThreadFragment } from "./ReviewThreadView";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: ReviewThreadView,
} satisfies Meta<typeof ReviewThreadView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OpenThread: Story = {
  args: {
    thread: makeFragmentData(
      {
        __typename: "PullRequestReviewThread",
        id: "PRRT_1",
        isResolved: false,
        isOutdated: false,
        comments: {
          __typename: "PullRequestReviewCommentConnection",
          nodes: [
            {
              __typename: "PullRequestReviewComment",
              id: "PRRC_1",
              createdAt: "2024-01-15T10:30:00Z",
              bodyHTML: "<p>Should we add rate limiting here?</p>",
              author: {
                __typename: "User",
                login: "security-reviewer",
                avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
              },
            },
            {
              __typename: "PullRequestReviewComment",
              id: "PRRC_2",
              createdAt: "2024-01-15T11:00:00Z",
              bodyHTML: "<p>Good point! I'll add it.</p>",
              author: {
                __typename: "User",
                login: "feature-author",
                avatarUrl: "https://avatars.githubusercontent.com/u/2?v=4",
              },
            },
          ],
        },
      },
      ReviewThreadFragment,
    ),
  },
};

export const ResolvedThread: Story = {
  args: {
    thread: makeFragmentData(
      {
        __typename: "PullRequestReviewThread",
        id: "PRRT_2",
        isResolved: true,
        isOutdated: false,
        comments: {
          __typename: "PullRequestReviewCommentConnection",
          nodes: [
            {
              __typename: "PullRequestReviewComment",
              id: "PRRC_3",
              createdAt: "2024-01-15T09:00:00Z",
              bodyHTML: "<p><code>JWT_SECRET</code> should be validated at startup.</p>",
              author: {
                __typename: "User",
                login: "security-reviewer",
                avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
              },
            },
          ],
        },
      },
      ReviewThreadFragment,
    ),
  },
};
