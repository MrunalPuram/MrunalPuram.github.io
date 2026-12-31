---
title: Gamma AI
urlSlug: gamma-ai
tagline: Visualizing particle tracks to debug a graph neural network
dates: "2020"
context: UC Berkeley · URAP · Undergraduate Research
field: Graph neural networks
summary: >-
  I worked on Gamma AI in Spring 2020 through UC Berkeley’s Undergraduate Research Apprentice Program (URAP), with Andreas Zoglauer as my faculty mentor.
  I built a visualization tool to see where a graph neural network lost track of particles in simulated gamma-ray telescope data.
order: 12
repo: https://github.com/zoglauer/gamma-ai
screenshots:
  - src: /gamma-ai-2d.webp
    width: 558
    height: 550
    alt: Two long lines meet at a detector hit on the left. Purple marks a connection the model rejected. Orange marks one missing from the candidate graph.
    caption: 2D projection. Each dot marks a detector hit. Arrows show the direction of each connection.
  - src: /gamma-ai-3d.webp
    width: 516
    height: 503
    alt: The same detector hits in three dimensions. The two lines that nearly overlap in the projection lead to points at different depths.
    caption: The same event in 3D. The two long connections are easier to tell apart from this angle.
---

## Where did the track break?

To reconstruct a particle’s path, our software first proposed connections between detector hits. A graph neural network then predicted which of those connections belonged to the track.

I built `GraphVisualizer`, a reusable Python tool that used Matplotlib to compare the network’s predictions with simulated particle interactions in 2D and 3D. I also updated the PyTorch evaluation pipeline to collect predictions across batches using NumPy, making them available for visualization.

The plots distinguish four outcomes. Green marks correctly predicted connections, red marks false positives, and purple marks connections the network missed.

Orange highlights a different problem. These connections were missing from the candidate graph itself, so the network never had a chance to evaluate them. That distinction helped identify whether to investigate the neural network or the algorithm that built its input.
