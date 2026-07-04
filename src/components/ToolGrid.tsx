import { tools } from "../config/tools";
import ToolCard from "./ToolCard";

export default function ToolGrid() {
  return (
    <section
      aria-label="AI applications"
      className="px-4 pb-10 pt-10 sm:pb-12 lg:pb-14"
    >
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-8">
        {tools.map((tool, i) => (
          <div
            key={tool.id}
            className="w-full motion-safe:animate-blur-rise sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]"
            style={{ animationDelay: `${880 + i * 130}ms` }}
          >
            <ToolCard tool={tool} />
          </div>
        ))}
      </div>
    </section>
  );
}
