import { THREADS } from "@/lib/mock/threads";
import { ThreadView } from "@/components/ThreadView";

// Static export needs every thread page listed up front. In the live version
// this page is rendered on the server per request instead.
export function generateStaticParams() {
  return THREADS.map((t) => ({ id: t.id }));
}
export const dynamicParams = false;

export default async function ThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ThreadView id={id} />;
}
