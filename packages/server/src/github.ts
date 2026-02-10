// GitHub API からPRデータを取得し、スキーマの型に正規化するユーティリティ

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const GITHUB_REST_URL = "https://api.github.com";

const GHOST_USER = {
  id: "U_ghost",
  login: "ghost",
  avatarUrl: "https://github.com/ghost.png",
  email: "",
  bio: "",
  company: "",
};

// GraphQL クエリ: PR の基本情報、ファイル一覧、レビュースレッドを取得
const PR_QUERY = `
  query FetchPR($owner: String!, $repo: String!, $number: Int!) {
    repository(owner: $owner, name: $repo) {
      pullRequest(number: $number) {
        id
        number
        title
        files(first: 100) {
          nodes {
            path
            additions
            deletions
            changeType
          }
        }
        reviewThreads(first: 100) {
          nodes {
            id
            path
            line
            isResolved
            isOutdated
            comments(first: 100) {
              nodes {
                id
                body
                bodyHTML
                diffHunk
                path
                line
                createdAt
                author {
                  login
                  avatarUrl
                  ... on User {
                    id
                    email
                    bio
                    company
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

interface GitHubGraphQLResponse {
  data?: {
    repository?: {
      pullRequest?: {
        id: string;
        number: number;
        title: string;
        files: {
          nodes: Array<{
            path: string;
            additions: number;
            deletions: number;
            changeType: string;
          }>;
        };
        reviewThreads: {
          nodes: Array<{
            id: string;
            path: string;
            line: number | null;
            isResolved: boolean;
            isOutdated: boolean;
            comments: {
              nodes: Array<{
                id: string;
                body: string;
                bodyHTML: string;
                diffHunk: string;
                path: string;
                line: number | null;
                createdAt: string;
                author: {
                  id?: string;
                  login?: string;
                  avatarUrl?: string;
                  email?: string;
                  bio?: string;
                  company?: string;
                } | null;
              }>;
            };
          }>;
        };
      };
    };
  };
  errors?: Array<{ message: string }>;
}

interface GitHubRESTFile {
  filename: string;
  patch?: string;
}

function normalizeUser(
  author: {
    id?: string;
    login?: string;
    avatarUrl?: string;
    email?: string;
    bio?: string;
    company?: string;
  } | null | undefined,
) {
  if (!author || !author.login) {
    return GHOST_USER;
  }
  return {
    id: author.id ?? "U_unknown",
    login: author.login,
    avatarUrl: author.avatarUrl ?? `https://github.com/${author.login}.png`,
    email: author.email ?? "",
    bio: author.bio ?? "",
    company: author.company ?? "",
  };
}

export async function fetchPullRequest(
  owner: string,
  repo: string,
  number: number,
  token: string,
) {
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // GraphQL と REST を並行して呼び出す
  const [graphqlRes, restRes] = await Promise.all([
    fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: PR_QUERY,
        variables: { owner, repo, number },
      }),
    }),
    fetch(
      `${GITHUB_REST_URL}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/pulls/${number}/files?per_page=100`,
      { headers },
    ),
  ]);

  if (!graphqlRes.ok) {
    throw new Error(
      `GitHub GraphQL API error: ${graphqlRes.status} ${graphqlRes.statusText}`,
    );
  }
  if (!restRes.ok) {
    throw new Error(
      `GitHub REST API error: ${restRes.status} ${restRes.statusText}`,
    );
  }

  const graphqlData: GitHubGraphQLResponse = await graphqlRes.json();
  const restFiles: GitHubRESTFile[] = await restRes.json();

  if (graphqlData.errors?.length) {
    throw new Error(
      `GitHub GraphQL errors: ${graphqlData.errors.map((e) => e.message).join(", ")}`,
    );
  }

  const pr = graphqlData.data?.repository?.pullRequest;
  if (!pr) {
    throw new Error(
      `Pull request not found: ${owner}/${repo}#${number}`,
    );
  }

  // REST API の patch を path でインデックス化
  const patchByPath = new Map<string, string>();
  for (const file of restFiles) {
    if (file.patch) {
      patchByPath.set(file.filename, file.patch);
    }
  }

  // スキーマの型に正規化
  return {
    id: pr.id,
    number: pr.number,
    title: pr.title,
    files: {
      nodes: pr.files.nodes.map((file) => ({
        path: file.path,
        additions: file.additions,
        deletions: file.deletions,
        changeType: file.changeType as "ADDED" | "DELETED" | "MODIFIED" | "RENAMED",
        patch: patchByPath.get(file.path) ?? "",
      })),
    },
    reviewThreads: {
      nodes: pr.reviewThreads.nodes.map((thread) => ({
        id: thread.id,
        path: thread.path,
        line: thread.line ?? 0,
        isResolved: thread.isResolved,
        isOutdated: thread.isOutdated,
        comments: {
          nodes: thread.comments.nodes.map((comment) => ({
            id: comment.id,
            body: comment.body,
            bodyHTML: comment.bodyHTML,
            diffHunk: comment.diffHunk,
            path: comment.path,
            line: comment.line ?? 0,
            createdAt: comment.createdAt,
            author: normalizeUser(comment.author),
          })),
        },
      })),
    },
  };
}
