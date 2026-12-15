const summaries: [RegExp, string][] = [
  [/^Protection changed/i, "Protection changed. Review."],
  [/^Loading protection/i, "Loading protection."],
  [/^Scan limit reached/i, "Scan limit reached. Load more."],
  [/identifiers could not be read/i, "Chat IDs unavailable."],
  [/^No chats detected/i, "No chats found. Check sidebar."],
  [/^Sidebar hidden/i, "Open sidebar to update list."],
  [/^Closed project folders/i, "Open project folders to list."],
  [/only shows recent chats/i, "Recent only. Open View all."],
  [/^Sidebar closed during deletion/i, "Sidebar closed. Deletion stopped."],
  [/^Sidebar closed;/i, "Open sidebar to delete."],
  [/is protected, so it can't be selected/i, "Unprotect chat to select it."],
  [/is protected.*Deletion stopped/i, "Chat protected. Stopped."],
  [/^Close the open/i, "Close the open popup."],
  [/^Stopped before|^Deletion stopped/i, "Deletion stopped."],
  [/^Cannot locate/i, "Chat not found. Stopped."],
  [/expected control did not appear/i, "Site control missing. Stopped."],
  [/^Could not identify this chat/i, "Chat menu unavailable."],
  [/^Unrecognised confirmation/i, "Confirmation not recognised."],
  [
    /^Could not identify.*Delete confirmation/i,
    "Delete confirmation unavailable.",
  ],
  [/^Theme changed/i, "Theme preference not saved."],
  [/^Theme preference/i, "Theme preference unavailable."],
];

const problem =
  /stopped|failed|unavailable|not found|missing|not recognised|^Close the open/i;

export function isProblemStatus(brief: string) {
  return problem.test(brief);
}

function fits(value: string) {
  return (
    value.split(/\s+/).filter(Boolean).length <= 5 &&
    Array.from(value).length <= 32
  );
}

export function briefStatus(message: string, source: string | null) {
  const text = message.replace(/\s+/g, " ").trim().replace(/…$/, "");
  if (fits(text)) return text;
  const offPage = text.match(/^Deletion is permanent · (\d+) off-page\.$/);
  if (offPage) {
    const summary = `Permanent; ${offPage[1]} off-page.`;
    return fits(summary) ? summary : "Off-page selections. Review.";
  }
  const deletedCount = text.match(/^Deleted (\d+) chats?\./);
  if (deletedCount) return `${deletedCount[1]} deleted. Check Show → Deleted.`;
  return (
    summaries.find(([pattern]) => pattern.test(text))?.[1] ||
    (source === "deletion"
      ? "Deletion failed. Check details."
      : "Action stopped. Check details.")
  );
}
