"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ArchivedProject() {
  useEffect(() => {
    window.location.replace("/#product-design");
  }, []);

  return (
    <main className="shell" style={{ paddingBlock: "80px" }}>
      <p>This project is no longer featured.</p>
      <Link href="/#product-design">View selected work ↗</Link>
    </main>
  );
}
