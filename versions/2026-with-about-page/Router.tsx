import { useEffect, useState, type ReactNode, type MouseEvent } from "react";

/**
 * Tiny hash-based router — no dependency, works in a single-file build.
 * Routes: "/" (home) and "/about"
 */

export type Route = "/" | "/about";

function readRoute(): Route {
  const h = window.location.hash.replace(/^#/, "");
  return h === "/about" ? "/about" : "/";
}

export function useRoute(): [Route, (r: Route) => void] {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const onHash = () => {
      const next = readRoute();
      setRoute(next);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (r: Route) => {
    if (r === "/") {
      window.location.hash = "";
    } else {
      window.location.hash = r;
    }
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
