/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment CommentBodyFragment on PullRequestReviewComment {\n    bodyHTML\n  }\n": typeof types.CommentBodyFragmentFragmentDoc,
    "\n  fragment CommentHeaderFragment on User {\n    login\n    avatarUrl\n  }\n": typeof types.CommentHeaderFragmentFragmentDoc,
    "\n  fragment FileDiffFragment on PullRequestChangedFile {\n    path\n    patch\n    ...FileDiffHeaderFragment\n  }\n": typeof types.FileDiffFragmentFragmentDoc,
    "\n  fragment FileDiffHeaderFragment on PullRequestChangedFile {\n    path\n    additions\n    deletions\n  }\n": typeof types.FileDiffHeaderFragmentFragmentDoc,
    "\n  fragment FileTreeItemFragment on PullRequestChangedFile {\n    path\n    additions\n    deletions\n  }\n": typeof types.FileTreeItemFragmentFragmentDoc,
    "\n  fragment PRFilesChangedPageFragment on PullRequest {\n    files(first: 100) {\n      nodes {\n        path\n        ...FileTreeItemFragment\n        ...FileDiffFragment\n      }\n    }\n    reviewThreads(first: 100) {\n      nodes {\n        path\n        ...ThreadListFragment\n      }\n    }\n  }\n": typeof types.PrFilesChangedPageFragmentFragmentDoc,
    "\n  query PRFilesChanged($owner: String!, $repo: String!, $number: Int!) {\n    repository(owner: $owner, name: $repo) {\n      pullRequest(number: $number) {\n        ...PRFilesChangedPageFragment\n      }\n    }\n  }\n": typeof types.PrFilesChangedDocument,
    "\n  fragment ReviewCommentFragment on PullRequestReviewComment {\n    createdAt\n    author {\n      ...CommentHeaderFragment\n    }\n    ...CommentBodyFragment\n  }\n": typeof types.ReviewCommentFragmentFragmentDoc,
    "\n  fragment ReviewThreadFragment on PullRequestReviewThread {\n    id\n    ...ThreadHeaderFragment\n    ...ThreadCommentsFragment\n  }\n": typeof types.ReviewThreadFragmentFragmentDoc,
    "\n  fragment ThreadCommentsFragment on PullRequestReviewThread {\n    comments(first: 50) {\n      nodes {\n        id\n        ...ReviewCommentFragment\n      }\n    }\n  }\n": typeof types.ThreadCommentsFragmentFragmentDoc,
    "\n  fragment ThreadHeaderFragment on PullRequestReviewThread {\n    isResolved\n    isOutdated\n  }\n": typeof types.ThreadHeaderFragmentFragmentDoc,
    "\n  fragment ThreadListFragment on PullRequestReviewThread {\n    id\n    line\n    ...ReviewThreadFragment\n  }\n": typeof types.ThreadListFragmentFragmentDoc,
};
const documents: Documents = {
    "\n  fragment CommentBodyFragment on PullRequestReviewComment {\n    bodyHTML\n  }\n": types.CommentBodyFragmentFragmentDoc,
    "\n  fragment CommentHeaderFragment on User {\n    login\n    avatarUrl\n  }\n": types.CommentHeaderFragmentFragmentDoc,
    "\n  fragment FileDiffFragment on PullRequestChangedFile {\n    path\n    patch\n    ...FileDiffHeaderFragment\n  }\n": types.FileDiffFragmentFragmentDoc,
    "\n  fragment FileDiffHeaderFragment on PullRequestChangedFile {\n    path\n    additions\n    deletions\n  }\n": types.FileDiffHeaderFragmentFragmentDoc,
    "\n  fragment FileTreeItemFragment on PullRequestChangedFile {\n    path\n    additions\n    deletions\n  }\n": types.FileTreeItemFragmentFragmentDoc,
    "\n  fragment PRFilesChangedPageFragment on PullRequest {\n    files(first: 100) {\n      nodes {\n        path\n        ...FileTreeItemFragment\n        ...FileDiffFragment\n      }\n    }\n    reviewThreads(first: 100) {\n      nodes {\n        path\n        ...ThreadListFragment\n      }\n    }\n  }\n": types.PrFilesChangedPageFragmentFragmentDoc,
    "\n  query PRFilesChanged($owner: String!, $repo: String!, $number: Int!) {\n    repository(owner: $owner, name: $repo) {\n      pullRequest(number: $number) {\n        ...PRFilesChangedPageFragment\n      }\n    }\n  }\n": types.PrFilesChangedDocument,
    "\n  fragment ReviewCommentFragment on PullRequestReviewComment {\n    createdAt\n    author {\n      ...CommentHeaderFragment\n    }\n    ...CommentBodyFragment\n  }\n": types.ReviewCommentFragmentFragmentDoc,
    "\n  fragment ReviewThreadFragment on PullRequestReviewThread {\n    id\n    ...ThreadHeaderFragment\n    ...ThreadCommentsFragment\n  }\n": types.ReviewThreadFragmentFragmentDoc,
    "\n  fragment ThreadCommentsFragment on PullRequestReviewThread {\n    comments(first: 50) {\n      nodes {\n        id\n        ...ReviewCommentFragment\n      }\n    }\n  }\n": types.ThreadCommentsFragmentFragmentDoc,
    "\n  fragment ThreadHeaderFragment on PullRequestReviewThread {\n    isResolved\n    isOutdated\n  }\n": types.ThreadHeaderFragmentFragmentDoc,
    "\n  fragment ThreadListFragment on PullRequestReviewThread {\n    id\n    line\n    ...ReviewThreadFragment\n  }\n": types.ThreadListFragmentFragmentDoc,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CommentBodyFragment on PullRequestReviewComment {\n    bodyHTML\n  }\n"): (typeof documents)["\n  fragment CommentBodyFragment on PullRequestReviewComment {\n    bodyHTML\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CommentHeaderFragment on User {\n    login\n    avatarUrl\n  }\n"): (typeof documents)["\n  fragment CommentHeaderFragment on User {\n    login\n    avatarUrl\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment FileDiffFragment on PullRequestChangedFile {\n    path\n    patch\n    ...FileDiffHeaderFragment\n  }\n"): (typeof documents)["\n  fragment FileDiffFragment on PullRequestChangedFile {\n    path\n    patch\n    ...FileDiffHeaderFragment\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment FileDiffHeaderFragment on PullRequestChangedFile {\n    path\n    additions\n    deletions\n  }\n"): (typeof documents)["\n  fragment FileDiffHeaderFragment on PullRequestChangedFile {\n    path\n    additions\n    deletions\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment FileTreeItemFragment on PullRequestChangedFile {\n    path\n    additions\n    deletions\n  }\n"): (typeof documents)["\n  fragment FileTreeItemFragment on PullRequestChangedFile {\n    path\n    additions\n    deletions\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment PRFilesChangedPageFragment on PullRequest {\n    files(first: 100) {\n      nodes {\n        path\n        ...FileTreeItemFragment\n        ...FileDiffFragment\n      }\n    }\n    reviewThreads(first: 100) {\n      nodes {\n        path\n        ...ThreadListFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment PRFilesChangedPageFragment on PullRequest {\n    files(first: 100) {\n      nodes {\n        path\n        ...FileTreeItemFragment\n        ...FileDiffFragment\n      }\n    }\n    reviewThreads(first: 100) {\n      nodes {\n        path\n        ...ThreadListFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query PRFilesChanged($owner: String!, $repo: String!, $number: Int!) {\n    repository(owner: $owner, name: $repo) {\n      pullRequest(number: $number) {\n        ...PRFilesChangedPageFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  query PRFilesChanged($owner: String!, $repo: String!, $number: Int!) {\n    repository(owner: $owner, name: $repo) {\n      pullRequest(number: $number) {\n        ...PRFilesChangedPageFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ReviewCommentFragment on PullRequestReviewComment {\n    createdAt\n    author {\n      ...CommentHeaderFragment\n    }\n    ...CommentBodyFragment\n  }\n"): (typeof documents)["\n  fragment ReviewCommentFragment on PullRequestReviewComment {\n    createdAt\n    author {\n      ...CommentHeaderFragment\n    }\n    ...CommentBodyFragment\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ReviewThreadFragment on PullRequestReviewThread {\n    id\n    ...ThreadHeaderFragment\n    ...ThreadCommentsFragment\n  }\n"): (typeof documents)["\n  fragment ReviewThreadFragment on PullRequestReviewThread {\n    id\n    ...ThreadHeaderFragment\n    ...ThreadCommentsFragment\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ThreadCommentsFragment on PullRequestReviewThread {\n    comments(first: 50) {\n      nodes {\n        id\n        ...ReviewCommentFragment\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment ThreadCommentsFragment on PullRequestReviewThread {\n    comments(first: 50) {\n      nodes {\n        id\n        ...ReviewCommentFragment\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ThreadHeaderFragment on PullRequestReviewThread {\n    isResolved\n    isOutdated\n  }\n"): (typeof documents)["\n  fragment ThreadHeaderFragment on PullRequestReviewThread {\n    isResolved\n    isOutdated\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ThreadListFragment on PullRequestReviewThread {\n    id\n    line\n    ...ReviewThreadFragment\n  }\n"): (typeof documents)["\n  fragment ThreadListFragment on PullRequestReviewThread {\n    id\n    line\n    ...ReviewThreadFragment\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;