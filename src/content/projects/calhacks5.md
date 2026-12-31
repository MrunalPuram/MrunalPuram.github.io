---
title: Driver Assist
urlSlug: driver-assist
tagline: Driving feedback from connected vehicle data
dates: "2018"
context: Cal Hacks 5.0 · Hackathon
collaborators:
  - name: Aditya Nair
    url: https://www.linkedin.com/in/adityanair99/
  - name: Steven Lu
    url: https://www.linkedin.com/in/steven-lu-b4456a177
field: iOS · Connected vehicles
summary: At Cal Hacks 5.0, we connected an iPhone app to Ford’s SYNC 3 emulator using SmartDeviceLink. Drivers could check the vehicle’s condition and review their driving after a simulated trip.
order: 8
repo: https://github.com/MrunalPuram/calhacks-DriverAssist-app
screenshots:
  - src: /driver-assist-status.webp
    width: 2500
    height: 1348
    alt: The iPhone Vehicle Status screen beside the emulator controls and the Ford SYNC 3 dashboard. Both the app and emulator show 40% fuel.
    caption: The iPhone app mirrors the emulator’s fuel level and tire status for each wheel.
  - src: /driver-assist-feedback.webp
    width: 2500
    height: 1352
    alt: The Driver Feedback screen shows four abrupt speed changes and a red safety index beside the driving simulator and SYNC 3 display.
    caption: The feedback screen shows four flagged events during a simulated trip. The 604 km/h peak is a test value.
---

## From vehicle readings to a trip summary

We extended SmartDeviceLink’s Swift example app with two views. Vehicle Status showed fuel level, tire status, engine oil life and the odometer reading. We also added a low-fuel alert.

Driver Feedback compared consecutive speed readings to flag sudden increases or drops. We experimented with a color-coded “Safety Index” that combined the number of flagged events, the peak speed and the number of readings above a preset limit.
