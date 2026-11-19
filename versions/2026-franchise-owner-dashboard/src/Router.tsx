import { useEffect, useState, type ReactNode, type MouseEvent } from "react";

/**
 * Tiny hash-based router — no dependency, works in a single-file build.
 * Hash routes keep public and admin pages working in the single-file build.
 */

export type Route = "/" | "/about" | "/admin" | "/dashboard" | "/warranty" | "/franchise";

function readRoute(): Route {
  const h = window.location.hash.replace(/^#/, "");
  if (h === "/about") return "/about";
  if (h === "/warranty") return "/warranty";
  if (h === "/franchise" || h === "/franchise/dashboard") return "/franchise";
  if (h === "/admin" || h === "/dashboard") return "/admin";
  return "/";
}

export function useRoute(): [Route, (r: Route) => void] {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const onHash = () => {
      const next = readRoute();
      setRoute(next);
      // Let normal in-page anchors scroll to their sections instead of jumping to top.
      if (window.location.hash.startsWith("#/")) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (r: Route) => {
    window.location.hash = r === "/" ? "" : r;
  };

  return [route, navigate];
}

/** Anchor that drives the hash router instead of a full page reload. */
export function Link({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href === "/" ? "#/" : `#${href}`}
      className={className}
      onClick={onClick}
    >
      {children}
    </a>
  );
}
