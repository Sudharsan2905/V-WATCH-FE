/**
 * Renders a schema.org JSON-LD block exactly as supplied (the copy-ready files
 * in src/data/schema). Server-rendered, so it is in the page source without
 * JavaScript. "<" is escaped so the JSON can never close the script tag early.
 *
 * Use it once per page, inside the page component (not in the shared layout),
 * so each page carries exactly one block.
 */
export default function JsonLd({ data }: Readonly<{ data: object }>) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
