export type StatusBadgeProps = {
  status: "idle" | "loading" | "success" | "error";
};

const statusToLabel: Record<StatusBadgeProps["status"], string> = {
  idle: "Idle",
  loading: "Loading",
  success: "Success",
  error: "Error"
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`sdk-badge sdk-badge--${status}`}>
      {statusToLabel[status]}
    </span>
  );
}
