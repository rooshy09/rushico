import Link from "next/link";
import type { ProofItem as ProofItemType } from "@/data/proof";

type ProofItemProps = {
  item: ProofItemType;
};

export function ProofItem({ item }: ProofItemProps) {
  return (
    <Link
      href={`/work/${item.slug}`}
      className="group flex min-h-24 touch-manipulation items-center justify-center border border-line bg-surface px-5 text-center transition duration-200 hover:border-accent hover:bg-surface-soft active:border-accent active:bg-surface-soft"
    >
      <span className="text-xl font-semibold text-text transition duration-200 group-hover:text-accent group-active:text-accent">
        {item.name}
      </span>
    </Link>
  );
}
