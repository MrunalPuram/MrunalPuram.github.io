---
title: Stopping Robot
urlSlug: stopping-robot
tagline: Predictive interception with a Baxter robot
dates: "2019"
context: UC Berkeley · EECS 106A · Introduction to Robotics
collaborators:
  - name: Aditya Nair
    url: https://www.linkedin.com/in/adityanair99/
  - name: Steven Lu
    url: https://www.linkedin.com/in/steven-lu-b4456a177
  - name: Aditya Ganapathi
    url: https://www.linkedin.com/in/aditya-ganapathi/
  - name: William Wong
    url: https://www.linkedin.com/in/william~wong/
field: Robotics · Computer vision
summary: Baxter watched a ball with its left wrist camera. Could we get its right arm to lower a cup over the ball as it passed?
order: 4
repo: https://github.com/Stopping-Robot/106a-project
report: https://stopping-robot.github.io/106a-project/
screenshots:
  - src: /baxter-intercept.jpg
    width: 372
    height: 310
    alt: Baxter holds an upside-down green cup above a blue ball approaching on a conveyor.
    caption: The lab demo starts at 0:54, just before Baxter lowers the cup.
    video:
      label: Lab demo
      url: https://stopping-robot.github.io/106a-project/images/demo.mp4#t=54
  - src: /baxter-tracking.jpg
    width: 864
    height: 720
    alt: Overhead camera view of the conveyor with a yellow circle and red dot on the ball.
    caption: In the tracking demo, the red dot follows the center of the ball.
    video:
      label: Tracking demo
      url: https://stopping-robot.github.io/106a-project/images/cv_tracking.mp4
---

## Why we built a conveyor belt

We started by rolling a ping-pong ball across a table. Even a slight tilt sent it off course. The seams on a tennis ball made it veer, and a puck barely slid. Before we could test Baxter’s timing, we needed a way to send the ball down the same path twice.

We built a conveyor with a DC motor and an Arduino speed controller. We kept the speed steady during each run and varied it between runs. The controller never told Baxter how fast the belt was moving. The robot had to work that out by watching the ball.

## From a camera pixel to a point the arm could reach

Baxter’s two arms let us keep the camera still while the cup moved. In the left wrist camera’s feed, we used OpenCV to isolate blue pixels in HSV color space, filter out noise and find the center of the largest remaining region. That’s the red dot in the tracking demo.

The dot gave us a line of sight. How far along that line was the ball? The conveyor gave us a second piece of information. We knew the ball traveled on a flat surface. Using a marker as a reference, we calculated where the camera ray met that plane and used ROS to express the point relative to Baxter’s base. That let the right arm use a measurement from the left camera without a depth sensor.

## Timing the intercept

The slowest step was planning the arm’s motion. If we aimed at the ball’s current position, it would be gone by the time the cup arrived. We took two measurements at least two seconds apart and used the distance and elapsed time to estimate velocity.

Our [interception code](https://github.com/Stopping-Robot/106a-project/blob/48809db35bcf647c9307c49cde5970c69bd883ec/kin/src/scripts/final_code.py#L617-L653) targeted the ball’s predicted position **15 seconds after the first measurement**. MoveIt planned the arm’s path in advance. We scheduled the arm to start moving one second before the predicted intercept.

## How a small error becomes a miss

The lab demo shows the cup coming down over the ball. Repeating that result was harder. Changes in lighting affected which pixels the tracker picked up, and a stationary reference marker could appear to move. Both shifted the positions we used to estimate velocity.

Predicting 15 seconds ahead gave us time to plan, but it also magnified those errors. For example, an error of just 1 millimeter per second in estimated speed would put the cup 1.5 centimeters off target. One improvement we proposed was to pick the closest point the arm could reach in time, shortening the prediction window.
