import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LaunchButton } from "./LaunchButton";

describe("LaunchButton", () => {
  it("calls onLaunch with the next launch count", async () => {
    const user = userEvent.setup();
    const onLaunch = vi.fn();

    render(<LaunchButton onLaunch={onLaunch} />);

    await user.click(screen.getByRole("button", { name: "Launch widget" }));
    await user.click(screen.getByRole("button", { name: "Launch widget" }));

    expect(onLaunch).toHaveBeenNthCalledWith(1, 1);
    expect(onLaunch).toHaveBeenNthCalledWith(2, 2);
  });
});
