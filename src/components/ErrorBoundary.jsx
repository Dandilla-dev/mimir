import { Component } from "react";
import mimirCharacter from "../assets/mimir-character.png";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // A real deployment should send this to an error-tracking service
    // (Sentry, etc.) rather than just the console.
    console.error("Mimir UI crashed:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="h-screen flex items-center justify-center bg-ink px-6">
        <div className="w-[380px] max-w-full text-center">
          <img
            src={mimirCharacter}
            alt="Мимир"
            className="w-14 h-14 rounded-full object-cover mx-auto mb-5 opacity-70"
          />
          <div className="font-display font-semibold text-lg text-stone mb-2">
            Что-то пошло не так
          </div>
          <div className="text-[13px] text-mist mb-6 leading-relaxed">
            Приложение столкнулось с непредвиденной ошибкой. Ваши данные в
            этой сессии не пострадали, но экран нужно перезагрузить.
          </div>
          <button
            onClick={this.handleReload}
            className="bg-bronze text-[#1A1409] font-semibold rounded-lg px-5 py-2.5 text-[13.5px] hover:brightness-110 transition-[filter]"
          >
            Перезагрузить
          </button>
          {this.state.error && (
            <div className="mt-5 font-mono text-[10px] text-mist-dim text-left bg-panel-2 border border-hairline rounded-lg p-3 overflow-auto max-h-32">
              {String(this.state.error?.message || this.state.error)}
            </div>
          )}
        </div>
      </div>
    );
  }
}
