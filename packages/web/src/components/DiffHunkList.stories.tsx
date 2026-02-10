import type { Meta, StoryObj } from "@storybook/react";
import { DiffHunkList } from "./DiffHunkList";

const meta = {
  component: DiffHunkList,
} satisfies Meta<typeof DiffHunkList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MultipleHunks: Story = {
  args: {
    hunks: [
      {
        header: "@@ -1,3 +1,4 @@",
        lines: [
          { number: 1, content: " import React from 'react';", type: "context" },
          { number: 2, content: "+import { useEffect } from 'react';", type: "added" },
          { number: 3, content: " ", type: "context" },
        ],
      },
      {
        header: "@@ -10,4 +11,6 @@",
        lines: [
          { number: 1, content: " function render() {", type: "context" },
          { number: 2, content: "-  return null;", type: "deleted" },
          { number: 3, content: "+  return <div>Hello</div>;", type: "added" },
          { number: 4, content: " }", type: "context" },
        ],
      },
    ],
  },
};

export const SingleHunk: Story = {
  args: {
    hunks: [
      {
        header: "@@ -0,0 +1,3 @@",
        lines: [
          { number: 1, content: "+export const VERSION = '1.0.0';", type: "added" },
          { number: 2, content: "+export const NAME = 'app';", type: "added" },
          { number: 3, content: "+export default { VERSION, NAME };", type: "added" },
        ],
      },
    ],
  },
};
