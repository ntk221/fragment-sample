import type { Meta, StoryObj } from "@storybook/react";
import { ThreadComments, ThreadCommentsFragment } from "./ThreadComments";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: ThreadComments,
} satisfies Meta<typeof ThreadComments>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleComment: Story = {
  args: {
    thread: makeFragmentData(
      {
        __typename: "PullRequestReviewThread",
        comments: {
          __typename: "PullRequestReviewCommentConnection",
          nodes: [
            {
              __typename: "PullRequestReviewComment",
              id: "PRRC_1",
              createdAt: "2024-01-15T10:30:00Z",
              bodyHTML: "<p>Looks good!</p>",
              author: {
                __typename: "User",
                login: "reviewer",
                avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
              },
            },
          ],
        },
      },
      ThreadCommentsFragment,
    ),
  },
};

export const Conversation: Story = {
  args: {
    thread: makeFragmentData(
      {
        __typename: "PullRequestReviewThread",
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
              bodyHTML: "<p>Good point! I'll add rate limiting.</p>",
              author: {
                __typename: "User",
                login: "feature-author",
                avatarUrl: "https://avatars.githubusercontent.com/u/2?v=4",
              },
            },
          ],
        },
      },
      ThreadCommentsFragment,
    ),
  },
};
