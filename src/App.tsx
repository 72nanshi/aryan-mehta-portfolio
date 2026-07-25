/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import GridBackground from "./components/GridBackground";
import Hero from "./components/Hero";
import Ventures from "./components/Ventures";
import Thinking from "./components/Thinking";
import Now from "./components/Now";
import Connect from "./components/Connect";

export default function App() {
  return (
    <div className="relative min-h-screen bg-brand-bg text-brand-text font-sans antialiased selection:bg-brand-accent selection:text-brand-bg">
      {/* Grid lines layout architecture */}
      <GridBackground />

      {/* Main Sections */}
      <main className="w-full relative z-10">
        <Hero />
        <Ventures />
        <Thinking />
        <Now />
        <Connect />
      </main>
    </div>
  );
}
