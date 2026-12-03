import { STATUS_LABEL, type Status } from "@/lib/types";

export function StatusPill({ status }: { status: Status }) {
  return <span className={`pill st-${status}`}>{STATUS_LABEL[status]}</span>;
}

export function TagChip({ tag }: { tag: string }) {
  return <span className={`tag${tag.startsWith("Answering") ? " mine" : ""}`}>{tag}</span>;
}
