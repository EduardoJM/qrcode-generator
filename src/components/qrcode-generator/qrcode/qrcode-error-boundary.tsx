import { Component, type PropsWithChildren } from "react";

interface State {
  hasError: boolean;
}

export class QRCodeErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <p className="text-center text-destructive" role="alert">
          Texto muito longo para gerar um QR Code.
        </p>
      );
    }
    return this.props.children;
  }
}
