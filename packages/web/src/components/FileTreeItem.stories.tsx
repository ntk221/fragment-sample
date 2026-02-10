import type { Meta, StoryObj } from "@storybook/react";
import { FileTreeItem, FileTreeItemFragment } from "./FileTreeItem";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: FileTreeItem,
} satisfies Meta<typeof FileTreeItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ModifiedFile: Story = {
  args: {
    file: makeFragmentData(
      {
        __typename: "PullRequestChangedFile",
        path: "src/auth/login.ts",
        additions: 45,
        deletions: 3,
      },
      FileTreeItemFragment,
    ),
  },
};

export const NewFile: Story = {
  args: {
    file: makeFragmentData(
      {
        __typename: "PullRequestChangedFile",
        path: "src/auth/session.ts",
        additions: 28,
        deletions: 0,
      },
      FileTreeItemFragment,
    ),
  },
};
