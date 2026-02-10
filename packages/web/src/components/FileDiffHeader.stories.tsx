import type { Meta, StoryObj } from "@storybook/react";
import { FileDiffHeader, FileDiffHeaderFragment } from "./FileDiffHeader";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: FileDiffHeader,
} satisfies Meta<typeof FileDiffHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ModifiedFile: Story = {
  args: {
    file: makeFragmentData(
      {
        __typename: "PullRequestChangedFile",
        path: "src/components/App.tsx",
        additions: 25,
        deletions: 10,
      },
      FileDiffHeaderFragment,
    ),
  },
};

export const NewFile: Story = {
  args: {
    file: makeFragmentData(
      {
        __typename: "PullRequestChangedFile",
        path: "src/utils/newHelper.ts",
        additions: 42,
        deletions: 0,
      },
      FileDiffHeaderFragment,
    ),
  },
};

export const DeletedFile: Story = {
  args: {
    file: makeFragmentData(
      {
        __typename: "PullRequestChangedFile",
        path: "src/legacy/oldModule.ts",
        additions: 0,
        deletions: 87,
      },
      FileDiffHeaderFragment,
    ),
  },
};
