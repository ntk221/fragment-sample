import type { Meta, StoryObj } from "@storybook/react";
import { DiffPanel } from "./DiffPanel";
import { FileDiffFragment } from "./FileDiff";
import { ThreadListFragment } from "./ThreadList";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: DiffPanel,
} satisfies Meta<typeof DiffPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MultipleFiles: Story = {
  args: {
    items: [
      {
        file: makeFragmentData(
          {
            __typename: "PullRequestChangedFile",
            path: "src/auth/login.ts",
            patch: `@@ -1,3 +1,5 @@
 import { validate } from './utils';
-import { redirect } from 'next/navigation';
+import { redirect, headers } from 'next/navigation';
+import { createSession } from './session';
 `,
            additions: 2,
            deletions: 1,
          },
          FileDiffFragment,
        ),
        threads: [
          makeFragmentData(
            {
              __typename: "PullRequestReviewThread",
              id: "PRRT_1",
              line: 3,
              isResolved: false,
              isOutdated: false,
              comments: {
                __typename: "PullRequestReviewCommentConnection",
                nodes: [
                  {
                    __typename: "PullRequestReviewComment",
                    id: "PRRC_1",
                    createdAt: "2024-01-15T10:30:00Z",
                    bodyHTML: "<p>Nice refactor!</p>",
                    author: {
                      __typename: "User",
                      login: "reviewer",
                      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
                    },
                  },
                ],
              },
            },
            ThreadListFragment,
          ),
        ],
      },
      {
        file: makeFragmentData(
          {
            __typename: "PullRequestChangedFile",
            path: "src/auth/session.ts",
            patch: `@@ -0,0 +1,5 @@
+import { SignJWT } from 'jose';
+
+export async function createSession(userId: string) {
+  return new SignJWT({ userId }).sign(secret);
+}`,
            additions: 5,
            deletions: 0,
          },
          FileDiffFragment,
        ),
        threads: [],
      },
    ],
  },
};
