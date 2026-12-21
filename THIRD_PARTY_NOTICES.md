# ChatSweeper — third-party notices

Copyright © 2026 Mikaela Marie Punzalan (okmikaelaok). ChatSweeper's original code is licensed under **GPL-3.0-only**; see [LICENSE](LICENSE). Third-party materials retain their own notices and licenses.

| Material | Attribution | License |
| --- | --- | --- |
| [shadcn/ui](https://github.com/shadcn-ui/ui) Button, Card and Input source | Copyright (c) 2023 shadcn | MIT — [full text](licenses/shadcn-ui-MIT.txt) |
| [Lucide](https://lucide.dev) interface icons | Lucide contributors; derived Feather artwork where noted upstream | ISC and upstream notices — [full text](licenses/lucide-ISC.txt) |
| React, Tailwind CSS, class-variance-authority, clsx, tailwind-merge and esbuild | Respective authors/contributors | MIT — [bundled dependency notices](licenses/dependencies.txt) |
| resvg-js and platform SVG rasterisation tooling (build only) | Yisibl and resvg contributors | See [dependency notices](licenses/dependencies.txt) and the pinned package's license |
| Storybook, Vite and the Tailwind CSS Vite plugin (development only; not included in the extension) | Respective authors/contributors | MIT — [dependency notices](licenses/dependencies.txt) |

shadcn/ui components are retained as editable TypeScript source in `src/ui/components/ui/`. The panel and the welcome page are rendered in the browser by React, bundled into the extension with Tailwind CSS compiled locally. The extension does not download remote scripts, icons, fonts or styles. React, Lucide SVGs and the generated CSS are included in the extension bundle.

ChatGPT, Claude, Gemini, Google Chrome, Microsoft Edge and other product names belong to their respective owners. ChatSweeper is an independent project, not affiliated with or endorsed by OpenAI, Anthropic, Google or Microsoft.
