import type { Meta, StoryObj } from "@storybook/react";
import { StatusBadge } from "../components/StatusBadge";

const meta = {
  title: "SDK/StatusBadge",
  component: StatusBadge,
  args: {
    status: "idle"
  }
} satisfies Meta<typeof StatusBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Idle: Story = {};

export const Success: Story = {
  args: {
    status: "success"
  }
};

export const Error: Story = {
  args: {
    status: "error"
  }
};
