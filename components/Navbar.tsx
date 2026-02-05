"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="navbar navbar-expand-md navbar-dark mgw-navbar fixed-top">
      <div className="container">
        <Link href="/" className="navbar-brand d-flex flex-column p-0">
          <span className="mgw-brand-main">MGW</span>
          <span className="mgw-brand-tagline">MY GREAT WEBSITE</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link
                href="/"
                className={`nav-link mgw-nav-link ${pathname === "/" ? "active" : ""}`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/contact"
                className={`nav-link mgw-nav-link ${pathname === "/contact" ? "active" : ""}`}
              >
                Contact Us
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/login"
                className={`nav-link mgw-nav-link ${pathname === "/login" ? "active" : ""}`}
              >
                Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
