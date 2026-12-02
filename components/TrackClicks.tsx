"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/**
 * Counts the enquiries that never reach the contact form: a tap on a phone
 * number, a click on an email address, a click through to the sister site.
 * Renders nothing and changes nothing on the page.
 *
 * Each click is sent to Vercel Analytics (cookieless, always on) and, only
 * when the visitor has accepted analytics, to Google Analytics as an event.
 * Nothing personal is sent: the office number or address clicked is the
 * firm's own, and the page path is the only other detail.
 */
type Kind = "phone_click" | "email_click" | "outbound_click";

function classify(a: HTMLAnchorElement): { kind: Kind; target: string } | null {
  const href = a.getAttribute("href") ?? "";
  if (href.startsWith("tel:")) return { kind: "phone_click", target: href.slice(4) };
  if (href.startsWith("mailto:")) return { kind: "email_click", target: href.slice(7).split("?")[0] };
  if (/^https?:\/\//.test(href)) {
    try {
      const host = new URL(href).hostname.replace(/^www\./, "");
      if (host !== location.hostname.replace(/^www\./, "")) return { kind: "outbound_click", target: host };
    } catch {
      /* not a usable address */
    }
  }
  return null;
}

export default function TrackClicks() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      // the admin panel links to enquirers' own numbers and addresses
      if (location.pathname.startsWith("/admin")) return;
      const hit = classify(a);
      if (!hit) return;
      const page = location.pathname;
      try {
        track(hit.kind, { target: hit.target, page });
      } catch {
        /* analytics must never break a click */
      }
      window.gtag?.("event", hit.kind, { link_target: hit.target, page_path: page });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
