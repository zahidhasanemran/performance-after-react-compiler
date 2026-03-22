type TopTagsCardProps = {
  topTags: Array<[string, number]>;
};

export default function TopTagsCard({ topTags }: TopTagsCardProps) {
  return (
    <section className="rounded-[28px] border border-amber-950/10 bg-white/80 p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-stone-900">
          Top customer tags
        </h2>
        <span className="text-xs uppercase tracking-[0.16em] text-stone-500">
          Another useMemo target
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {topTags.map(([tag, count]) => (
          <span
            key={tag}
            className="rounded-full bg-amber-100 px-3 py-2 text-sm font-medium text-amber-950"
          >
            {tag} ({count})
          </span>
        ))}
      </div>
    </section>
  );
}
