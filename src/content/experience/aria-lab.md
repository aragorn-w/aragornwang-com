---
company: 'ARIA Lab @ Mines'
role: 'Undergraduate Deep Learning Researcher'
location: 'Golden, CO'
start: 2024-10-01
end: present
order: 3
tags:
  - 'Computer Vision'
  - 'Robotics'
  - 'Localization'
  - 'Visual Odometry'
  - 'Semantic Segmentation'
---

Ongoing undergraduate research with the Autonomy, Robotics, & Intelligent Algorithms Lab at Mines, advised by Prof. Kaveh Fathian. A paper in preparation localizes a ground vehicle over a 400 km² search area by matching what its stereo camera sees against automatically segmented aerial maps.

- Researching global localization of ground vehicles that reads only stereo images, calibration, and timestamps while running (no GPS, no IMU): matching road shape, walls, and tree trunks against layers segmented automatically from 20 cm aerial orthophotos places the vehicle on the map with no starting position
- Built a brute-force stereo-only baseline that localizes all 7 development routes with no wrong commits, and wrong-map controls with 0 false commits in 21 runs
- Presented an earlier, monocular version of the work at the Spring 2026 Undergraduate Research Symposium: 1st Place Oral Presentation, selected from 26 teams. I later withdrew its results after finding that my code cropped the aerial map at the vehicle's true position, and rebuilt the system from scratch
