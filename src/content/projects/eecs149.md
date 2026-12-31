---
title: RomiKart
urlSlug: romikart
tagline: Vision-based navigation and obstacle avoidance
dates: "2020"
context: UC Berkeley · EECS 149 · Embedded Systems
collaborators:
  - name: Steven Lu
    url: https://www.linkedin.com/in/steven-lu-b4456a177
  - name: Mikaela Frichtel
    url: https://www.linkedin.com/in/mikaela-frichtel
field: Robotics · Path planning
summary: A tabletop robot that follows a route you draw and plans detours around obstacles it sees through a webcam.
order: 2
featured: true
repo: https://github.com/RomiKart/149-proj
demo: https://drive.google.com/drive/folders/1pBd_FI8aqOSolbENFl8aYhzs9h8jK_HU
demoLabel: Watch the demos on Google Drive
screenshots:
  - src: /romikart-camera.jpg
    width: 852
    height: 682
    alt: Top-down view of the Romi robot at the lower right of a tabletop with two obstacles outlined in green.
    caption: The camera tracks the robot’s two colored markers and outlines obstacles in green.
  - src: /romikart-grid.jpg
    width: 872
    height: 836
    alt: RomiKart planning grid with two red regions and six blue destinations.
    caption: Red areas include a safety margin around each obstacle. Blue squares mark the destinations.
---

We wanted to give a small wheeled robot a few destinations and let it figure out how to get there. Our entire Fall 2020 semester was remote, so part of the fun was figuring out how to work on one physical robot from three different places.

## From clicks to coordinates

We used OpenCV to turn an angled webcam view into a top-down map. Each click on the grid translated into a physical destination on the table. We added a margin around each obstacle so the robot’s wheels would clear it.

## Fewer instructions for the same path

We used A* to plan detours around obstacles. A path could include a long diagonal of adjacent cells. The robot only needed a target at the end of that stretch, so we removed redundant waypoints before sending the route over Bluetooth Low Energy.

## When the robot outran its updates

At higher speeds, the robot traveled farther between position updates and overshot its targets more often. Sending updates more frequently helped the robot correct its course, but constant Bluetooth writes slowed the rest of the application. We settled on one update every 200 milliseconds and tuned driving and turning speeds separately.
