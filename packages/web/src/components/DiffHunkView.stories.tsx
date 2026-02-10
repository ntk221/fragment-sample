import type { Meta, StoryObj } from "@storybook/react";
import { DiffHunkView } from "./DiffHunkView";

const meta = {
  component: DiffHunkView,
} satisfies Meta<typeof DiffHunkView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    hunk: {
      header: "@@ -1,5 +1,8 @@",
      lines: [
        { number: 1, content: " import { useState } from 'react';", type: "context" },
        { number: 2, content: "-import { old } from './old';", type: "deleted" },
        { number: 3, content: "+import { next } from './next';", type: "added" },
        { number: 4, content: "+import { helper } from './helper';", type: "added" },
        { number: 5, content: " ", type: "context" },
        { number: 6, content: " export function App() {", type: "context" },
      ],
    },
  },
};
