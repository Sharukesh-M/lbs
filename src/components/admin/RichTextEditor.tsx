"use client";

import * as React from "react";
import {
  Bold,
  Eraser,
  Heading3,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  id?: string;
  label: string;
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeightClass?: string;
}

/**
 * Clean, zero-dependency WYSIWYG rich-text editor for long descriptions.
 * Outputs formatted HTML that is sanitized server-side before saving to Supabase.
 */
export function RichTextEditor({
  id,
  label,
  value,
  onChange,
  placeholder = "Write description...",
  minHeightClass = "min-h-36",
}: RichTextEditorProps) {
  const editorRef = React.useRef<HTMLDivElement | null>(null);
  const [sourceMode, setSourceMode] = React.useState(false);

  React.useEffect(() => {
    if (!sourceMode && editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value, sourceMode]);

  const exec = (command: string, commandValue?: string) => {
    if (sourceMode) return;
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleLink = () => {
    const url = window.prompt("Enter link URL (https://... or /path):");
    if (!url) return;
    exec("createLink", url.trim());
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-xs font-semibold uppercase tracking-[0.08em] text-gunmetal"
        >
          {label}
        </label>
        <button
          type="button"
          onClick={() => setSourceMode((prev) => !prev)}
          className="font-mono text-[11px] text-plum-wine hover:underline cursor-pointer"
        >
          {sourceMode ? "Visual Editor" : "Clean Text / HTML"}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-border-subtle bg-white focus-within:border-plum-wine">
        {!sourceMode ? (
          <div className="flex flex-wrap items-center gap-1 border-b border-border-subtle bg-buttercream-soft/60 px-2 py-1.5">
            <ToolbarButton title="Bold" onClick={() => exec("bold")}>
              <Bold className="h-3.5 w-3.5" />
            </ToolbarButton>
            <ToolbarButton title="Italic" onClick={() => exec("italic")}>
              <Italic className="h-3.5 w-3.5" />
            </ToolbarButton>
            <ToolbarButton
              title="Subheading"
              onClick={() => exec("formatBlock", "H3")}
            >
              <Heading3 className="h-3.5 w-3.5" />
            </ToolbarButton>
            <ToolbarButton
              title="Bullet List"
              onClick={() => exec("insertUnorderedList")}
            >
              <List className="h-3.5 w-3.5" />
            </ToolbarButton>
            <ToolbarButton
              title="Numbered List"
              onClick={() => exec("insertOrderedList")}
            >
              <ListOrdered className="h-3.5 w-3.5" />
            </ToolbarButton>
            <ToolbarButton title="Insert Link" onClick={handleLink}>
              <LinkIcon className="h-3.5 w-3.5" />
            </ToolbarButton>
            <ToolbarButton
              title="Clear Formatting"
              onClick={() => exec("removeFormat")}
            >
              <Eraser className="h-3.5 w-3.5" />
            </ToolbarButton>
          </div>
        ) : null}

        {sourceMode ? (
          <textarea
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={cn(
              "w-full resize-y bg-white p-3 font-mono text-xs text-gunmetal outline-none",
              minHeightClass
            )}
          />
        ) : (
          <div
            id={id}
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => onChange(e.currentTarget.innerHTML)}
            data-placeholder={placeholder}
            className={cn(
              "prose prose-sm max-w-none p-3.5 text-sm leading-relaxed text-gunmetal outline-none empty:before:text-gunmetal-muted empty:before:content-[attr(data-placeholder)] [&_h3]:font-display [&_h3]:text-lg [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-electric-blue [&_a]:underline",
              minHeightClass
            )}
          />
        )}
      </div>
    </div>
  );
}

function ToolbarButton({
  title,
  onClick,
  children,
}: {
  title: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-gunmetal hover:bg-white cursor-pointer"
    >
      {children}
    </button>
  );
}
