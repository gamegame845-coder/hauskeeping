import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BookmarkSimple, HouseSimple, X } from "@phosphor-icons/react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs";
import { Dialog } from "./components/Dialog";
import { ComparePolicies, Coverage, PolicyArchive } from "./components/PolicyArchive";
import { PageLoading, PageLoadBoundary } from "./components/PageLoading";
import { NavigationIndicator } from "./components/NavigationIndicator";
import { DEFAULT_PLAN, validPlan } from "./lib/finance";
import { POLICIES } from "./data/policies";
import { regionById } from "./data/geography";
import { BASE_FILTERS, readRoute, serializeRoute } from "./lib/navigation";

const Planner = lazy(() => import("./components/Planner").then((module) => ({ default: module.Planner })));
const RegionalGuide = lazy(() => import("./components/RegionalGuide").then((module) => ({ default: module.RegionalGuide })));
function readSaved() {
  try { const value = JSON.parse(localStorage.getItem("house-direction-bookmarks-v2")); return Array.isArray(value) ? [...new Set(value.filter((id) => POLICIES.some((p) => p.id === id)))] : []; } catch { return []; }
}
function readPlan() {
  try { const value = JSON.parse(localStorage.getItem("house-direction-plan-v2")); return validPlan(value) ? value : { ...DEFAULT_PLAN }; } catch { return { ...DEFAULT_PLAN }; }
}
function currentRoute() { return readRoute(window.location.search); }
export function App() {
  const [view, setView] = useState(() => currentRoute().view), [saved, setSaved] = useState(readSaved), [plan, setPlan] = useState(readPlan);
  const [filters, setFilters] = useState(() => currentRoute().filters), [selectedId, setSelectedId] = useState(() => currentRoute().policy), [compare, setCompare] = useState([]);
  const [regionalState, setRegionalState] = useState(() => ({ regionId: currentRoute().regionId, type: currentRoute().regionalType, query: currentRoute().regionalQuery, checks: {} }));
  const [plannerState, setPlannerState] = useState({ drafts: {}, errors: {}, savedAt: "" });
  const [dialog, setDialog] = useState(null), [announcement, setAnnouncement] = useState("");
  const noticeTimer = useRef(null), dialogLauncher = useRef(null);
  const openDialog = (name) => { dialogLauncher.current = document.activeElement; setDialog(name); };
  const notify = (message) => { clearTimeout(noticeTimer.current); setAnnouncement(message); noticeTimer.current = setTimeout(() => setAnnouncement(""), 6000); };
  useEffect(() => () => clearTimeout(noticeTimer.current), []);
  useEffect(() => {
    const url = new URL(window.location.href);
    url.search = serializeRoute({ view, filters, policy: selectedId, regionalState });
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }, [view, filters, selectedId, regionalState]);
  useEffect(() => {
    const sync = () => {
      const route = currentRoute();
      setView(route.view);
      if (route.view === "archive") { setSelectedId(route.policy); setFilters(route.filters); }
      if (route.view === "region") setRegionalState((old) => ({ ...old, regionId: route.regionId, type: route.regionalType, query: route.regionalQuery }));
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const save = (id) => {
    const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem("house-direction-bookmarks-v2", JSON.stringify(next)); notify(next.includes(id) ? "이 브라우저에 저장했습니다." : "정책 저장을 해제했습니다."); }
    catch { notify("저장 공간이 없어 이 화면에서만 유지됩니다."); }
  };
  const writeRoute = (next, changes = {}) => {
    const url = new URL(window.location.href); url.search = serializeRoute({ view: next, filters, policy: selectedId, regionalState, ...changes }); url.hash = "";
    if (url.href !== window.location.href) window.history.pushState(null, "", url);
  };
  const navigate = (next, changes = {}) => { writeRoute(next, changes); setView(next); window.scrollTo({ top: 0, behavior: "instant" }); };
  const selectRegion = (id) => {
    if (!regionById(id)) return;
    const next = { ...regionalState, regionId: id };
    setRegionalState(next); writeRoute("region", { regionalState: next });
  };
  const explore = (region) => {
    const next = { ...BASE_FILTERS, region };
    setFilters(next); writeRoute("archive", { filters: next }); setView("archive");
    window.scrollTo({ top: 0, behavior: "instant" }); requestAnimationFrame(() => document.getElementById("main-content")?.focus());
  };
  return <div className="app-shell">
    <div inert={dialog ? true : undefined}>
      <a className="skip-link" href="#main-content">본문으로 바로가기</a>
      <Tabs value={view} onValueChange={navigate} className="app-tabs">
        <header className="topbar"><div className="topbar-inner"><a className="brand" href="/" aria-label="Hauskeeping 홈"><HouseSimple size={25} weight="bold" /><span>Hauskeeping</span></a><TabsList className="main-navigation" variant="line" aria-label="주요 메뉴"><NavigationIndicator view={view} /><TabsTrigger value="archive">부동산 정책</TabsTrigger><TabsTrigger value="plan">자금 계산</TabsTrigger><TabsTrigger value="region">지역 정보</TabsTrigger></TabsList><button className="header-saved" onClick={() => { const next = { ...BASE_FILTERS, savedOnly: true }; setFilters(next); navigate("archive", { filters: next }); }} aria-label={`저장한 정책 ${saved.length}건 보기`}><BookmarkSimple size={20} /><span>저장한 정책</span><small>{saved.length}</small></button></div></header>
        <main id="main-content" tabIndex={-1} className="page-container">
          <TabsContent value="archive" className="page-panel"><PolicyArchive saved={saved} onSave={save} filters={filters} setFilters={setFilters} selectedId={selectedId} setSelectedId={setSelectedId} compare={compare} setCompare={setCompare} onCompare={() => openDialog("compare")} onCoverage={() => openDialog("coverage")} notify={notify} /></TabsContent>
          <TabsContent value="plan" className="page-panel"><PageLoadBoundary><Suspense fallback={<PageLoading page="plan" />}><Planner plan={plan} setPlan={setPlan} state={plannerState} setState={setPlannerState} notify={notify} onPolicy={() => { const next = { ...BASE_FILTERS, category: "대출 규제" }; setFilters(next); navigate("archive", { filters: next }); }} /></Suspense></PageLoadBoundary></TabsContent>
          <TabsContent value="region" className="page-panel"><PageLoadBoundary><Suspense fallback={<PageLoading page="region" />}><RegionalGuide state={regionalState} setState={setRegionalState} onSelectRegion={selectRegion} onExplore={explore} onPlan={() => navigate("plan")} /></Suspense></PageLoadBoundary></TabsContent>
        </main>
      </Tabs>
      <footer className="site-footer"><div><span className="footer-brand">Hauskeeping</span></div><div><button onClick={() => openDialog("coverage")}>수록 기준</button><span>입력한 정보는 외부로 전송되지 않습니다.</span></div></footer>
    </div>
    {announcement && <div className="toast" role="status"><span>{announcement}</span><button aria-label="안내 닫기" onClick={() => setAnnouncement("")}><X size={17} /></button></div>}
    {dialog === "coverage" && <Dialog returnFocus={dialogLauncher.current} title="수록 기준" onClose={() => setDialog(null)}><Coverage /></Dialog>}
    {dialog === "compare" && <Dialog returnFocus={dialogLauncher.current} title="두 정책 비교" wide onClose={() => setDialog(null)}><ComparePolicies ids={compare} /></Dialog>}
  </div>;
}
