● Commands Executed

  # 1. Install Django in the virtual environment
  .venv/Scripts/python.exe -m pip install django

  # 2. Create Django project named 'config' in current directory
  .venv/Scripts/python.exe -m django startproject config .

  # 3. Create the static_pages app
  .venv/Scripts/python.exe manage.py startapp static_pages

  # 4. Create template and static directory structure
  mkdir -p static_pages/templates/{base,skill-vs-skill,skill-ranks,questionnaires,profiles,industries,cities,seniority,c
  ompanies,courses}
  mkdir -p static_pages/static/common/{css,js,images}

  # 5. Verify everything works
  .venv/Scripts/python.exe manage.py check

  Files Edited

  - config/settings.py — Added 'static_pages' to INSTALLED_APPS
  - config/urls.py — Added include('static_pages.urls') to urlpatterns

  Files Created

  - requirements.txt — Django version constraint (django>=6.0,<7.0)
  - static_pages/urls.py — Empty urlpatterns list for the app

  Files Created:

  - base.html — Main base template with header/footer layout
  - landing.html — Landing page template
  - category.html — Category page template
  - python-vs-java.html — Skill-vs-skill comparison page
  - frontend-frameworks.html — Skill-ranks page
  - reset.css — CSS reset styles
  - base.css — Layout, landing, and category styles
  - header.css — Header styles
  - footer.css — Footer styles
  - tables.css — Shared table styles
  - cards.css — Shared card styles
  - base.js — JS loaded on every page
  - charts.js — Shared chart utilities
  - header.js — Header interaction logic