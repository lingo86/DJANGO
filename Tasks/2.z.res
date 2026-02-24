  New files:
  - static_pages/loader.py — Loads all_pages.json at startup, builds PAGES_BY_ID dict and NAV_TREE (handles nodes that
  are both leaves and parents via _url key)
  - static_pages/context_processors.py — Injects nav_tree into every template

  Modified files:
  - static_pages/views.py — explore_view(request, page_path) extracts page_id, validates path, reads HTML fragment,
  renders via base/base.html
  - static_pages/urls.py — explore/<path:page_path>/ route
  - config/settings.py — Added static_pages.context_processors.nav_tree to context processors

  Verified: 32 pages loaded, nav tree builds correctly, manage.py check passes clean.




    ┌───────────────────────────────────────────────────────────────────────┬──────────────────────────────┐
  │                               Task Item                               │            Status            │
  ├───────────────────────────────────────────────────────────────────────┼──────────────────────────────┤
  │ 1. Contents folder + all_pages.json                                   │ Done (already existed)       │
  ├───────────────────────────────────────────────────────────────────────┼──────────────────────────────┤
  │ 2. settings.py — context processor added                              │ Done                         │
  ├───────────────────────────────────────────────────────────────────────┼──────────────────────────────┤
  │ 3. loader.py — PAGES_BY_ID + NAV_TREE                                 │ Done                         │
  ├───────────────────────────────────────────────────────────────────────┼──────────────────────────────┤
  │ 4. context_processors.py — injects nav_tree                           │ Done                         │
  ├───────────────────────────────────────────────────────────────────────┼──────────────────────────────┤
  │ 5. views.py — explore_view with id lookup, path validation, file read │ Done                         │
  ├───────────────────────────────────────────────────────────────────────┼──────────────────────────────┤
  │ 6. urls.py — explore/<path:page_path>/                                │ Done                         │
  ├───────────────────────────────────────────────────────────────────────┼──────────────────────────────┤
  │ 7. base.html — exists (template rendering works)                      │ Exists (empty - content TBD) │
  ├───────────────────────────────────────────────────────────────────────┼──────────────────────────────┤
  │ 8. Static files convention                                            │ Structure in place           │
  └───────────────────────────────────────────────────────────────────────┴──────────────────────────────┘