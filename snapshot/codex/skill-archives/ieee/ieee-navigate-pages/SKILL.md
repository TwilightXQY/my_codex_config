---
name: ieee-navigate-pages
description: Navigates pages, changes sort order, or adjusts results per page on IEEE Xplore search results. Use when the user wants to go to the next page, sort by date or citations, or change results per page.
---

# IEEE Xplore Pagination & Sorting

> **Codex adaptation.** Adapted from `cookjohn/ieee-skills` (MIT). Before browser interaction, load and follow `$browser:control-in-app-browser` when it is available; use its documented navigation and DOM-evaluation calls. Do not inject JavaScript to hide automation. If sign-in, CAPTCHA, or access checks block progress, ask the user to complete them in the selected browser. Never request cookies or bypass access controls.

Navigate between result pages, change sorting, or adjust results per page.

## How pagination works

IEEE Xplore uses URL parameters for pagination:
- `pageNumber` — page number (1-based). Default is 1.
- `rowsPerPage` — results per page. Options: `25`, `50`, `75`, `100`.
- `sortType` — sort order. See table below.

## Sort Options

| Sort value | Description |
|------------|-------------|
| _(omit)_ | Relevance (default) |
| `newest` | Newest first |
| `oldest` | Oldest first |
| `paper-citations` | Most cited by papers |
| `patent-citations` | Most cited by patents |
| `most-popular` | Most popular |
| `pub-title-asc` | Publication title A-Z |
| `pub-title-desc` | Publication title Z-A |

## Steps

### Step 1: Determine current state

Use browser-side DOM evaluation to read the current URL and pagination info:

```javascript
() => {
  const url = new URL(window.location.href);
  const params = Object.fromEntries(url.searchParams);
  const resultCount = document.querySelector('.Dashboard-header span')?.textContent?.trim() || '';
  const activePage = document.querySelector('.pagination-bar button.active, ul.my-3 button.active')?.textContent?.trim() || '';
  return { params, resultCount, activePage, currentUrl: window.location.href };
}
```

### Step 2: Build target URL

Based on the user request, modify the URL parameters:

| User intent | Action |
|-------------|--------|
| "next" / "下一页" | `pageNumber += 1` |
| "prev" / "上一页" | `pageNumber -= 1` (min 1) |
| "page 3" / "第3页" | `pageNumber = 3` |
| "sort by date" / "按日期排序" | add `sortType=newest` |
| "sort by citations" | add `sortType=paper-citations` |
| "sort by relevance" / "按相关性排序" | remove `sortType` |
| "show 100" / "每页100条" | set `rowsPerPage=100`, reset `pageNumber=1` |

### Step 3: Navigate and extract

Use the selected Browser to open the new URL. Do not inject scripts that suppress bot detection.

Then extract results using browser-side DOM evaluation with built-in waiting (same as `ieee-search`). Avoid returning a full page snapshot.

## Notes

- Always preserve existing query parameters (`queryText`, `matchBoolean`, `ranges`, etc.) when modifying pagination/sort.
- When changing `rowsPerPage`, reset `pageNumber` to 1 to avoid out-of-range pages.
- Maximum 2-3 tool calls per operation.
