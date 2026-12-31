---
title: WinSwitch
urlSlug: winswitch
tagline: Windows-style Alt+Tab for macOS
dates: "2026"
context: Personal utility
field: macOS · Swift
summary: I missed Alt+Tab on Windows, so I started a macOS window switcher and handed the prototype to Codex.
order: 1
featured: true
---

With three Finder windows open, I wanted one shortcut to jump straight back to the window I’d just used.

I wrote the first few commits myself, exploring how to list open windows with Core Graphics and the macOS Accessibility APIs. To see how far I could get with Codex, I had it write the rest of the implementation.

The result is a small menu bar utility. Hold **Option** and tap **Tab** to cycle through windows in order of recent use. The list stays put while you cycle. Release Option and the selected window comes forward.
