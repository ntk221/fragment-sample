export type DiffLineData = {
  number: number;
  content: string;
  type: "added" | "deleted" | "context";
};

export function DiffLine({ line }: { line: DiffLineData }) {
  return (
    <div className={`diff-line diff-line-${line.type}`}>
      <span className="line-number">{line.number}</span>
      <span className="line-content">{line.content}</span>
    </div>
  );
}
