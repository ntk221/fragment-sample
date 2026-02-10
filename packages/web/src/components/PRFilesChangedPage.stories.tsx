import type { Meta, StoryObj } from "@storybook/react";
import { PRFilesChangedPage, PRFilesChangedPageFragment } from "./PRFilesChangedPage";
import { makeFragmentData } from "../gql/fragment-masking";
import "../App.css";

const meta = {
  component: PRFilesChangedPage,
} satisfies Meta<typeof PRFilesChangedPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const loginPatch = `@@ -1,5 +1,15 @@
 import { validateCredentials } from './utils';
-import { redirect } from 'next/navigation';
+import { redirect, headers } from 'next/navigation';
+import { createSession } from './session';

 export async function login(formData: FormData) {
-  const email = formData.get('email');
+  const email = formData.get('email') as string;
+  const password = formData.get('password') as string;
+
+  const user = await validateCredentials(email, password);
+  if (!user) {
+    return { error: 'Invalid credentials' };
+  }
+
+  await createSession(user.id);
+  redirect('/dashboard');
 }`;

const sessionPatch = `@@ -0,0 +1,16 @@
+import { SignJWT, jwtVerify } from 'jose';
+import { cookies } from 'next/headers';
+
+const secret = new TextEncoder().encode(process.env.JWT_SECRET);
+
+export async function createSession(userId: string) {
+  const token = await new SignJWT({ userId })
+    .setProtectedHeader({ alg: 'HS256' })
+    .setExpirationTime('7d')
+    .sign(secret);
+
+  cookies().set('session', token, {
+    httpOnly: true,
+    secure: true,
+    sameSite: 'lax',
+  });
+}`;

export const FullPage: Story = {
  args: {
    pullRequest: makeFragmentData(
      {
        __typename: "PullRequest",
        files: {
          __typename: "PullRequestChangedFileConnection",
          nodes: [
            {
              __typename: "PullRequestChangedFile",
              path: "src/auth/login.ts",
              additions: 45,
              deletions: 3,
              patch: loginPatch,
            },
            {
              __typename: "PullRequestChangedFile",
              path: "src/auth/session.ts",
              additions: 28,
              deletions: 0,
              patch: sessionPatch,
            },
          ],
        },
        reviewThreads: {
          __typename: "PullRequestReviewThreadConnection",
          nodes: [
            {
              __typename: "PullRequestReviewThread",
              id: "PRRT_1",
              path: "src/auth/login.ts",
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
                  {
                    __typename: "PullRequestReviewComment",
                    id: "PRRC_2",
                    createdAt: "2024-01-15T11:00:00Z",
                    bodyHTML: "<p>Good point! I'll add rate limiting.</p>",
                    author: {
                      __typename: "User",
                      login: "feature-author",
                      avatarUrl: "https://avatars.githubusercontent.com/u/2?v=4",
                    },
                  },
                ],
              },
            },
            {
              __typename: "PullRequestReviewThread",
              id: "PRRT_2",
              path: "src/auth/session.ts",
              line: 6,
              isResolved: true,
              isOutdated: false,
              comments: {
                __typename: "PullRequestReviewCommentConnection",
                nodes: [
                  {
                    __typename: "PullRequestReviewComment",
                    id: "PRRC_3",
                    createdAt: "2024-01-15T09:00:00Z",
                    bodyHTML: "<p><code>JWT_SECRET</code> should be validated at startup.</p>",
                    author: {
                      __typename: "User",
                      login: "security-reviewer",
                      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
                    },
                  },
                ],
              },
            },
          ],
        },
      },
      PRFilesChangedPageFragment,
    ),
  },
};

export const NoReviewThreads: Story = {
  args: {
    pullRequest: makeFragmentData(
      {
        __typename: "PullRequest",
        files: {
          __typename: "PullRequestChangedFileConnection",
          nodes: [
            {
              __typename: "PullRequestChangedFile",
              path: "README.md",
              additions: 5,
              deletions: 2,
              patch: `@@ -1,3 +1,6 @@
 # My Project
-Old description
+New description
+
+## Getting Started
+Run \`npm install\` to get started.`,
            },
          ],
        },
        reviewThreads: {
          __typename: "PullRequestReviewThreadConnection",
          nodes: [],
        },
      },
      PRFilesChangedPageFragment,
    ),
  },
};
