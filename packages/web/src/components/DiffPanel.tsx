import type { FragmentType } from "../gql/fragment-masking";
import { FileDiffFragment, FileDiff } from "./FileDiff";
import { ThreadListFragment } from "./ThreadList";

export function DiffPanel({
  items,
}: {
  items: readonly {
    file: FragmentType<typeof FileDiffFragment>;
    threads: readonly FragmentType<typeof ThreadListFragment>[];
  }[];
}) {
  return (
    <div className="diff-panel">
      {items.map((item, i) => (
        <FileDiff key={i} file={item.file} threads={item.threads} />
      ))}
    </div>
  );
}
