# MoviePilot-Plugins

The official MoviePilot plugin repository, and the source and index of the
default plugin marketplace:
<https://github.com/jxxghp/MoviePilot-Plugins>

Current development targets MoviePilot V3 (`plugins.v3/` and
`package.v3.json`). The Chinese [README.md](./README.md) is the complete
developer version; this page summarizes what users need to know.

## Interface languages (en-US / vi-VN)

All 61 V3 plugins ship `en-US` and `vi-VN` language resources:

- Marketplace: name, description, and labels in `package.v3.json`
  (the `i18n` field).
- Inside plugins: config forms, detail pages, dashboard, sidebar, command
  menu, notifications, and runtime messages live in each plugin directory's
  `i18n.json`, keyed by the original Chinese text.
- The 11 plugins with their own Vue interface (BrushFlow, CourseOrganizer,
  FullScreenPosterWall, HRBlocker, LunaTVSource, MediaOverviewEnhancer,
  MediaServerNotifyPlus, MusicLibraryManager, SubtitleAssistant,
  TorrentBlacklist, ZSpaceVideo) also translate their in-interface text
  according to the MoviePilot host's current locale.

See [docs/Plugin_I18n.md](./docs/Plugin_I18n.md) for the conventions and
host integration design. Note: reading the marketplace `i18n` field,
backend dynamic-template matching, and translating notifications before
delivery belong to the MoviePilot host repository; until then, unmatched
text falls back to the original Chinese. The 37 V3 plugins that ship a
`README.md` also provide English and Vietnamese versions as
`README.en.md` / `README.vi.md` in the same plugin directory.

## Repository layout

```text
MoviePilot-Plugins/
├── plugins.v3/       # Current V3 plugins; new plugins go here
├── package.v3.json   # V3 marketplace index
├── plugins.v2/       # Historical V2 plugins
├── package.v2.json   # V2 index
├── plugins/          # Older-generation plugins
├── package.json      # Default historical index
├── icons/            # Plugin icons
├── docs/             # Development, migration, FAQ, release docs
└── tests/            # Plugin and CI tests
```
