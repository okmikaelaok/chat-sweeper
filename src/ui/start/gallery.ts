export type GalleryImage = {
  file: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
};

export const gallery: GalleryImage[] = [
  {
    file: "full-gemini-chatsweeper.png",
    caption: "Gemini",
    alt: "ChatSweeper beside a Gemini chat, deleting chats with deleted, protected and skipped rows",
    width: 2560,
    height: 1440,
  },
  {
    file: "full-chatgpt-chatsweeper.png",
    caption: "ChatGPT",
    alt: "ChatSweeper beside a ChatGPT chat, deleting chats with the open chat highlighted",
    width: 2560,
    height: 1440,
  },
  {
    file: "full-chatsweeper-deleted-chats.png",
    caption: "Deleted view",
    alt: "ChatSweeper's Deleted view on ChatGPT, listing crossed-out deleted chats and a Clear list button",
    width: 2560,
    height: 1440,
  },
  {
    file: "panel-chatsweeper-chatgpt.png",
    caption: "Open chat",
    alt: "ChatSweeper panel on ChatGPT with selected, protected and the open chat highlighted by its eye button",
    width: 504,
    height: 1320,
  },
  {
    file: "panel-chatsweeper-gemini.png",
    caption: "Gemini panel",
    alt: "ChatSweeper panel on Gemini with selected, protected and the open chat highlighted",
    width: 504,
    height: 1320,
  },
  {
    file: "settings.png",
    caption: "Settings",
    alt: "ChatSweeper Settings with Confirm before deleting, Open panel on load and Chats per page",
    width: 504,
    height: 1320,
  },
  {
    file: "confirm-del.png",
    caption: "Confirm delete",
    alt: "ChatSweeper asking to confirm before deleting 12 chats on Gemini",
    width: 504,
    height: 1320,
  },
  {
    file: "search-chatgpt.png",
    caption: "Search",
    alt: "Searching chat titles for sun in ChatSweeper on ChatGPT",
    width: 504,
    height: 1320,
  },
  {
    file: "search-gemini.png",
    caption: "Search on Gemini",
    alt: "Searching chat titles for why in ChatSweeper on Gemini",
    width: 504,
    height: 1320,
  },
  {
    file: "show-selected.png",
    caption: "Show selected",
    alt: "ChatSweeper Show dropdown filtering to selected chats",
    width: 504,
    height: 1320,
  },
  {
    file: "show-protected.png",
    caption: "Show protected",
    alt: "ChatSweeper Show dropdown filtering to protected chats",
    width: 504,
    height: 1320,
  },
  {
    file: "show-unprotected.png",
    caption: "Show unprotected",
    alt: "ChatSweeper Show dropdown filtering to unprotected chats on Gemini",
    width: 504,
    height: 1320,
  },
  {
    file: "sortby.png",
    caption: "Sort by",
    alt: "ChatSweeper Sort by dropdown with discovery order and title A–Z and Z–A",
    width: 504,
    height: 1320,
  },
];
