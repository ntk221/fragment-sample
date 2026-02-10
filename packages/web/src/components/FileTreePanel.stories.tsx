import type { Meta, StoryObj } from "@storybook/react";
import { FileTreePanel } from "./FileTreePanel";
import { FileTreeItemFragment } from "./FileTreeItem";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: FileTreePanel,
} satisfies Meta<typeof FileTreePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    files: [
      makeFragmentData(
        { __typename: "PullRequestChangedFile", path: "src/auth/login.ts", additions: 45, deletions: 3 },
        FileTreeItemFragment,
      ),
      makeFragmentData(
        { __typename: "PullRequestChangedFile", path: "src/auth/session.ts", additions: 28, deletions: 0 },
        FileTreeItemFragment,
      ),
      makeFragmentData(
        { __typename: "PullRequestChangedFile", path: "src/utils/token.ts", additions: 12, deletions: 5 },
        FileTreeItemFragment,
      ),
    ],
  },
};

export const SingleFile: Story = {
  args: {
    files: [
      makeFragmentData(
        { __typename: "PullRequestChangedFile", path: "README.md", additions: 2, deletions: 1 },
        FileTreeItemFragment,
      ),
    ],
  },
};
