import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import LogoLink from "./LogoLink.tsx";

const NAV_ITEMS = [
  { num: "01", label: "Home", href: "/" },
  { num: "02", label: "About SKYP", href: "/about" },
  { num: "03", label: "Gallery", href: "/projects" },
  { num: "04", label: "Contact", href: "/contact" },
];

export default function MobileNavigation({ activePage = "Home" }: { activePage?: string }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (label: string) =>
    label === activePage || (label === "About SKYP" && activePage === "About");

  return (
    <>
      <div className="skyp_mnav_bar">
        <LogoLink className="nav_desktop_logo skyp_mnav_logo w-inline-block" imageId="1" />

        <button
          type="button"
          className="skyp_mnav_trigger"
          aria-expanded={open}
          aria-label="Open navigation menu"
          onClick={() => setOpen(true)}
        >
          <span className="skyp_mnav_bracket">[</span>
          <span className="skyp_mnav_dot" aria-hidden="true" />
          <span className="skyp_mnav_label">MENU</span>
          <span className="skyp_mnav_bars" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="skyp_mnav_bracket">]</span>
        </button>
      </div>

      {open && (
        <div
          className="skyp_mnav_drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="skyp_mnav_drawer_glow" aria-hidden="true" />

          <div className="skyp_mnav_drawer_top">
            <LogoLink className="nav_desktop_logo skyp_mnav_logo w-inline-block" imageId="1" />

            <button
              type="button"
              className="skyp_mnav_trigger is-close"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
            >
              <span className="skyp_mnav_bracket">[</span>
              <span className="skyp_mnav_label">CLOSE</span>
              <span className="skyp_mnav_close_x" aria-hidden="true">×</span>
              <span className="skyp_mnav_bracket">]</span>
            </button>
          </div>

          <nav className="skyp_mnav_links" aria-label="Primary">
            {NAV_ITEMS.map((item, idx) => {
              const active = isActive(item.label);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`skyp_mnav_link${active ? " is-active" : ""}`}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="skyp_mnav_link_num">{item.num}</span>
                  <span className="skyp_mnav_link_text">{item.label}</span>
                  <span className="skyp_mnav_link_arrow" aria-hidden="true">
                    {active ? "●" : "↗"}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="skyp_mnav_drawer_footer">
            <div className="skyp_mnav_loc">INDORE · MUMBAI</div>
            <div className="skyp_mnav_contacts">
              <a href="tel:+918818881005">+91 881 888 1005</a>
              <a href="mailto:skypcreativestudio@gmail.com">skypcreativestudio@gmail.com</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
