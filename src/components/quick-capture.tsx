"use client";

import { useState } from "react";
import { isTask } from "@/lib/types";
import { useTranslations } from "next-intl";
import { pastedBookmarkUrl, urlSaveAs } from "@/domains/bookmarks/bookmarks";
import { previewCapture, useDayline } from "@/components/app-provider";

export function QuickCapture({
  autoFocus = false,
  showHint = true,
}: {
  autoFocus?: boolean;
  showHint?: boolean;
}) {
  const t = useTranslations("app.capture");
  const bookmarks = useTranslations("app.bookmarks");
  const { capture, now, saveBookmark, newNote, doc } = useDayline();
  const [text, setText] = useState("");
  const [saveAs, setSaveAs] = useState<"bookmark" | "task" | "note" | null>(null);
  const [folderId, setFolderId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [attachWork, setAttachWork] = useState(false);
  const preview = previewCapture(text, now);
  const linkChoices = urlSaveAs(text);
  const running = doc.items.filter(isTask).find((item) => item.status === "running") ?? null;

  function addPlain() {
    if (!text.trim() || linkChoices) return;
    capture(text);
    setText("");
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    if (linkChoices && !saveAs) return;
    if (linkChoices && saveAs === "bookmark") {
      saveBookmark(
        { title: title || pastedBookmarkUrl(text) || text, url: text, folderId },
        attachWork && running ? { kind: "task", id: running.id } : null,
      );
    } else if (linkChoices && saveAs === "note") {
      newNote(title || text, text);
    } else if (linkChoices && saveAs === "task") {
      capture(title || text);
    } else if (!linkChoices) {
      capture(text);
    }
    setText("");
    setSaveAs(null);
    setTitle("");
    setAttachWork(false);
  }

  return (
    <form data-readme="today-capture" onSubmit={submit} className="space-y-2">
      <label className="sr-only" htmlFor="quick-capture">
        {t("placeholder")}
      </label>
      <div className="capture-well flex items-center gap-2 p-2 ring-1 ring-line/80 focus-within:ring-now/70">
        <input
          id="quick-capture"
          autoFocus={autoFocus}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setSaveAs(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              if (linkChoices) return;
              addPlain();
            }
          }}
          placeholder={t("placeholder")}
          className="min-h-11 w-full bg-transparent px-3 text-base outline-none"
        />
        {text.trim() && !linkChoices ? (
          <button type="submit" className="type-button shrink-0 rounded-full bg-now px-4 py-2 text-paper">
            {t("confirm")}
          </button>
        ) : null}
      </div>
      {linkChoices ? (
        <div className="space-y-2 ps-1">
          <p className="type-caption">{bookmarks("saveAs")}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="min-h-11 rounded-full px-4 ring-1 ring-line" onClick={() => setSaveAs("bookmark")}>
              {bookmarks("asBookmark")}
            </button>
            <button type="button" className="min-h-11 rounded-full px-4 ring-1 ring-line" onClick={() => setSaveAs("task")}>
              {bookmarks("asTask")}
            </button>
            <button type="button" className="min-h-11 rounded-full px-4 ring-1 ring-line" onClick={() => setSaveAs("note")}>
              {bookmarks("asNote")}
            </button>
          </div>
          {saveAs === "bookmark" ? (
            <div className="space-y-2">
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder={bookmarks("name")}
                className="min-h-11 w-full rounded-full px-4 ring-1 ring-line"
              />
              <select
                value={folderId ?? ""}
                onChange={(event) => setFolderId(event.target.value || null)}
                className="min-h-11 w-full rounded-full px-4 ring-1 ring-line"
              >
                <option value="">{bookmarks("unsorted")}</option>
                {doc.bookmarkFolders.map((folder) => (
                  <option key={folder.id} value={folder.id}>
                    {folder.name}
                  </option>
                ))}
              </select>
              {running ? (
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={attachWork}
                    onChange={(event) => setAttachWork(event.target.checked)}
                  />
                  {bookmarks("attach")}
                </label>
              ) : null}
              <button type="submit" className="type-button min-h-11 rounded-full bg-now px-4 text-paper">
                {bookmarks("save")}
              </button>
            </div>
          ) : null}
          {saveAs === "task" || saveAs === "note" ? (
            <button type="submit" className="type-button min-h-11 rounded-full bg-now px-4 text-paper">
              {bookmarks("save")}
            </button>
          ) : null}
        </div>
      ) : preview?.uncertainTime ? (
        <p className="px-1 type-caption">{t("uncertainTime")}</p>
      ) : showHint ? (
        <p className="px-1 type-caption">{t("hint")}</p>
      ) : null}
    </form>
  );
}
