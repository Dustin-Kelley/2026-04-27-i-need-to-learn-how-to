import { useState } from "react";

export type LaunchButtonProps = {
  label?: string;
  onLaunch?: (launchCount: number) => void;
  disabled?: boolean;
  loading?: boolean;
};

export function LaunchButton({
  label = "Launch widget",
  onLaunch,
  disabled = false,
  loading = false,
}: LaunchButtonProps) {
  const [count, setCount] = useState(0);
  const isDisabled = disabled || loading;

  return (
    <button
      aria-busy={loading || undefined}
      className={`sdk-button${loading ? " sdk-button--loading" : ""}`}
      disabled={isDisabled}
      onClick={() => {
        if (isDisabled) {
          return;
        }
        const nextCount = count + 1;
        setCount(nextCount);
        onLaunch?.(nextCount);
      }}
      type="button"
    >
      {loading ? (
        <>
          <span aria-hidden="true" className="sdk-button__spinner" />
          Launching…
        </>
      ) : (
        label
      )}
    </button>
  );
}
