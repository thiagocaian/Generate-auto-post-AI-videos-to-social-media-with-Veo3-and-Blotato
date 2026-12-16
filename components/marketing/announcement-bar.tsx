"use client";

import React from "react";

export default function AnnouncementBar() {
  return (
    <div role="region" aria-label="Announcement" className="bg-[#0A0038]">
      <a
        href="/contact"
        className="flex min-h-11 items-center justify-center px-4 py-2 text-center text-[13px] font-medium text-white transition-colors hover:text-white/90"
      >
        <span>
          Specialists in repetitive office tasks — Free Automation Assessment for trade and fulfilment{" "}
          <span aria-hidden="true">→</span>
        </span>
      </a>
    </div>
  );
}
