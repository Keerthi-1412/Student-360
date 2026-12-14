import { createFileRoute } from "@tanstack/react-router";
import { Card, PageHeader } from "@/components/ui-kit";
import { UPDATES } from "@/lib/updates";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/updates")({
  head: () => seo("Updates", "What's new in Student360 and what's coming next."),
  component: Updates,
});

// release history page
function Updates() {
  return (
    <>
      <PageHeader title="Updates" subtitle="Released and upcoming versions." />
      {/* one card per version */}
      <div className="space-y-3">
        {UPDATES.map((u) => (
          <Card
            key={u.version}
            title={u.version}
            action={
              <span className={`pill ${u.status === "released" ? "pill-safe" : "pill-muted"}`}>
                {u.status}
              </span>
            }
          >
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {u.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
