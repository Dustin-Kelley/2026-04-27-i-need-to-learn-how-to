import { useState } from "react";

export type LaunchButtonProps = {
  label?: string;
  onLaunch?: (launchCount: number) => void;
};

export function LaunchButton({
  label = "Launch widget",
  onLaunch
}: LaunchButtonProps) {
  const [count, setCount] = useState(0);

  return (
    <button
      className="sdk-button"
      onClick={() => {
        const nextCount = count + 1;
        setCount(nextCount);
        onLaunch?.(nextCount);
      }}
      type="button"
    >
      {label}
    </button>
  );
}
