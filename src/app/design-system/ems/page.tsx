import type { Metadata } from "next";
import { EmsConsole } from "@/components/technology/EmsConsole";

/**
 * Internal: the EmsConsole on its own, so Stageshow's film.mjs can rehearse it
 * (it sizes the viewport to the whole document). Not linked, not indexed.
 */
export const metadata: Metadata = {
  title: "EmsConsole rehearsal (internal)",
  robots: { index: false, follow: false },
};

export default function EmsRehearsalPage() {
  return (
    <div className="container-site py-16">
      <h1 className="sr-only">EmsConsole rehearsal</h1>
      <div id="ems" className="max-w-[760px]">
        <EmsConsole />
      </div>
    </div>
  );
}
