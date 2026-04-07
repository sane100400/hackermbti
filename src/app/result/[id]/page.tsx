import { notFound } from "next/navigation";
import { findById } from "@/lib/db";
import { hackerTypes } from "@/data/results";
import type { HackerTypeKey } from "@/data/questions";
import SharedResultView from "./SharedResultView";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ResultPage({ params }: Props) {
  const { id } = await params;

  if (!id || id.length > 50) return notFound();

  const submission = findById(id);
  if (!submission) return notFound();

  const typeKey = submission.resultType as HackerTypeKey;
  const result = hackerTypes[typeKey];
  if (!result) return notFound();

  const scores = submission.scores as Record<HackerTypeKey, number>;
  const isLatent = submission.isLatent ?? false;

  return (
    <SharedResultView
      result={result}
      scores={scores}
      isLatent={isLatent}
      resultId={id}
    />
  );
}
