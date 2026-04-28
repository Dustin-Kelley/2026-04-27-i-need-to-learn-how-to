import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useLaunchCounter } from "./useLaunchCounter";

describe("useLaunchCounter", () => {
  it("increments and resets the count", () => {
    const { result } = renderHook(() => useLaunchCounter(2));

    act(() => {
      result.current.increment();
      result.current.increment();
    });

    expect(result.current.count).toBe(4);

    act(() => {
      result.current.reset();
    });

    expect(result.current.count).toBe(2);
  });
});
