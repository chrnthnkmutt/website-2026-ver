---
title: "Sustainable Linguistic Computing"
year: "2026"
order: 12
role: "งานวิจัย"
stack: [Python, Ollama, Foundry Local, NVML, Apple Silicon]
tags: [slm, energy, benchmark, research]
summary: "เครื่องมือและผลการทดลองวัดการใช้พลังงานของโมเดลภาษาขนาดเล็ก เทียบตามฮาร์ดแวร์ ภาษา และการตั้งค่า reasoning โดยใช้ภาษาไทยเป็นภาษาทดสอบ"
cover: https://raw.githubusercontent.com/chrnthnkmutt/sustainable_linguistic_computing/main/Gemini_Generated_Image_a3eb54865d3cc41d.jpeg
repo: https://github.com/chrnthnkmutt/sustainable_linguistic_computing
---

โค้ดและผลการทดลองของบทความ *Sustainable Linguistic Computing: An Exploratory Cross-Platform Energy Benchmark of a Small Language Model Using Thai as the Test Language* ที่นำเสนอในงาน eNergetics 2026

รีโพนี้รัน inference benchmark ที่ทำซ้ำได้ และส่งออกผลทุกครั้งเป็น Excel เพื่อเปรียบเทียบโมเดล ฮาร์ดแวร์ ภาษา และการตั้งค่า reasoning บนเกณฑ์เดียวกัน

## วัดอะไรบ้าง

- ระยะเวลา inference, time to first token, จำนวนโทเคนที่สร้าง และ throughput
- การใช้งาน กำลังไฟ และพลังงานของ CPU และ GPU
- พลังงานสุทธิเทียบกับค่า idle baseline
- หน่วยความจำของโพรเซสและ GPU ตำแหน่งที่โมเดลรัน และกิจกรรม reasoning

## ทำงานอย่างไร

- `main.py` เสิร์ฟโมเดลผ่าน Foundry Local SDK ส่วน `main_ollama.py` ใช้ API ของ Ollama ที่เข้ากันได้กับ OpenAI ทั้งแบบ local และ remote
- มอนิเตอร์รองรับ NVIDIA GPU (NVML), Apple Silicon (IOReport ผ่าน zeus-apple-silicon), Linux RAPL และ Windows Energy Meter
- ชุดพรอมต์ภาษาไทยและอังกฤษพร้อมคำตอบอ้างอิง และ benchmark เรื่อง quantisation, reasoning budget, CPU เทียบ GPU และความแม่นยำ

ผลลัพธ์ใช้เปรียบเทียบกัน ไม่ใช่ค่ากำลังไฟสากล
