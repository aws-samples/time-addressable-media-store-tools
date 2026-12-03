import { Component } from "react";
import { Alert } from "@cloudscape-design/components";
import type { ErrorInfo, ReactNode } from "react";

type Props = {
  // When this value changes, a caught error is cleared and the children are rendered again.
  resetKey: string;
  children: ReactNode;
};

type State = {
  error: unknown;
};

// Catches errors thrown while a page renders, so the page shows an error message instead of the
// whole console being unmounted. React only supports error boundaries as class components.
class ErrorBoundary extends Component<Props, State> {
  state: State = { error: undefined };

  static getDerivedStateFromError(error: unknown): State {
    return { error: error ?? new Error("Unknown error") };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error("Page failed to render:", error, info.componentStack);
  }

  componentDidUpdate(prevProps: Props) {
    if (
      this.state.error !== undefined &&
      prevProps.resetKey !== this.props.resetKey
    ) {
      this.setState({ error: undefined });
    }
  }

  render() {
    const { error } = this.state;
    if (error !== undefined) {
      return (
        <Alert type="error" header="This page could not be displayed">
          {error instanceof Error ? error.message : String(error)}
        </Alert>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
