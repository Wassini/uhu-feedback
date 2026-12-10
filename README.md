# uhu.dk feedback

Bug reports and change requests for the apps and games on [uhu.dk](https://uhu.dk).

**[Report a bug](https://github.com/Wassini/uhu-feedback/issues/new?template=bug.yml)** · **[Suggest a change](https://github.com/Wassini/uhu-feedback/issues/new?template=change.yml)** · [See what others have written](https://github.com/Wassini/uhu-feedback/issues)

The easiest way in is from uhu.dk itself: the link at the bottom of the front page, or in a game's share card (the
share button in its top bar). It opens the form with the game already filled in. "App or game" is a text field, not
a list, because GitHub fills in only text fields from a link; on GitHub itself, write the game's name there.

Please write in English, one problem or idea per issue, and leave out personal details: everything here is public.
You need a (free) GitHub account to write.

## Labels

- `bug`: something doesn't work as it should. Put on by the Bug report form.
- `change request`: an idea for something new or different. Put on by the Change request form.
- `app: <folder>`: which app or game, named after its folder on uhu.dk (`app: racer` is Turbo Garage at
  uhu.dk/racer/; `app: site` is the front page and the overviews). Put on by a workflow
  (`.github/workflows/label-app.yml`) from the form's "App or game", and moved if the issue is edited. It reads the
  folder in brackets ("Turbo Garage (racer)", as uhu.dk fills it in), or the name or folder written by hand
  (`scripts/find-app.cjs`). An answer it doesn't know gets no label; put it on by hand.

## A new app on uhu.dk

Add a line to [`apps.json`](apps.json), with its folder on uhu.dk (`id`) and its English name (`name`), where it
belongs in the list. When that is pushed to `main`, a workflow (`.github/workflows/sync.yml`) writes the names into
the "App or game" description of both forms and makes its `app: ...` label. Nothing else needs changing. (`node scripts/sync.mjs` does the forms by
hand; `--check` only checks them.)

An app that is taken away can stay in `apps.json` while it has open issues; its label is never deleted.
