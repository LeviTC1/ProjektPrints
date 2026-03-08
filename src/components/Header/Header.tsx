import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { assets } from "../../data/assets";
import { navItems } from "../../data/siteContent";
import type { NavItem } from "../../types/content";

function itemIsActive(item: NavItem, pathname: string) {
  if (pathname === item.path) {
    return true;
  }

  return item.children?.some((child) => child.path === pathname) ?? false;
}

export function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="pp-site-header">
      <div className="pp-container pp-header-inner desktop">
        <Link className="pp-logo-link" to="/" aria-label="Projekt Prints home">
          <img src={assets.common.footerLogo} alt="Projekt Prints" className="pp-logo" />
        </Link>

        <nav aria-label="Main navigation" className="pp-nav-desktop">
          <ul className="pp-nav-list">
            {navItems.map((item) => {
              const active = itemIsActive(item, location.pathname);

              if (!item.children) {
                return (
                  <li key={item.path} className="pp-nav-item">
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        ["pp-nav-link", isActive ? "is-active" : "", active ? "is-active" : ""]
                          .filter(Boolean)
                          .join(" ")
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              return (
                <li
                  key={item.path}
                  className={["pp-nav-item", "has-children", active ? "is-active" : ""]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <NavLink to={item.path} className="pp-nav-link">
                    {item.label}
                  </NavLink>
                  <span className="pp-nav-caret" aria-hidden="true" />
                  <ul className="pp-subnav" aria-label="Services sub menu">
                    {item.children.map((child) => (
                      <li key={child.path} className="pp-subnav-item">
                        <NavLink
                          to={child.path}
                          className={({ isActive }) =>
                            ["pp-subnav-link", isActive ? "is-active" : ""].filter(Boolean).join(" ")
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="pp-container pp-header-inner mobile">
        <Link className="pp-logo-link" to="/" aria-label="Projekt Prints home">
          <img src={assets.common.footerLogo} alt="Projekt Prints" className="pp-logo" />
        </Link>

        <button
          type="button"
          className="pp-menu-toggle"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen(true);
            setMobileServicesOpen(false);
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={["pp-mobile-nav", menuOpen ? "is-open" : ""].filter(Boolean).join(" ")}>
        <button
          type="button"
          className="pp-mobile-nav-overlay"
          onClick={closeMobileMenu}
          aria-label="Close menu"
        />
        <aside className="pp-mobile-nav-panel" aria-label="Mobile menu">
          <button type="button" className="pp-mobile-close" onClick={closeMobileMenu}>
            Close
          </button>

          <ul className="pp-mobile-nav-list">
            {navItems.map((item) => {
              const active = itemIsActive(item, location.pathname);

              if (!item.children) {
                return (
                  <li key={item.path} className="pp-mobile-nav-item">
                    <NavLink
                      to={item.path}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        ["pp-mobile-nav-link", isActive || active ? "is-active" : ""]
                          .filter(Boolean)
                          .join(" ")
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              return (
                <li key={item.path} className="pp-mobile-nav-item has-children">
                  <div className="pp-mobile-services-row">
                    <NavLink
                      to={item.path}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        ["pp-mobile-nav-link", isActive || active ? "is-active" : ""]
                          .filter(Boolean)
                          .join(" ")
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      className="pp-mobile-caret"
                      aria-label="Toggle services links"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((previous) => !previous)}
                    >
                      {mobileServicesOpen ? "-" : "+"}
                    </button>
                  </div>

                  <ul className={["pp-mobile-subnav", mobileServicesOpen ? "is-open" : ""].join(" ")}>
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <NavLink
                          to={child.path}
                          onClick={closeMobileMenu}
                          className={({ isActive }) =>
                            ["pp-mobile-subnav-link", isActive ? "is-active" : ""]
                              .filter(Boolean)
                              .join(" ")
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </header>
  );
}
