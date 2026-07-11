import { proofItems, proofStripLabel } from "@/data/proof";
import { ProofItem } from "@/components/primitives/proof-item";

export function ProofStrip() {
  return (
    <div className="border-y border-line bg-surface/70">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:px-8 lg:grid-cols-[0.35fr_1.65fr] lg:items-center">
        <p className="text-sm font-semibold uppercase text-muted">{proofStripLabel}</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {proofItems.map((item) => (
            <ProofItem key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
