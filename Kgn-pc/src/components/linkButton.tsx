export default function LinkButton({
  link,
  text,
  target,
  className,
}: {
  link: string;
  text: string;
  target: string;
  className: string;
}) {
  return (
    <a href={link} className={className} target={target}>
      {text}
    </a>
  );
}
