import { sanitizeRichHtml } from "@/lib/cms/sanitize";
import { cn } from "@/lib/utils";

/**
 * Renders either plain text or sanitized CMS HTML descriptions consistently
 * while preserving existing typography classes.
 */
export function SafeRichText({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const looksLikeHtml = /<[a-z][\s\S]*>/i.test(content);
  if (!looksLikeHtml) {
    return <p className={className}>{content}</p>;
  }

  const clean = sanitizeRichHtml(content) || "";
  return (
    <div
      className={cn(
        "[&_p+p]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-electric-blue [&_a]:underline",
        className
      )}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}
