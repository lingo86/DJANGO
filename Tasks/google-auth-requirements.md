# Google Authentication - Feature Requirements for ASTRID

> Ported from SIGRID_DJANGO's existing implementation. Adapted for ASTRID (Django 6.0, `config` settings module, `static_pages` app).
>
> **ASTRID replaces SIGRID entirely.** Reuse the same Google OAuth credentials (Client ID & Secret) from the existing Google Cloud Console project. No new GCP project needed.

---

## Overview

Add Google OAuth sign-in as the sole authentication method. No password-based login. Users sign in with their Google account; new accounts are auto-created on first sign-in.

---

## Dependencies

Add to `requirements.txt`:
```
django-allauth>=65.13.0
```

_(django-allauth bundles the needed OAuth/Google libraries)_

---

## Settings Changes (`config/settings.py`)

### INSTALLED_APPS — add:
```python
'django.contrib.sites',                          # required by allauth
'allauth',
'allauth.account',
'allauth.socialaccount',
'allauth.socialaccount.providers.google',
```
**Note:** The custom app (`static_pages`) must appear **before** `allauth` so its templates take priority.

### MIDDLEWARE — add:
```python
'allauth.account.middleware.AccountMiddleware',   # after AuthenticationMiddleware
```

### New settings to add:
```python
SITE_ID = 1

AUTHENTICATION_BACKENDS = [
    'django.contrib.auth.backends.ModelBackend',
    'allauth.account.auth_backends.AuthenticationBackend',
]

# Allauth account config
ACCOUNT_AUTHENTICATION_METHOD = 'email'
ACCOUNT_EMAIL_REQUIRED = True
ACCOUNT_USERNAME_REQUIRED = False
ACCOUNT_USER_MODEL_USERNAME_FIELD = None
ACCOUNT_EMAIL_VERIFICATION = 'none'

# Social account config
SOCIALACCOUNT_AUTO_SIGNUP = True
SOCIALACCOUNT_LOGIN_ON_GET = True
SOCIALACCOUNT_EMAIL_AUTHENTICATION = True
SOCIALACCOUNT_EMAIL_AUTHENTICATION_AUTO_CONNECT = True
SOCIALACCOUNT_ADAPTER = 'static_pages.adapters.UniqueSocialAccountAdapter'

SOCIALACCOUNT_PROVIDERS = {
    'google': {
        'SCOPE': ['profile', 'email'],
        'AUTH_PARAMS': {'access_type': 'online'},
    }
}

# Redirects
LOGIN_REDIRECT_URL = '/'
LOGOUT_REDIRECT_URL = '/'
ACCOUNT_LOGOUT_REDIRECT_URL = '/'
ACCOUNT_LOGOUT_ON_GET = True
```

---

## URL Configuration (`config/urls.py`)

Add these patterns:
```python
path('accounts/logout/', custom_logout_view, name='account_logout'),  # before allauth
path('accounts/', include('allauth.urls')),
```

The custom logout override must come **before** `include('allauth.urls')` so it takes precedence.

---

## Custom Social Account Adapter

Create `static_pages/adapters.py`:

```python
from allauth.socialaccount.adapter import DefaultSocialAccountAdapter

class UniqueSocialAccountAdapter(DefaultSocialAccountAdapter):
    def populate_user(self, request, sociallogin, data):
        user = super().populate_user(request, sociallogin, data)
        email = data.get('email', '')
        if email:
            user.username = email
        return user
```

**Purpose:** Sets `username = email` to guarantee uniqueness since username field is effectively unused but still exists on the default User model.

---

## Custom Logout View

Add to views (in `static_pages/views.py` or a dedicated auth views file):

```python
from django.contrib.auth import logout
from django.shortcuts import redirect

def custom_logout(request):
    referrer = request.META.get('HTTP_REFERER', '/')
    logout(request)
    return redirect(referrer)
```

**Purpose:** Redirects user back to the page they were on instead of a generic page.

---

## UI Behavior

**There are no dedicated login, signup, or logout pages.** The entire auth UI is a single button in the `base.html` header that toggles between two states:

### Logged-out state:
- Button shows **"Login with Google"**
- Clicking it redirects directly to Google OAuth (no intermediate page)
- `SOCIALACCOUNT_LOGIN_ON_GET = True` ensures no allauth confirmation page is shown
- After Google auth completes, user is redirected back to the page they were on (`?next={{ request.path }}`)

### Logged-in state:
- Button area shows the **user's name** (first name, or email as fallback)
- A dropdown/hover reveals a **"Logout"** option
- Clicking logout **keeps you on the same page** — no redirect to a logout confirmation or landing page
- This is achieved by the custom logout view reading `HTTP_REFERER` and redirecting back

### Template change — update `base.html` header:
```html
{% load socialaccount %}
{% if user.is_authenticated %}
    <span>{{ user.first_name|default:user.email }}</span>
    <a href="{% url 'account_logout' %}">Logout</a>
{% else %}
    <a href="{% provider_login_url 'google' %}?next={{ request.path }}">
        Login with Google
    </a>
{% endif %}
```

### Allauth template overrides (safety stubs):
Even though users never navigate to these pages, override them to redirect to home in case someone hits the URL directly:
- `account/login.html` — redirect to home (or show the Google button)
- `account/signup.html` — redirect to home
- `account/password/*.html` — redirect to home
- `account/email.html` — redirect to home

---

## API Authentication Decorator (if needed)

For any future API endpoints that require auth:

```python
from functools import wraps
from django.http import JsonResponse

def api_login_required(view_func):
    @wraps(view_func)
    def wrapper(request, *args, **kwargs):
        if not request.user.is_authenticated:
            return JsonResponse(
                {'error': 'Authentication required', 'authenticated': False},
                status=401
            )
        return view_func(request, *args, **kwargs)
    return wrapper
```

**Purpose:** Returns JSON 401 instead of redirecting to login page, suitable for AJAX/fetch calls.

---

## Database Migrations

Run after configuration:
```bash
python manage.py migrate
```

This creates the allauth tables (`socialaccount_socialapp`, `socialaccount_socialaccount`, `socialaccount_socialtoken`, `account_emailaddress`, etc.) in the existing SQLite database.

---

## Google Cloud Console Setup (reuse SIGRID credentials)

Since ASTRID replaces SIGRID, use the **same OAuth 2.0 Client ID & Secret** from the existing Google Cloud Console project. The only change needed:

1. Go to [Google Cloud Console](https://console.cloud.google.com/) > APIs & Services > Credentials
2. Edit the existing OAuth 2.0 Client (the one used by SIGRID/Ingrid)
3. **Update authorized redirect URIs** — add ASTRID's callback:
   - `http://localhost:8000/accounts/google/login/callback/` (local dev)
   - `https://<astrid-production-domain>/accounts/google/login/callback/` (production, when ready)
4. Optionally remove SIGRID's old URIs once SIGRID is fully decommissioned:
   - `http://localhost:8080/accounts/google/login/callback/`
   - `https://ingrid.fyi/accounts/google/login/callback/`
   - `https://www.ingrid.fyi/accounts/google/login/callback/`

**No new credentials or GCP project needed.**

---

## Django Admin Setup

After migrations:

1. Create superuser: `python manage.py createsuperuser`
2. Start server, go to `/admin/`
3. **Sites** > Edit the default site (id=1): set domain to `localhost:8000` (or production domain)
4. **Social Applications** > Add:
   - Provider: Google
   - Name: Google
   - Client ID: _(same Client ID from SIGRID's Google Cloud Console credentials)_
   - Secret Key: _(same Secret from SIGRID's Google Cloud Console credentials)_
   - Sites: select the site from step 3

---

## Authentication Flow

```
LOGIN:
  User is on any page → clicks "Login with Google" in header
    → GET /accounts/google/login/?next=/current-page/
    → Redirect straight to Google OAuth (no intermediate page)
    → User authorizes on Google
    → Google redirects to /accounts/google/login/callback/
    → allauth verifies token, creates/finds user, creates session
    → Redirect back to /current-page/ (via ?next param)
    → Header now shows user name + logout dropdown

LOGOUT:
  User is on any page → clicks "Logout" in header dropdown
    → GET /accounts/logout/
    → Custom view reads HTTP_REFERER, destroys session
    → Redirect back to the same page
    → Header now shows "Login with Google" button
```

---

## Scope Summary

| Item | Action |
|------|--------|
| `requirements.txt` | Add `django-allauth` |
| `config/settings.py` | Add apps, middleware, auth backends, allauth settings |
| `config/urls.py` | Add allauth URLs + custom logout route |
| `static_pages/adapters.py` | Create — custom adapter (username=email) |
| `static_pages/views.py` | Add custom logout view |
| `static_pages/templates/account/` | Safety stub templates (redirect to home) |
| `static_pages/templates/base/base.html` | Add login/logout toggle button to header |
| Django Admin | Configure Site + Social Application with Google credentials |
| Google Cloud Console | Update redirect URIs on existing SIGRID credentials |
