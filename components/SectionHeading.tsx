interface SectionHeadingProps {
  number: string;
  title: string;
}

export function SectionHeading({ number, title }: SectionHeadingProps) {
  return (
    <>
      <p className="mb-2 font-mono text-sm text-accent">{number}</p>
      <h2 className="text-[clamp(36px,4.8vw,60px)] font-bold leading-[1.08] tracking-[-0.035em]">
        {title}
      </h2>
    </>
  );
}
