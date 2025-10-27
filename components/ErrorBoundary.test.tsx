import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { V0Dashboard } from "./ErrorBoundary";

describe("V0Dashboard", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });
    afterEach(() => {
        vi.useRealTimers();
    });

    it("renders dashboard UI elements", () => {
        render(<V0Dashboard />);
        expect(
            screen.getByText(/SlavkoKernel™ META HIBRID — v0\.dev Dashboard/i)
        ).toBeInTheDocument();
        expect(
            screen.getByPlaceholderText(/Unesi prompt za AI kernel/i)
        ).toBeInTheDocument();
        expect(
            screen.getByRole("button", { name: /Pošalji kernelu/i })
        ).toBeInTheDocument();
        expect(
            screen.getByText(/Dizajn inspiriran v0\.dev/i)
        ).toBeInTheDocument();
    });

    it("updates prompt input value", () => {
        render(<V0Dashboard />);
        const input = screen.getByPlaceholderText(/Unesi prompt/i) as HTMLInputElement;
        fireEvent.change(input, { target: { value: "Test prompt" } });
        expect(input.value).toBe("Test prompt");
    });

    it("shows loading indicator after submit", async () => {
        render(<V0Dashboard />);
        const input = screen.getByPlaceholderText(/Unesi prompt/i);
        fireEvent.change(input, { target: { value: "Test prompt" } });
        const button = screen.getByRole("button", { name: /Pošalji kernelu/i });
        fireEvent.submit(button.closest("form")!);

        expect(screen.getByText(/AI kernel analizira/i)).toBeInTheDocument();
        expect(button).toBeDisabled();
    });

    it("shows AI response after simulated API call", async () => {
        render(<V0Dashboard />);
        const input = screen.getByPlaceholderText(/Unesi prompt/i);
        fireEvent.change(input, { target: { value: "Test prompt" } });
        const button = screen.getByRole("button", { name: /Pošalji kernelu/i });
        fireEvent.submit(button.closest("form")!);

        act(() => {
            vi.advanceTimersByTime(1200);
        });

        expect(
            screen.getByText(/\[AI\] Analiza: 'Test prompt'/)
        ).toBeInTheDocument();
        expect(
            screen.getByText(/Scoring: 8\.5\/10/)
        ).toBeInTheDocument();
        expect(
            screen.getByText(/Sugestije: Dodaj vizualizaciju, optimiziraj performanse\./)
        ).toBeInTheDocument();
    });
});