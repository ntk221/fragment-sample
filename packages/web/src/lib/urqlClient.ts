import { Client, fetchExchange, cacheExchange } from "@urql/core";

export const urqlClient = new Client({
  url: "http://localhost:4000/graphql",
  exchanges: [cacheExchange, fetchExchange],
});
