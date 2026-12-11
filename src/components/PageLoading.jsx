import { Component } from "react";

function Lines({ count = 3 }) {
  return <div className="skeleton-lines">{Array.from({ length: count }, (_, i) => <span key={i} className="skeleton-block" />)}</div>;
}

export function PageLoading({ page }) {
  return <div className={`page-loading loading-${page}`} role="status" aria-live="polite" aria-busy="true">
    <span className="sr-only">화면을 불러오는 중입니다.</span>
    <div aria-hidden="true">
      <div className="page-intro"><span className="skeleton-block skeleton-title" /></div>
      <div className="loading-columns">
        <div className="loading-paper">
          {page === "region" ? <div className="skeleton-block skeleton-map" /> : <><Lines count={1} /><div className="loading-fields">{Array.from({ length: 6 }, (_, i) => <div key={i}><span className="skeleton-block skeleton-label" /><span className="skeleton-block skeleton-input" /></div>)}</div><Lines count={2} /></>}
        </div>
        <div className="loading-summary"><Lines count={2} /><span className="skeleton-block skeleton-amount" /><Lines count={4} /><div className="loading-divider" /><Lines count={3} /></div>
      </div>
    </div>
  </div>;
}

export class PageLoadBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <div className="page-load-error" role="alert"><h2>화면을 불러오지 못했습니다.</h2><button className="primary-action" onClick={() => window.location.reload()}>새로고침</button></div>;
    return this.props.children;
  }
}
