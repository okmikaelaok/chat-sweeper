export function UsageTips() {
  return (
    <div className="usage-tips">
      <p>
        <strong>View all:</strong> Load every chat first. On ChatGPT, expand{" "}
        <strong>Recents</strong> and <strong>Projects</strong>. On Claude, press{" "}
        <strong>View all</strong>. On Gemini, set the filter to{" "}
        <strong>All</strong>.
      </p>
      <p>
        <strong>Keep:</strong> Click a chat’s shield to protect it. ChatSweeper
        never deletes protected chats, but the site’s own Delete still can.
      </p>
      <p>
        <strong>Sweep:</strong> Select chats and press{" "}
        <strong>Delete selected chats</strong>. They’re gone for good.{" "}
        <strong>Show → Deleted</strong> lists them until you reload.
      </p>
      <p>
        <strong>Completion:</strong> Keep the tab open and in front until it’s
        done, about 2 to 4 seconds per chat.
      </p>
    </div>
  );
}
