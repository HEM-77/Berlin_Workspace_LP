import Hero from "./components/Hero";
import ToolGrid from "./components/ToolGrid";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-neutral-50">
      <div
        aria-hidden="true"
        className="bg-workspace-ambient motion-safe:animate-breathe pointer-events-none absolute inset-0 -z-10"
      />
      <header>
        <Hero />
      </header>
      <main className="flex-1">
        <ToolGrid />
      </main>
      <Footer />
    </div>
  );
}
