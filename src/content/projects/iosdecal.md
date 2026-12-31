---
title: Check-Mate
urlSlug: check-mate
tagline: Itemized bill splitting for iOS
dates: "2018"
context: UC Berkeley · iOS Development DeCal
collaborators:
  - name: Ethan Shang
    url: https://www.linkedin.com/in/ethanjshang
  - name: Amy Hung
    url: https://www.linkedin.com/in/amyhung99/
  - name: Paxtan Laker
    url: https://www.linkedin.com/in/lakerpax/
field: Product engineering · iOS
summary: For our final project in UC Berkeley’s introductory iOS development course, we built Check-Mate, an app that lets people split a receipt item by item.
order: 6
demo: https://www.youtube.com/watch?v=oJVTyibOoyw
demoLabel: Watch the original demo on YouTube
screenshots:
  - src: /check-mate-item.webp
    width: 828
    height: 1792
    alt: The New Item screen with fields for the item name and cost.
    caption: Add an item
  - src: /check-mate-split.webp
    width: 828
    height: 1792
    alt: A sample bill with two people, two checked items and a $23.50 share for the selected person.
    caption: Split items
  - src: /check-mate-summary.webp
    width: 828
    height: 1792
    alt: A separate test receipt showing two individual balances, a bill total and buttons for email and messaging.
    caption: See totals
---

We built the app with Swift and UIKit in Fall 2018 and received the course’s **Most Innovative Design Award**.

## Who shared what?

We turned a single receipt into a checklist for each person. Tap a name, check off the items they shared, then switch to the next person.

Check-Mate recalculates everyone’s balance as you go. If two people split a $12 bag of coffee, they owe $6 each. Check it off for a third person and all three shares update to $4.

When everyone’s done, Check-Mate shows the breakdown and fills in a group text or email with the receipt name and each person’s total. The person who paid can review it before sending.
