export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ tool: [] }];
}

export { metadata, viewport } from "next-sanity/studio";

import { Studio } from "./Studio";

export default function StudioPage() {
  return <Studio />;
}
