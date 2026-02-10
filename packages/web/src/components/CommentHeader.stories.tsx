import type { Meta, StoryObj } from "@storybook/react";
import { CommentHeader, CommentHeaderFragment } from "./CommentHeader";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: CommentHeader,
} satisfies Meta<typeof CommentHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    author: makeFragmentData(
      {
        __typename: "User",
        login: "octocat",
        avatarUrl: "https://avatars.githubusercontent.com/u/583231?v=4",
      },
      CommentHeaderFragment,
    ),
    createdAt: "2024-01-15T10:30:00Z",
  },
};
