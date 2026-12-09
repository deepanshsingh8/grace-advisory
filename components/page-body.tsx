import { OnThisPage } from "@/components/on-this-page";

/**
 * Long-form body for inner pages and articles, set like a document: serif
 * text at a reading measure, numbered section headings (clause numbers hang
 * in the gutter), and an "On this page" index in the margin column.
 * Styles live in globals.css → .prose-doc.
 */
export function PageBody({ children }: { children: React.ReactNode }) {
  const bodyId = "doc-body";
  return (
    <section className="section-pad">
      <div className="wrap doc-grid">
        <aside className="hidden lg:block">
          <OnThisPage bodyId={bodyId} />
        </aside>
        <article id={bodyId} className="prose-doc max-w-[42rem]">
          {children}
        </article>
      </div>
    </section>
  );
}
