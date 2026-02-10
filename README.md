# Fragment Masking Demo

GitHub の **PR Files Changed 画面** を題材に、Prop Drilling の問題と Fragment Colocation + Fragment Masking による解決を実際のコードで示します。

## 概要

GraphQL でデータグラフを取得し、コンポーネントツリーで分配する際に起きる **「見かけ上の依存」** の問題を、以下の 2 つの仕組みで解決するデモです。

- **Fragment Colocation** — 各コンポーネントが必要なフィールドを Fragment として宣言し、末端の変更を Fragment 内で完結させる
- **Fragment Masking** — 中間コンポーネントには不透明な型（`FragmentType<T>`）だけを渡し、`useFragment` で展開しない限り中身にアクセスできないようにする

## 技術スタック

| 領域 | 技術 |
|------|------|
| フロントエンド | React 19, TypeScript 5.9, Vite 7 |
| GraphQL クライアント | URQL |
| コード生成 | GraphQL Code Generator (client preset) |
| BFF サーバー | GraphQL Yoga |
| コンポーネント開発 | Storybook 10 |
| テスト | Vitest + Playwright |
| パッケージ管理 | pnpm workspace |

## プロジェクト構成

```
fragment-masking/
├── schema.graphql              # 共有 GraphQL スキーマ
├── packages/
│   ├── server/                 # BFF（GraphQL Yoga）
│   │   └── src/
│   │       ├── index.ts        # サーバー起動
│   │       ├── github.ts       # GitHub API 連携
│   │       ├── resolvers.ts    # GraphQL リゾルバ
│   │       └── mocks.ts        # モックデータ
│   └── web/                    # フロントエンド（React + Vite）
│       ├── codegen.ts          # GraphQL Code Generator 設定
│       └── src/
│           ├── components/     # Fragment Masking を適用したコンポーネント群
│           ├── gql/            # codegen が生成する型・ヘルパー
│           ├── lib/            # URQL クライアント設定
│           └── utils/          # patch パーサーなどのユーティリティ
└── docs.md                     # 解説記事
```

### コンポーネント階層

```
PRFilesChangedPage
├── FileTreePanel
│   └── FileTreeItem[]
└── DiffPanel
    └── FileDiff[]
        ├── FileDiffHeader
        ├── DiffHunkList
        │   └── DiffHunkView[]
        │       └── DiffLine[]
        └── ThreadList
            └── ReviewThreadView[]
                ├── ThreadHeader
                └── ThreadComments
                    └── ReviewCommentView[]
                        ├── CommentHeader
                        └── CommentBody
```

各コンポーネントが自身の Fragment を宣言し、親が子の Fragment をスプレッドで集約する構造になっています。

## セットアップ

```bash
pnpm install
```

## 開発

### モックモード（GitHub Token 不要）

```bash
pnpm dev:mock
```

ハードコードされたモックデータで動作します。

### 実データモード

```bash
# .env を packages/server/ に作成
echo "GITHUB_TOKEN=your_github_token" > packages/server/.env

pnpm dev
```

- フロントエンド: http://localhost:5173
- GraphQL サーバー: http://localhost:4000/graphql

### その他のコマンド

```bash
pnpm codegen          # GraphQL の型を再生成
pnpm codegen:watch    # 型生成をウォッチモードで実行
pnpm lint             # ESLint
```

### Storybook

```bash
cd packages/web
pnpm storybook
```

各コンポーネントの Story が用意されており、Fragment Masking 適用後のコンポーネントを個別に確認できます。
# fragment-sample
