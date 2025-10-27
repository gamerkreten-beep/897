import React, { Component, ReactNode } from 'react';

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
