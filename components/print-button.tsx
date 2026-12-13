"use client";

import { Printer } from "./icons";

export function PrintButton() {
  return (
    <button type="button" className="button button--quiet" onClick={() => window.print()}>
      <Printer /> Print
    </button>
  );
}
