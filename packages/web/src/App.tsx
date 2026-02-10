import { useState, useCallback, useEffect } from "react";
import "./App.css";
import {
  PRFilesChangedPage,
  PRFilesChangedPageFragment,
} from "./components/PRFilesChangedPage";
import type { FragmentType } from "./gql/fragment-masking";
import { urqlClient } from "./lib/urqlClient";
import { PrFilesChangedDocument } from "./gql/graphql";

const isMockMode = import.meta.env.VITE_MOCK_MODE === "true";

type PullRequestData = FragmentType<typeof PRFilesChangedPageFragment>;
type FetchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: PullRequestData };

function App() {
  const [owner, setOwner] = useState("facebook");
  const [repo, setRepo] = useState("react");
  const [prNumber, setPrNumber] = useState("29399");
  const [fetchState, setFetchState] = useState<FetchState>({ status: "idle" });

  const handleFetch = useCallback(
    async (mockMode: boolean) => {
      const variables = mockMode
        ? { owner: "_", repo: "_", number: 0 }
        : {
            owner,
            repo,
            number: parseInt(prNumber, 10),
          };

      if (!mockMode) {
        if (isNaN(variables.number) || variables.number <= 0) {
          setFetchState({ status: "error", message: "PR 番号が不正です。" });
          return;
        }
      }

      setFetchState({ status: "loading" });
      try {
        const result = await urqlClient.query(
          PrFilesChangedDocument,
          variables,
        );
        if (result.error) {
          throw new Error(result.error.message);
        }
        const pr = result.data?.repository?.pullRequest;
        if (!pr) {
          throw new Error(
            mockMode
              ? "Mock data not found"
              : `Pull request not found: ${owner}/${repo}#${variables.number}`,
          );
        }
        setFetchState({ status: "success", data: pr });
      } catch (e) {
        setFetchState({
          status: "error",
          message: e instanceof Error ? e.message : String(e),
        });
      }
    },
    [owner, repo, prNumber],
  );

  // Mock モードでは自動フェッチ
  useEffect(() => {
    if (isMockMode) {
      handleFetch(true);
    }
  }, [handleFetch]);

  const pullRequest: PullRequestData | null =
    fetchState.status === "success" ? fetchState.data : null;

  const headerTitle =
    fetchState.status === "success" && !isMockMode
      ? `PR #${prNumber}: ${owner}/${repo}`
      : fetchState.status === "success" && isMockMode
        ? "Mock PR: feat: add user authentication"
        : "GitHub PR Viewer";

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-top">
          <h1>{headerTitle}</h1>
        </div>
        <p className="subtitle">Fragment Masking Demo — Files Changed</p>
      </header>

      {!isMockMode && (
        <div className="pr-form">
          <div className="pr-form-fields">
            <label>
              <span>Owner</span>
              <input
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                placeholder="facebook"
              />
            </label>
            <span className="separator">/</span>
            <label>
              <span>Repo</span>
              <input
                value={repo}
                onChange={(e) => setRepo(e.target.value)}
                placeholder="react"
              />
            </label>
            <span className="separator">#</span>
            <label>
              <span>PR Number</span>
              <input
                value={prNumber}
                onChange={(e) => setPrNumber(e.target.value)}
                placeholder="29399"
                type="number"
                min="1"
              />
            </label>
            <button className="fetch-btn" onClick={() => handleFetch(false)}>
              Fetch PR
            </button>
          </div>
        </div>
      )}

      {fetchState.status === "loading" && (
        <div className="loading">
          <div className="spinner" />
          <span>Fetching PR data from BFF...</span>
        </div>
      )}

      {fetchState.status === "error" && (
        <div className="error-message">{fetchState.message}</div>
      )}

      {pullRequest && <PRFilesChangedPage pullRequest={pullRequest} />}
    </div>
  );
}

export default App;
