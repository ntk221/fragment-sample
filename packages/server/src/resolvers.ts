import { fetchPullRequest } from "./github.js";

export const resolvers = {
  Query: {
    repository: (_: unknown, { owner, name }: { owner: string; name: string }) => {
      return { owner, name };
    },
  },
  Repository: {
    pullRequest: async (
      parent: { owner: string; name: string },
      { number }: { number: number },
    ) => {
      const token = process.env.GITHUB_TOKEN;
      if (!token) {
        throw new Error("GITHUB_TOKEN is not set");
      }
      return fetchPullRequest(parent.owner, parent.name, number, token);
    },
  },
  DateTime: {
    // pass-through scalar
    serialize: (value: unknown) => value,
    parseValue: (value: unknown) => value,
    parseLiteral: (ast: { kind: string; value?: string }) => ast.value,
  },
};
