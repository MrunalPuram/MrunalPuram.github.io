---
title: Data at Your Fingertips
urlSlug: data-at-your-fingertips
tagline: Gesture-controlled 3D data visualization
dates: "2019"
context: Cal Hacks 6.0 · Hackathon
collaborators:
  - name: Steven Lu
    url: https://www.linkedin.com/in/steven-lu-b4456a177
  - name: Aditya Nair
    url: https://www.linkedin.com/in/adityanair99/
  - name: Shreyas Agarwal
    url: https://www.linkedin.com/in/shreyas-agarwal/
field: Interaction design · Data visualization
summary: At Cal Hacks 6.0, we built a prototype for exploring a 3D scatter plot with a Leap Motion controller. We mapped swipes to rotation and circles drawn in the air to zoom.
order: 7
repo: https://github.com/MrunalPuram/calhacks6
devpost: https://devpost.com/software/data-at-your-fingertips
screenshots:
  - src: /calhacks-leap-motion.webp
    width: 1580
    height: 964
    alt: Two tracked hands and forearms drawn as linked joints against a dark 3D grid.
    caption: The Leap Motion visualizer shows how the controller tracked our hands.
  - src: /calhacks-iris-plot.webp
    width: 629
    height: 280
    alt: A tilted 3D scatter plot with three clusters of red, green and blue points.
    caption: Each point represents an iris flower, colored by species.
---

## From hand gestures to camera movements

The tricky part was getting three pieces to talk to each other. Our Leap Motion listener ran in Python 2, the Flask and Dash app ran in Python 3, and Plotly used JavaScript to draw the chart in the browser.

We ran the listener as a separate process. A background thread in the web app read its gesture commands while the dashboard updated the camera. Rotating the view could reveal points hidden behind others from the original angle.
