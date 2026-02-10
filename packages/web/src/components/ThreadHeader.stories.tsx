import type { Meta, StoryObj } from "@storybook/react";
import { ThreadHeader, ThreadHeaderFragment } from "./ThreadHeader";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: ThreadHeader,
} satisfies Meta<typeof ThreadHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: {
    thread: makeFragmentData(
      {
        __typename: "PullRequestReviewThread",
        isResolved: false,
        isOutdated: false,
      },
      ThreadHeaderFragment,
    ),
  },
};

export const Resolved: Story = {
  args: {
    thread: makeFragmentData(
      {
        __typename: "PullRequestReviewThread",
        isResolved: true,
        isOutdated: false,
      },
      ThreadHeaderFragment,
    ),
  },
};

export const Outdated: Story = {
  args: {
    thread: makeFragmentData(
      {
        __typename: "PullRequestReviewThread",
        isResolved: false,
        isOutdated: true,
      },
      ThreadHeaderFragment,
    ),
  },
};

export const ResolvedAndOutdated: Story = {
  args: {
    thread: makeFragmentData(
      {
        __typename: "PullRequestReviewThread",
        isResolved: true,
        isOutdated: true,
      },
      ThreadHeaderFragment,
    ),
  },
};
