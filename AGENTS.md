# Project rules

- The three views are one page (`src/routes/index.tsx`) switched by the `view` search param, because they share one live simulation state held there.
- Crash thresholds and the SOS packet format live in `src/lib/rescue.ts` with tests in `src/test/rescue.test.ts`; components never rebuild them inline, so every view shows the same packet.
- Languages, regions and translated alert wording live in `src/lib/languages.ts`, and spoken-phrase matching in `src/lib/voice.ts` (tests in `src/test/languages.test.ts`); views read them from there so the phone, responder and dispatch agree.
- The microphone listener (`src/hooks/use-voice-listener.ts`) runs in `src/routes/index.tsx`, not in a view, so voice cancel keeps working while another tab is open.

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
