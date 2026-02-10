import type { Meta, StoryObj } from "@storybook/react";
import { DiffLine } from "./DiffLine";

const meta = {
  component: DiffLine,
} satisfies Meta<typeof DiffLine>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Added: Story = {
  args: {
    line: { number: 10, content: "+  const user = await getUser();", type: "added" },
  },
};

export const Deleted: Story = {
  args: {
    line: { number: 5, content: "-  const old = legacy();", type: "deleted" },
  },
};

export const Context: Story = {
  args: {
    line: { number: 3, content: " import { foo } from 'bar';", type: "context" },
  },
};
