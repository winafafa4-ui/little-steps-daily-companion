<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

Feature screens use dedicated TanStack route files and existing offline domain logic in `src/lib` to keep navigation shareable and data local.

The Capacitor Android app uses a separate Vite client entry that reuses the route tree and writes to `dist/android`; TanStack Start remains the web deployment because Android needs a local root `index.html`.
