import { useEffect } from "react";
/** Keep consent UI out of search snippets without changing consent behaviour. */
export default function ConsentSnippetGuard() {
  useEffect(() => {
    const observed = new WeakSet<ShadowRoot>();
    const observers: MutationObserver[] = [];
    const mark = (root: ShadowRoot) =>
      root
        .querySelectorAll("div, span, section")
        .forEach((el) => el.setAttribute("data-nosnippet", ""));
    const discover = () =>
      document.querySelectorAll("efilli-layout-dynamic").forEach((host) => {
        const root = host.shadowRoot;
        if (!root || observed.has(root)) return;
        observed.add(root);
        mark(root);
        const observer = new MutationObserver(() => mark(root));
        observer.observe(root, { childList: true, subtree: true });
        observers.push(observer);
      });
    const observer = new MutationObserver(discover);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("efl-component-mounted", discover, true);
    discover();
    return () => {
      observer.disconnect();
      observers.forEach((o) => o.disconnect());
      document.removeEventListener("efl-component-mounted", discover, true);
    };
  }, []);
  return null;
}
