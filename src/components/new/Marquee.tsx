export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div
      className="w-full overflow-hidden border-y border-line bg-surface"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center py-5 md:py-7">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-6 whitespace-nowrap px-6 font-serif text-2xl font-black uppercase italic tracking-tight text-fg md:gap-10 md:px-10 md:text-4xl"
          >
            {item}
            <span className="size-2.5 shrink-0 rounded-full bg-accent md:size-3" />
          </span>
        ))}
      </div>
    </div>
  );
}