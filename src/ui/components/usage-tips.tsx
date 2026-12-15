export function UsageTips() {
  return (
    <div className="usage-tips">
      <p>
        <strong>View all:</strong> Ensure all the chats are loaded. Expand all
        sections. For example, on ChatGPT, expand <strong>Recents</strong> and{" "}
        <strong>Projects</strong>. On Claude, press <strong>View all</strong>.
        On Gemini, set the filter to <strong>All</strong>.
      </p>
      <p>
        <strong>Keep:</strong> Click the shield on a chat to protect it.
        ChatSweeper will never delete a protected chat. You can still delete a
        chat from the site even if it’s protected on ChatSweeper.
      </p>
      <p>
        <strong>Sweep:</strong> Select chats and press{" "}
        <strong>Delete selected chats</strong>. Deleted chats are gone for good.
        You can see a list of the deleted chat titles and IDs if you click{" "}
        <strong>Show → Deleted</strong>, until you reload the page.
      </p>
      <p>
        <strong>Completion:</strong> Keep the tab open and in front until
        ChatSweeper is done. Bigger cleanups take a while: about 2 to 4 seconds
        per chat.
      </p>
    </div>
  );
}
