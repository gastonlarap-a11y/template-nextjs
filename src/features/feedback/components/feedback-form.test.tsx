import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { submitFeedback } from "../actions";
import { FeedbackForm } from "./feedback-form";

vi.mock("../actions", () => ({
  submitFeedback: vi.fn(),
}));

const submitFeedbackMock = vi.mocked(submitFeedback);

describe("FeedbackForm", () => {
  beforeEach(() => {
    submitFeedbackMock.mockReset();
  });

  it("shows an inline error on blur and does not submit invalid data", async () => {
    const user = userEvent.setup();
    render(<FeedbackForm />);

    await user.type(screen.getByLabelText("Email"), "not-an-email");
    await user.tab();

    expect(
      await screen.findByText("Enter a valid email address."),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Send feedback" }));
    expect(submitFeedbackMock).not.toHaveBeenCalled();
  });

  it("submits valid data through the server action and confirms success", async () => {
    submitFeedbackMock.mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    render(<FeedbackForm />);

    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(
      screen.getByLabelText("Message"),
      "This template is looking great!",
    );
    await user.click(screen.getByRole("button", { name: "Send feedback" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Thanks! Your feedback was sent.",
    );
    expect(submitFeedbackMock).toHaveBeenCalledWith({
      email: "ada@example.com",
      message: "This template is looking great!",
    });
  });

  it("shows the server error and keeps the entered values", async () => {
    submitFeedbackMock.mockResolvedValue({
      ok: false,
      error: "Something went wrong on the server.",
    });
    const user = userEvent.setup();
    render(<FeedbackForm />);

    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(
      screen.getByLabelText("Message"),
      "This template is looking great!",
    );
    await user.click(screen.getByRole("button", { name: "Send feedback" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Something went wrong on the server.",
    );
    expect(screen.getByLabelText("Email")).toHaveValue("ada@example.com");
    expect(screen.getByLabelText("Message")).toHaveValue(
      "This template is looking great!",
    );
  });
});
