import type { Meta, StoryObj } from "@storybook/react";
import { ThreadList, ThreadListFragment } from "./ThreadList";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: ThreadList,
} satisfies Meta<typeof ThreadList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MultipleThreads: Story = {
  args: {
    threads: [
      makeFragmentData(
        {
          __typename: "PullRequestReviewThread",
          id: "PRRT_1",
          line: 8,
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
            ],
          },
        },
        ThreadListFragment,
      ),
      makeFragmentData(
        {
          __typename: "PullRequestReviewThread",
          id: "PRRT_2",
          line: 15,
          isResolved: true,
          isOutdated: false,
          comments: {
            __typename: "PullRequestReviewCommentConnection",
            nodes: [
              {
                __typename: "PullRequestReviewComment",
                id: "PRRC_2",
                createdAt: "2024-01-15T09:00:00Z",
                bodyHTML: "<p>Validated. Resolved.</p>",
                author: {
                  __typename: "User",
                  login: "maintainer",
                  avatarUrl: "https://avatars.githubusercontent.com/u/3?v=4",
                },
              },
            ],
          },
        },
        ThreadListFragment,
      ),
    ],
  },
};

export const SingleThread: Story = {
  args: {
    threads: [
      makeFragmentData(
        {
          __typename: "PullRequestReviewThread",
          id: "PRRT_1",
          line: 5,
          isResolved: false,
          isOutdated: true,
          comments: {
            __typename: "PullRequestReviewCommentConnection",
            nodes: [
              {
                __typename: "PullRequestReviewComment",
                id: "PRRC_1",
                createdAt: "2024-01-10T08:00:00Z",
                bodyHTML: "<p>This comment is outdated.</p>",
                author: {
                  __typename: "User",
                  login: "old-reviewer",
                  avatarUrl: "https://avatars.githubusercontent.com/u/5?v=4",
                },
              },
            ],
          },
        },
        ThreadListFragment,
      ),
    ],
  },
};
