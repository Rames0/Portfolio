import type { ElementType } from "react";

interface Props {
  text: string;
  as?: ElementType;
  className?: string;
  speed?: number;
  delay?: number;
}

export function ScrollTypewriter({ text, as: Tag = "p", className }: Props) {
  return <Tag className={className}>{text}</Tag>;
}
