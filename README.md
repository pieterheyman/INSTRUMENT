# INSTRUMENT — personal information systems

A living design guide for compact iPhone Scriptable widgets, with a Storybook Graph Atlas. The design combines functional modernism and precision electronic instrumentation. All values in this repository are synthetic design fixtures, not personal measurements.

## Run locally

Requires Node.js 22+ and npm.
```sh
npm install
npm run storybook
npm run check
npm run build-storybook
```

## Publish

In GitHub, go to Settings → Pages → Build and deployment → Source → GitHub Actions. The deployment workflow builds Storybook from main and publishes the static output. Run it manually from Actions if enabling Pages after the first commit.

## Source of truth

Notion holds the prose design specification; Storybook is the editable implementation and visual reference. Update the matching G01–G12 IDs, data geometry, and state semantics together. Do not copy private source data, authentication credentials, or personal calendar details into this public repository.

## Version 1.1

- Graph Atlas G01–G12 with controls for component states and relevant synthetic readings.
- Foundations, tokens, reusable geometry primitives, guidelines and data integrity states.
- Fifteen widget patterns across small, medium and large logical families, plus gallery and layout recipes.\n- Five responsive dashboard examples with interactive period/category filters, sortable and searchable tables, progress meters, and data states.\n- Original field-watch dial schematic and deliberately labelled missing-media editorial thumbnails.\n- Production Scriptable scripts and real data integrations remain separate.

The website itself is a static component reference, not an iPhone widget runtime.
