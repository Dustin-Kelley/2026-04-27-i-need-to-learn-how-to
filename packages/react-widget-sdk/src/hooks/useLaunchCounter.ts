import { useState } from "react";

export function useLaunchCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  return {
    count,
    increment: () => setCount((current) => current + 1),
    reset: () => setCount(initialValue)
  };
}
