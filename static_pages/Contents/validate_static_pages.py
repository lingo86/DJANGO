"""
validate_pages.py
-----------------
Validates the pages.json file used by the INGRID static site generator.

What it does:
    Reads the pages JSON file and runs a series of checks on every node,
    then prints a summary of all errors found and overall stats.

What it validates:
    1. Unique IDs         - No two nodes share the same "id" value.
    2. Required fields    - Every node has: id, title, name, label, url, nav, file.
    3. Field relationships:
        a. "name" appears somewhere in "title"
        b. "name" appears somewhere in "label"
        c. "name" is the last element of the "nav" list
        d. "file" can be correctly derived from "url" using the rule:
              - replace /explore with all_static_pages
              - strip trailing slash
              - append .html to the last path segment
    4. File existence     - The path specified in "file" actually exists on disk.

Stats reported:
    - Total nodes
    - Nodes that passed all checks
    - Nodes with at least one error
    - Count of each type of error
"""

import json
import os

INPUT_FILE = "all_pages.json"  # change to your actual filename


def url_to_file(url):
    """Derive the expected file path from a url."""
    url = url.rstrip("/")
    url = url.replace("/explore", "all_static_pages", 1)
    return url + ".html"


def validate(data):
    errors = []         # list of (id_or_index, error_message)
    seen_ids = {}       # id -> first index seen

    required_fields = ["id", "title", "name", "label", "url", "nav", "file"]

    error_counts = {
        "duplicate_id": 0,
        "missing_field": 0,
        "name_not_in_title": 0,
        "name_not_in_label": 0,
        "name_not_last_in_nav": 0,
        "file_mismatch": 0,
        "file_not_found": 0,
    }

    for i, node in enumerate(data):
        node_id = node.get("id", f"[index {i}]")

        # 1. Check for duplicate IDs
        if "id" in node:
            if node["id"] in seen_ids:
                errors.append((node_id, f"Duplicate ID — also seen at index {seen_ids[node['id']]}"))
                error_counts["duplicate_id"] += 1
            else:
                seen_ids[node["id"]] = i

        # 2. Check all required fields exist
        for field in required_fields:
            if field not in node:
                errors.append((node_id, f"Missing field: '{field}'"))
                error_counts["missing_field"] += 1

        # Skip relationship checks if core fields are missing
        missing = [f for f in required_fields if f not in node]
        if missing:
            continue

        name  = node["name"]
        title = node["title"]
        label = node["label"]
        nav   = node["nav"]
        url   = node["url"]
        file  = node["file"]

        # 3a. name in title
        if name not in title:
            errors.append((node_id, f"'name' ({name!r}) not found in 'title'"))
            error_counts["name_not_in_title"] += 1

        # 3b. name in label
        if name not in label:
            errors.append((node_id, f"'name' ({name!r}) not found in 'label'"))
            error_counts["name_not_in_label"] += 1

        # 3c. name is last element of nav
        if not nav or nav[-1] != name:
            last_nav = nav[-1] if nav else "empty list"
            errors.append((node_id, f"'name' ({name!r}) is not the last element of 'nav' (got {last_nav!r})"))
            #errors.append((node_id, f"'name' ({name!r}) is not the last element of 'nav' (got {nav[-1]!r if nav else 'empty list'})"))
            error_counts["name_not_last_in_nav"] += 1

        # 3d. file matches derived path from url
        expected_file = url_to_file(url)
        if file != expected_file:
            errors.append((node_id, f"'file' mismatch — expected {expected_file!r}, got {file!r}"))
            error_counts["file_mismatch"] += 1

        # 4. File actually exists on disk
        if not os.path.isfile(file):
            errors.append((node_id, f"File does not exist on disk: {file!r}"))
            error_counts["file_not_found"] += 1

    return errors, error_counts


def main():
    with open(INPUT_FILE, "r") as f:
        data = json.load(f)

    total = len(data)
    errors, error_counts = validate(data)

    # --- Print errors ---
    if errors:
        print(f"\n{'='*60}")
        print(f"  VALIDATION ERRORS ({len(errors)} total)")
        print(f"{'='*60}")
        for node_id, message in errors:
            print(f"  [{node_id}]  {message}")
    else:
        print("\n  All nodes passed validation!")

    # --- Print stats ---
    nodes_with_errors = len(set(node_id for node_id, _ in errors))
    nodes_clean = total - nodes_with_errors

    print(f"\n{'='*60}")
    print(f"  STATS")
    print(f"{'='*60}")
    print(f"  Total nodes          : {total}")
    print(f"  Passed all checks    : {nodes_clean}")
    print(f"  Nodes with errors    : {nodes_with_errors}")
    print(f"\n  Error breakdown:")
    for error_type, count in error_counts.items():
        if count > 0:
            print(f"    {error_type:<25}: {count}")
    print(f"{'='*60}\n")


if __name__ == "__main__":
    main()