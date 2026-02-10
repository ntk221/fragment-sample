const mockPullRequest = {
  __typename: "PullRequest",
  id: "PR_1",
  number: 42,
  title: "feat: add user authentication",
  files: {
    __typename: "PullRequestChangedFileConnection",
    nodes: [
      {
        __typename: "PullRequestChangedFile",
        path: "src/auth/login.ts",
        additions: 45,
        deletions: 3,
        changeType: "MODIFIED",
        patch: `@@ -1,5 +1,15 @@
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
 }`,
      },
      {
        __typename: "PullRequestChangedFile",
        path: "src/auth/session.ts",
        additions: 28,
        deletions: 0,
        changeType: "ADDED",
        patch: `@@ -0,0 +1,28 @@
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
+}`,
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
              body: "Should we add rate limiting here?",
              bodyHTML:
                "<p>Should we add rate limiting here to prevent brute force attacks?</p>",
              diffHunk: "@@ -1,5 +1,15 @@",
              path: "src/auth/login.ts",
              line: 8,
              createdAt: "2024-01-15T10:30:00Z",
              author: {
                __typename: "User",
                id: "U_1",
                login: "security-reviewer",
                avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
                email: "reviewer@example.com",
                bio: "Security engineer",
                company: "GitHub",
              },
            },
            {
              __typename: "PullRequestReviewComment",
              id: "PRRC_2",
              body: "Good point, I'll add it.",
              bodyHTML:
                "<p>Good point! I'll add rate limiting using a token bucket algorithm.</p>",
              diffHunk: "@@ -1,5 +1,15 @@",
              path: "src/auth/login.ts",
              line: 8,
              createdAt: "2024-01-15T11:00:00Z",
              author: {
                __typename: "User",
                id: "U_2",
                login: "feature-author",
                avatarUrl: "https://avatars.githubusercontent.com/u/2?v=4",
                email: "author@example.com",
                bio: "Full-stack developer",
                company: "GitHub",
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
              body: "JWT_SECRET should be validated at startup.",
              bodyHTML:
                "<p><code>JWT_SECRET</code> should be validated at startup to fail fast if not configured.</p>",
              diffHunk: "@@ -0,0 +1,28 @@",
              path: "src/auth/session.ts",
              line: 6,
              createdAt: "2024-01-15T09:00:00Z",
              author: {
                __typename: "User",
                id: "U_1",
                login: "security-reviewer",
                avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
                email: "reviewer@example.com",
                bio: "Security engineer",
                company: "GitHub",
              },
            },
          ],
        },
      },
    ],
  },
};

export const mockResolvers = {
  Query: {
    repository: () => ({}),
  },
  Repository: {
    pullRequest: () => mockPullRequest,
  },
  DateTime: {
    serialize: (value: unknown) => value,
    parseValue: (value: unknown) => value,
    parseLiteral: (ast: { kind: string; value?: string }) => ast.value,
  },
};
