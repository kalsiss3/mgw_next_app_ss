"use client";

import { useState } from "react";

export default function CheckboxPage() {
  const [checked, setChecked] = useState(false);

  return (
    <main className="container" style={{ paddingTop: "6rem" }}>
      <div className="row justify-content-center">
        <div className="col-12 col-md-8">
          <h2 className="mgw-section-title mb-3">Checkbox Demo</h2>
          <p className="mgw-section-desc mb-4">
            This page shows a simple checkbox control built with React and
            Bootstrap styling.
          </p>

          <div className="mb-3">
            <label htmlFor="demoCheckbox" className="mgw-checkbox">
              <input
                id="demoCheckbox"
                type="checkbox"
                className="form-check-input mgw-checkbox-input"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
              />
              <span className="mgw-checkbox-label">Blog (48)</span>
            </label>
          </div>

          <div className="alert alert-info" role="status">
            Checkbox is currently{" "}
            <strong>{checked ? "CHECKED" : "UNCHECKED"}</strong>.
          </div>
        </div>
      </div>
    </main>
  );
}

