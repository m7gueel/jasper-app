import WeeklyHighlights from "@/components/WeeklyHighlights";
import { getWeeklyHighlights } from "@/lib/highlights";

export const dynamic = "force-dynamic";

export default async function WeeklyHighlightsSection() {
  const { streaming, cinema } = await getWeeklyHighlights();

  return <WeeklyHighlights streamingTitles={streaming} cinemaTitles={cinema} />;
}
