import type { ReactNode } from "react";

export type HelpTextProps = {
  children: ReactNode;
};

export function HelpText({ children }: HelpTextProps) {
  return <p className="sdk-help-text">{children}</p>;
}
