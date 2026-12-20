# Contributing

Thank you for helping! This project is small and young, so every contribution matters.

## Most wanted

1. **Translation review** – if you are a native speaker of Turkish, Arabic, Italian or Greek, check the texts in `packages/eu-food-allergens/src/allergens.ts` and `additives.ts`. For Italian and Greek, the official language versions of Regulation (EU) No 1169/2011 on EUR-Lex are the reference.
2. **New languages** – add the language to `Lang` in `types.ts`, then add texts everywhere. The tests tell you what is missing.
3. **Corrections** – if anything differs from the legal text, open an issue with a link to the source.

## Development

```bash
npm install
npm test           # library tests
npm run typecheck
npm run dev        # demo menu at http://localhost:5173
npm run build
```

## Pull requests

- One topic per pull request.
- Add or update tests for library changes.
- For data changes, link the legal source in the PR description.
- Keep the library free of runtime dependencies.

## Commit messages

Short and in the imperative, e.g. `Add Polish translations` or `Fix Greek label for lupin`.

By contributing, you agree that your contributions are licensed under the MIT License.
