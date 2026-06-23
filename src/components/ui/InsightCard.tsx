"use client";

import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Sparkles } from "lucide-react";

interface InsightCardProps {
  title: string;
  summary: string;
  highlights: string[];
  badge?: string;
}

export function InsightCard({ title, summary, highlights, badge }: InsightCardProps) {
  return (
    <Card neon glow>
      <CardHeader
        title={title}
        action={
          badge ? (
            <Badge variant="accent">{badge}</Badge>
          ) : (
            <Sparkles className="h-4 w-4 text-accent" />
          )
        }
      />
      <p className="text-sm leading-relaxed text-foreground/90">{summary}</p>
      {highlights.length > 0 && (
        <ul className="mt-4 space-y-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs text-muted before:mt-1.5 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-accent before:content-['']"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
