from django.contrib.auth import logout
from django.http import Http404, HttpResponseServerError
from django.shortcuts import redirect, render
from django.utils.safestring import mark_safe

from .loader import PAGES_BY_ID, CONTENTS_DIR


def explore_view(request, page_path):
    page_id = page_path.rstrip('/').rsplit('/', 1)[-1]

    page = PAGES_BY_ID.get(page_id)
    if not page:
        raise Http404

    if request.path.rstrip('/') != page['url'].rstrip('/'):
        raise Http404

    file_path = CONTENTS_DIR / page['file']
    try:
        body = file_path.read_text(encoding='utf-8')
    except FileNotFoundError:
        return HttpResponseServerError(f"Page file missing: {page['file']}")

    label_parts = [s.strip() for s in page['label'].split('/')]

    return render(request, 'base/base.html', {
        'body': mark_safe(body),
        'page_title': page['title'],
        'page_label': page['label'],
        'page_label_parts': label_parts,
        'current_url': request.path,
    })


def custom_logout(request):
    referer = request.META.get('HTTP_REFERER', '/')
    logout(request)
    return redirect(referer)
