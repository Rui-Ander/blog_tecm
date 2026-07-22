type Props = {
  banner?: string;
  title: string;
  className?: string;
};

export function Thumb({ banner, title, className = "" }: Props) {
  if (banner) {
    return (
      <img
        src={banner}
        alt={title}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`thumb-placeholder h-full w-full text-3xl ${className}`}>
      Lorem<br />ipsum
    </div>
  );
}
