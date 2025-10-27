import React, { Component, ReactNode, useState } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true } as State;
  }
  render() {
    return this.state.hasError ? (
      <div className="text-red-500 p-4">Something went wrong.</div>
    ) : (
      this.props.children
    );
  }
}

export function V0Dashboard() {
    const [prompt, setPrompt] = useState("");
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setResponse("");
        // Simulacija API poziva Ollama backendu
        setTimeout(() => {
            setResponse(
                "[AI] Analiza: '" + prompt + "'\nScoring: 8.5/10\nSugestije: Dodaj vizualizaciju, optimiziraj performanse."
            );
            setLoading(false);
        }, 1200);
    }

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4">
            <div className="max-w-xl w-full bg-card rounded-xl shadow-lg p-8 card-glow-border">
                <h1 className="text-3xl font-bold mb-4 text-primary">SlavkoKernel™ META HIBRID — v0.dev Dashboard</h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        className="px-4 py-2 rounded bg-input text-foreground border focus-visible:outline-ring"
                        placeholder="Unesi prompt za AI kernel..."
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        required />
                    <button
                        type="submit"
                        className="bg-primary text-primary-foreground px-6 py-2 rounded font-semibold hover:opacity-90 transition"
                        disabled
                    >
                        {loading ? "Analiziram..." : "Pošalji kernelu"}
                    </button>
                </form>
                <div className="mt-6 min-h-[80px]">
                    {loading && <div className="animate-pulse text-muted">AI kernel analizira...</div>}
                    {!loading && response && (
                        <pre className="bg-muted rounded p-4 text-sm whitespace-pre-wrap border mt-2">{response}</pre>
                    )}
                </div>
            </div>
            <footer className="mt-8 text-muted text-xs">Dizajn inspiriran v0.dev • Powered by SlavkoKernel™ META HIBRID</footer>
        </div>
    );
}
export default function Page() {
    return <V0Dashboard />;
}

