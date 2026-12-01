---
company: 'Mines Field Session (client: Ricoh USA)'
role: 'Team Lead'
location: 'Boulder, CO'
start: 2025-05-01
end: 2025-06-30
order: 4
tags:
  - 'NVIDIA Cosmos'
  - 'Isaac Sim'
  - 'OpenUSD'
  - 'YOLOv11'
  - 'PyTorch'
  - 'Synthetic Data'
  - 'Industrial Robotics'
---

Five-week summer field session, end-to-end build on a synthetic-data pipeline for industrial robotic arms (CSCI 370 capstone, four-person team). Ricoh's robotics group needed labeled training data at scale for paper-stack detection on a Universal Robots Cobot arm in a print-shop assembly cell, and physical capture wouldn't get there. The work was end-to-end: photorealistic scene simulation, diffusion-based scene generation, and a YOLOv11 detector trained on the synthetic output.

- Led a four-person team that built a synthetic training-data pipeline for Ricoh's robotics R&D division; personally wrote the data ingestion and model inference
- Developed simulations of the print-shop assembly cell for seeding diffusion foundation models
- Showed that Cosmos-Transfer1-7B and Cosmos-Predict1-14B hallucinated too much to turn real video into training data, so we used Cosmos-Transfer only to restyle Isaac Sim renders; handed off to Ricoh
- Administered Google Cloud VMs with NVIDIA H100 GPUs to generate 10,000+ auto-labeled synthetic images
- Special tools: NVIDIA Cosmos, Omniverse Kit, Isaac Sim, OpenUSD, YOLO, PyTorch, OpenCV, Docker, Git
