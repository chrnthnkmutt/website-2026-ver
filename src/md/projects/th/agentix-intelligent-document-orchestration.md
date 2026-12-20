---
title: "AgentiX: Intelligent Document Orchestration"
year: "2026"
order: 6
role: "วิศวกรรม AI · โปรเจกต์จบ"
stack: [Agentic AI, SCB 10X Typhoon, OCR]
tags: [agentic-ai, ocr, security]
summary: "แพลตฟอร์มอนุมัติเอกสารอัตโนมัติที่ใช้ agentic AI pipeline จัดประเภท PDF และสร้างเส้นทางการอนุมัติ"
---

AgentiX คือโปรเจกต์จบของผมที่มหาวิทยาลัย เป็นแพลตฟอร์มอนุมัติเอกสารอัตโนมัติที่สร้างบน agentic AI pipeline

## มีอะไรบ้าง

- ใช้ SCB 10X Typhoon LLM ทำ OCR และวิเคราะห์เนื้อหา เพื่อจัดประเภท PDF ที่นำเข้ามาและสร้างสายการส่งต่อที่ซับซ้อนแบบไดนามิก
- เวิร์กโฟลว์ที่ปลอดภัย มีขั้นตอนให้มนุษย์อนุมัติ (human-in-the-loop)
- ตรรกะ bit-matching เพื่อตรวจสอบลายเซ็นดิจิทัลอย่างเข้มงวด
