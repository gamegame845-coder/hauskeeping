import { useEffect, useId, useRef } from "react";
import { X } from "@phosphor-icons/react";

export function Dialog({ title, children, onClose, returnFocus, wide = false }) {
  const id = useId(), dialogRef = useRef(null), closeRef = useRef(null), callback = useRef(onClose);
  callback.current = onClose;
  useEffect(() => {
    const focus = returnFocus || document.activeElement, overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (event) => {
      if (event.key === "Escape") { event.preventDefault(); callback.current(); }
      if (event.key !== "Tab") return;
      const items = [...dialogRef.current.querySelectorAll('button, a[href], input, select, summary, [tabindex="0"]')].filter((el) => !el.disabled && el.getClientRects().length);
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
    };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = overflow; window.removeEventListener("keydown", key); requestAnimationFrame(() => { if (focus?.isConnected) focus.focus(); }); };
  }, []);
  return <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={dialogRef} className={`dialog ${wide ? "dialog--wide" : ""}`} role="dialog" aria-modal="true" aria-labelledby={id}>
      <div className="dialog-header"><h2 id={id}>{title}</h2><button ref={closeRef} className="icon-button" onClick={onClose} aria-label="닫기"><X size={21} /></button></div>
      {children}
    </section>
  </div>;
}
