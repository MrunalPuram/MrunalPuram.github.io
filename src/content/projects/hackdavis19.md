---
title: Recipe
urlSlug: recipe
tagline: Grocery receipt scanning and recipe recommendations
dates: "2019"
context: HackDavis · Hackathon
collaborators:
  - name: Christian Reyes
  - name: Owen Bai
  - name: Owen Zhang
field: iOS · Computer vision
summary: As college sophomores, we kept finding groceries in the fridge that had gone bad. At HackDavis, we built an iOS prototype to explore whether a photo of a grocery receipt could help us decide what to cook.
order: 9
repo: https://github.com/fcr3/hackdavis2019
devpost: https://devpost.com/software/thomato
---

## Finding ingredients on a receipt

We used Google ML Kit to read text from receipt photos in our Swift app. The harder part was figuring out which words were groceries. Stores abbreviated product names and mixed them in with prices, quantities and other text.

While we experimented with extracting ingredients, we tested recipe search with a sample list of chicken, onions, garlic and tomatoes. We used Edamam’s Recipe Search API to find dishes and show the ingredients, calories and dietary labels for each one.
