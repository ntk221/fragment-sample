import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createSchema, createYoga } from "graphql-yoga";
import { resolvers } from "./resolvers.js";
import { mockResolvers } from "./mocks.js";

const typeDefs = readFileSync(new URL("../../../schema.graphql", import.meta.url), "utf-8");

const isMockMode = process.env.MOCK === "true";
const schema = createSchema({
  typeDefs,
  resolvers: isMockMode ? mockResolvers : resolvers,
});

const yoga = createYoga({
  schema,
  cors: { origin: "http://localhost:5173", credentials: true },
  graphiql: true,
});

const server = createServer(yoga);

server.listen(4000, () => {
  console.log(
    `BFF GraphQL server running at http://localhost:4000/graphql (${isMockMode ? "mock" : "real"} mode)`,
  );
});
