type DistrictMarkProps = {
  className?: string;
  title?: string;
};

export function DistrictMark({ className, title = "" }: DistrictMarkProps) {
  return (
    <img
      className={className}
      src="/brand/tcd-logo.png"
      alt={title}
      width={512}
      height={512}
    />
  );
}

export function Wordmark({ stacked = true }: { stacked?: boolean }) {
  return (
    <span className={stacked ? "wordmark wordmark-stacked" : "wordmark"}>
      <span>The Concept</span>
      <span>District</span>
    </span>
  );
}
