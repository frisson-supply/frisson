# Code standards

Biome handles formatting, linting and import order. Run `pnpm format` to fix,
`pnpm lint` to check. The pre-commit hook runs Biome on staged files.

## Naming

- Files and folders: kebab-case (enforced by Biome).
- CSS class names: kebab-case. Not enforced by any tool, so check it yourself.
  Read them in TSX with bracket access: `styles['nav-link']`.

## CSS

- CSS Modules, one `*.module.css` next to its component.
- Wrap rules in the right cascade layer from `src/styles/globals.css`
  (`global`, `pages`, `components`, ...).
- Use native CSS nesting whenever possible: states (`&:hover`), pseudo-elements
  (`&::before`), children and media queries go inside their selector.
  Exceptions:
    - A media query shared by many selectors stays one top-level block, with
      the selectors nested inside it, so the breakpoint lives in one place.
    - Don't nest under a selector list that contains pseudo-elements (e.g.
      `*::before`): `&` can't represent them, so those rules silently drop.
- Use design tokens (`var(--space-md)`, `var(--color-bright)`) over raw values.

## Imports

- `src/components` and `src/config` must not import from `src/app` (enforced by
  Biome for `@/app` imports; relative paths aren't caught).

## Commits

Conventional commits, types limited to `fix`, `feat`, `chore`, `docs`, `style`,
`revert` (enforced by commitlint).
