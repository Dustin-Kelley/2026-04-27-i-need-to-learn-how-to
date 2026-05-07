import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { LaunchButton } from "../components/LaunchButton";

const meta = {
  title: "SDK/LaunchButton",
  component: LaunchButton,
  args: {
    label: "Open support widget",
    onLaunch: fn()
  }
} satisfies Meta<typeof LaunchButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomLabel: Story = {
  args: {
    label: "Start checkout flow"
  }
};

export const LoadingDisabled: Story = {
  args: {
    loading: true
  }
};
