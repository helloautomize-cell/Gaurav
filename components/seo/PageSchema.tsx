import JsonLd from "@/components/JsonLd";
import { getSeoPage } from "@/lib/seo/pages";
import { schemaForPage } from "@/lib/seo/schema";

/** Route-level machine-readable structured data. */
export default function PageSchema({ path }: { path: string }) {
  return <JsonLd data={schemaForPage(getSeoPage(path))} />;
}
