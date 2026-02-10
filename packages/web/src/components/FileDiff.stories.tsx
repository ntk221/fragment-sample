import type { Meta, StoryObj } from "@storybook/react";
import { FileDiff, FileDiffFragment } from "./FileDiff";
import { ThreadListFragment } from "./ThreadList";
import { makeFragmentData } from "../gql/fragment-masking";

const meta = {
  component: FileDiff,
} satisfies Meta<typeof FileDiff>;

export default meta;
type Story = StoryObj<typeof meta>;

const patch = `@@ -1,5 +1,8 @@
 import { validateCredentials } from './utils';
-import { redirect } from 'next/navigation';
+import { redirect, headers } from 'next/navigation';
+import { createSession } from './session';

 export async function login(formData: FormData) {
-  const email = formData.get('email');
+  const email = formData.get('email') as string;
+  const password = formData.get('password') as string;`;

export const WithThreads: Story = {
  args: {
    file: makeFragmentData(
      {
        __typename: "PullRequestChangedFile",
        path: "src/auth/login.ts",
        patch,
        additions: 45,
        deletions: 3,
      },
      FileDiffFragment,
    ),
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
    ],
  },
};

export const WithoutThreads: Story = {
  args: {
    file: makeFragmentData(
      {
        __typename: "PullRequestChangedFile",
        path: "src/utils/helper.ts",
        patch: `@@ -0,0 +1,3 @@
+export function add(a: number, b: number) {
+  return a + b;
+}`,
        additions: 3,
        deletions: 0,
      },
      FileDiffFragment,
    ),
    threads: [],
  },
};
