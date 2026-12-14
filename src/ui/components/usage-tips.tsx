export function UsageTips() {
  return (
    <div className="usage-tips">
      <p>
        <strong>View:</strong> Open the site’s sidebar and expand all sections
        with chats. For example, on ChatGPT, expand <strong>Recents</strong> and{" "}
        <strong>Projects</strong>. ChatSweeper can only load and list chats that
        are shown in the sidebar. Use <strong>Load more chats</strong> for older
        ones.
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
