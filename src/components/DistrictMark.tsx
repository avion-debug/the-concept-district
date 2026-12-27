type DistrictMarkProps = {
  className?: string;
  title?: string;
};

export function DistrictMark({ className, title = "The Concept District mark" }: DistrictMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <rect x="3" y="5" width="27" height="25" fill="currentColor" />
      <rect x="34" y="3" width="27" height="27" fill="currentColor" />
      <rect x="5" y="34" width="25" height="27" fill="currentColor" />
      <rect x="34" y="34" width="27" height="27" fill="#F2AD63" />
    </svg>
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
