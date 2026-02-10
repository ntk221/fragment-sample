/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type FileChangeType =
  | 'ADDED'
  | 'DELETED'
  | 'MODIFIED'
  | 'RENAMED';

export type PullRequest = {
  __typename?: 'PullRequest';
  files: PullRequestChangedFileConnection;
  id: Scalars['ID']['output'];
  number: Scalars['Int']['output'];
  reviewThreads: PullRequestReviewThreadConnection;
  title: Scalars['String']['output'];
};


export type PullRequestFilesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type PullRequestReviewThreadsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PullRequestChangedFile = {
  __typename?: 'PullRequestChangedFile';
  additions: Scalars['Int']['output'];
  changeType: FileChangeType;
  deletions: Scalars['Int']['output'];
  patch: Scalars['String']['output'];
  path: Scalars['String']['output'];
};

export type PullRequestChangedFileConnection = {
  __typename?: 'PullRequestChangedFileConnection';
  nodes: Array<PullRequestChangedFile>;
};

export type PullRequestReviewComment = {
  __typename?: 'PullRequestReviewComment';
  author: User;
  body: Scalars['String']['output'];
  bodyHTML: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  diffHunk: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  line: Scalars['Int']['output'];
  path: Scalars['String']['output'];
};

export type PullRequestReviewCommentConnection = {
  __typename?: 'PullRequestReviewCommentConnection';
  nodes: Array<PullRequestReviewComment>;
};

export type PullRequestReviewThread = {
  __typename?: 'PullRequestReviewThread';
  comments: PullRequestReviewCommentConnection;
  id: Scalars['ID']['output'];
  isOutdated: Scalars['Boolean']['output'];
  isResolved: Scalars['Boolean']['output'];
  line: Scalars['Int']['output'];
  path: Scalars['String']['output'];
};


export type PullRequestReviewThreadCommentsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PullRequestReviewThreadConnection = {
  __typename?: 'PullRequestReviewThreadConnection';
  nodes: Array<PullRequestReviewThread>;
};

export type Query = {
  __typename?: 'Query';
  repository?: Maybe<Repository>;
};


export type QueryRepositoryArgs = {
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
};

export type Repository = {
  __typename?: 'Repository';
  pullRequest?: Maybe<PullRequest>;
};


export type RepositoryPullRequestArgs = {
  number: Scalars['Int']['input'];
};

export type User = {
  __typename?: 'User';
  avatarUrl: Scalars['String']['output'];
  bio: Scalars['String']['output'];
  company: Scalars['String']['output'];
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  login: Scalars['String']['output'];
};

export type CommentBodyFragmentFragment = { __typename?: 'PullRequestReviewComment', bodyHTML: string } & { ' $fragmentName'?: 'CommentBodyFragmentFragment' };

export type CommentHeaderFragmentFragment = { __typename?: 'User', login: string, avatarUrl: string } & { ' $fragmentName'?: 'CommentHeaderFragmentFragment' };

export type FileDiffFragmentFragment = (
  { __typename?: 'PullRequestChangedFile', path: string, patch: string }
  & { ' $fragmentRefs'?: { 'FileDiffHeaderFragmentFragment': FileDiffHeaderFragmentFragment } }
) & { ' $fragmentName'?: 'FileDiffFragmentFragment' };

export type FileDiffHeaderFragmentFragment = { __typename?: 'PullRequestChangedFile', path: string, additions: number, deletions: number } & { ' $fragmentName'?: 'FileDiffHeaderFragmentFragment' };

export type FileTreeItemFragmentFragment = { __typename?: 'PullRequestChangedFile', path: string, additions: number, deletions: number } & { ' $fragmentName'?: 'FileTreeItemFragmentFragment' };

export type PrFilesChangedPageFragmentFragment = { __typename?: 'PullRequest', files: { __typename?: 'PullRequestChangedFileConnection', nodes: Array<(
      { __typename?: 'PullRequestChangedFile', path: string }
      & { ' $fragmentRefs'?: { 'FileTreeItemFragmentFragment': FileTreeItemFragmentFragment;'FileDiffFragmentFragment': FileDiffFragmentFragment } }
    )> }, reviewThreads: { __typename?: 'PullRequestReviewThreadConnection', nodes: Array<(
      { __typename?: 'PullRequestReviewThread', path: string }
      & { ' $fragmentRefs'?: { 'ThreadListFragmentFragment': ThreadListFragmentFragment } }
    )> } } & { ' $fragmentName'?: 'PrFilesChangedPageFragmentFragment' };

export type PrFilesChangedQueryVariables = Exact<{
  owner: Scalars['String']['input'];
  repo: Scalars['String']['input'];
  number: Scalars['Int']['input'];
}>;


export type PrFilesChangedQuery = { __typename?: 'Query', repository?: { __typename?: 'Repository', pullRequest?: (
      { __typename?: 'PullRequest' }
      & { ' $fragmentRefs'?: { 'PrFilesChangedPageFragmentFragment': PrFilesChangedPageFragmentFragment } }
    ) | null } | null };

export type ReviewCommentFragmentFragment = (
  { __typename?: 'PullRequestReviewComment', createdAt: any, author: (
    { __typename?: 'User' }
    & { ' $fragmentRefs'?: { 'CommentHeaderFragmentFragment': CommentHeaderFragmentFragment } }
  ) }
  & { ' $fragmentRefs'?: { 'CommentBodyFragmentFragment': CommentBodyFragmentFragment } }
) & { ' $fragmentName'?: 'ReviewCommentFragmentFragment' };

export type ReviewThreadFragmentFragment = (
  { __typename?: 'PullRequestReviewThread', id: string }
  & { ' $fragmentRefs'?: { 'ThreadHeaderFragmentFragment': ThreadHeaderFragmentFragment;'ThreadCommentsFragmentFragment': ThreadCommentsFragmentFragment } }
) & { ' $fragmentName'?: 'ReviewThreadFragmentFragment' };

export type ThreadCommentsFragmentFragment = { __typename?: 'PullRequestReviewThread', comments: { __typename?: 'PullRequestReviewCommentConnection', nodes: Array<(
      { __typename?: 'PullRequestReviewComment', id: string }
      & { ' $fragmentRefs'?: { 'ReviewCommentFragmentFragment': ReviewCommentFragmentFragment } }
    )> } } & { ' $fragmentName'?: 'ThreadCommentsFragmentFragment' };

export type ThreadHeaderFragmentFragment = { __typename?: 'PullRequestReviewThread', isResolved: boolean, isOutdated: boolean } & { ' $fragmentName'?: 'ThreadHeaderFragmentFragment' };

export type ThreadListFragmentFragment = (
  { __typename?: 'PullRequestReviewThread', id: string, line: number }
  & { ' $fragmentRefs'?: { 'ReviewThreadFragmentFragment': ReviewThreadFragmentFragment } }
) & { ' $fragmentName'?: 'ThreadListFragmentFragment' };

export const FileTreeItemFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileTreeItemFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"additions"}},{"kind":"Field","name":{"kind":"Name","value":"deletions"}}]}}]} as unknown as DocumentNode<FileTreeItemFragmentFragment, unknown>;
export const FileDiffHeaderFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileDiffHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"additions"}},{"kind":"Field","name":{"kind":"Name","value":"deletions"}}]}}]} as unknown as DocumentNode<FileDiffHeaderFragmentFragment, unknown>;
export const FileDiffFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileDiffFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"patch"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"FileDiffHeaderFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileDiffHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"additions"}},{"kind":"Field","name":{"kind":"Name","value":"deletions"}}]}}]} as unknown as DocumentNode<FileDiffFragmentFragment, unknown>;
export const ThreadHeaderFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isResolved"}},{"kind":"Field","name":{"kind":"Name","value":"isOutdated"}}]}}]} as unknown as DocumentNode<ThreadHeaderFragmentFragment, unknown>;
export const CommentHeaderFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]} as unknown as DocumentNode<CommentHeaderFragmentFragment, unknown>;
export const CommentBodyFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentBodyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bodyHTML"}}]}}]} as unknown as DocumentNode<CommentBodyFragmentFragment, unknown>;
export const ReviewCommentFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewCommentFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentHeaderFragment"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentBodyFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentBodyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bodyHTML"}}]}}]} as unknown as DocumentNode<ReviewCommentFragmentFragment, unknown>;
export const ThreadCommentsFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadCommentsFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"comments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReviewCommentFragment"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentBodyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bodyHTML"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewCommentFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentHeaderFragment"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentBodyFragment"}}]}}]} as unknown as DocumentNode<ThreadCommentsFragmentFragment, unknown>;
export const ReviewThreadFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewThreadFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadHeaderFragment"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadCommentsFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentBodyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bodyHTML"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewCommentFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentHeaderFragment"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentBodyFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isResolved"}},{"kind":"Field","name":{"kind":"Name","value":"isOutdated"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadCommentsFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"comments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReviewCommentFragment"}}]}}]}}]}}]} as unknown as DocumentNode<ReviewThreadFragmentFragment, unknown>;
export const ThreadListFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadListFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"line"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReviewThreadFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isResolved"}},{"kind":"Field","name":{"kind":"Name","value":"isOutdated"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentBodyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bodyHTML"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewCommentFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentHeaderFragment"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentBodyFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadCommentsFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"comments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReviewCommentFragment"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewThreadFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadHeaderFragment"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadCommentsFragment"}}]}}]} as unknown as DocumentNode<ThreadListFragmentFragment, unknown>;
export const PrFilesChangedPageFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PRFilesChangedPageFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"files"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"100"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"FileTreeItemFragment"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"FileDiffFragment"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reviewThreads"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"100"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadListFragment"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileDiffHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"additions"}},{"kind":"Field","name":{"kind":"Name","value":"deletions"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isResolved"}},{"kind":"Field","name":{"kind":"Name","value":"isOutdated"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentBodyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bodyHTML"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewCommentFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentHeaderFragment"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentBodyFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadCommentsFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"comments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReviewCommentFragment"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewThreadFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadHeaderFragment"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadCommentsFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileTreeItemFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"additions"}},{"kind":"Field","name":{"kind":"Name","value":"deletions"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileDiffFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"patch"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"FileDiffHeaderFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadListFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"line"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReviewThreadFragment"}}]}}]} as unknown as DocumentNode<PrFilesChangedPageFragmentFragment, unknown>;
export const PrFilesChangedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"PRFilesChanged"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"owner"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"repo"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"number"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"repository"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"owner"},"value":{"kind":"Variable","name":{"kind":"Name","value":"owner"}}},{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"repo"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pullRequest"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"number"},"value":{"kind":"Variable","name":{"kind":"Name","value":"number"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PRFilesChangedPageFragment"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileTreeItemFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"additions"}},{"kind":"Field","name":{"kind":"Name","value":"deletions"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileDiffHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"additions"}},{"kind":"Field","name":{"kind":"Name","value":"deletions"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"FileDiffFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestChangedFile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"Field","name":{"kind":"Name","value":"patch"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"FileDiffHeaderFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"isResolved"}},{"kind":"Field","name":{"kind":"Name","value":"isOutdated"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentHeaderFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"CommentBodyFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bodyHTML"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewCommentFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewComment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentHeaderFragment"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"CommentBodyFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadCommentsFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"comments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReviewCommentFragment"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ReviewThreadFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadHeaderFragment"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadCommentsFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ThreadListFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequestReviewThread"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"line"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ReviewThreadFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PRFilesChangedPageFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PullRequest"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"files"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"100"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"FileTreeItemFragment"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"FileDiffFragment"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"reviewThreads"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"IntValue","value":"100"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"nodes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"path"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"ThreadListFragment"}}]}}]}}]}}]} as unknown as DocumentNode<PrFilesChangedQuery, PrFilesChangedQueryVariables>;