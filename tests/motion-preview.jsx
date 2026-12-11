// Development-only fixture. The controls settle a real suspended promise;
// no artificial timer or test route is included in the production app.
import React, { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { PageLoading, PageLoadBoundary } from "../src/components/PageLoading";
import "../src/shadcn.css";
import "../src/interface.css";

let resolve, reject;
const Pending = lazy(() => new Promise((yes, no) => { resolve = yes; reject = no; }));
const page = new URLSearchParams(location.search).get("page") === "region" ? "region" : "plan";
createRoot(document.getElementById("root")).render(<main className="page-container">
  <p>테스트 전용</p>
  <button className="secondary-action" onClick={() => resolve({ default: () => <h1>로딩 완료</h1> })}>로딩 완료시키기</button>
  <button className="secondary-action" onClick={() => reject(new Error("Test-only chunk failure"))}>로딩 실패시키기</button>
  <PageLoadBoundary><Suspense fallback={<PageLoading page={page} />}><Pending /></Suspense></PageLoadBoundary>
</main>);
