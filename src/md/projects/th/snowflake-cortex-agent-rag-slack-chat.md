---
title: Snowflake Cortex Agent RAG Slack Chat
year: "2025"
order: 1
role: วิศวกรรม AI
stack: [Snowflake Cortex, Python, Snowpark, Slack Bolt]
tags: [rag, ai-agents, snowflake]
summary: ผู้ช่วย Retrieval-Augmented Generation บน Snowflake Cortex AI ที่ตอบคำถามได้ในแชต Slack
cover: /images/projects/snowflake-cortex.png
repo: https://github.com/chrnthnkmutt/Snowflake_CortexAgentRAG_SlackChat
---

โปรเจกต์นี้พัฒนาระบบ **Retrieval-Augmented Generation (RAG)** อัจฉริยะที่ขับเคลื่อนด้วย Snowflake Cortex AI และเชื่อมต่อกับ Slack เพื่อสนทนาได้โดยตรง ระบบผสานการค้นหาเชิงเวกเตอร์ การส่งต่อคำถามอย่างชาญฉลาด การวิเคราะห์ข้อมูล และการสร้างภาพข้อมูล เพื่อให้ความช่วยเหลือด้วย AI ผ่านหน้าแชตที่ใช้งานง่าย

## มีอะไรบ้าง

- Cortex Agents และ Cortex Search พร้อม `VECTOR_COSINE_SIMILARITY` สำหรับการค้นคืนข้อมูล
- Embedding `voyage-multilingual-2` (1024 มิติ)
- ใช้ Claude 3.5 Sonnet เป็นโมเดลภาษา
- Slack Bolt for Python แบบ Socket Mode พร้อมยืนยันตัวตนกับ Snowflake ด้วย JWT key-pair
- สร้างกราฟอัตโนมัติสำหรับคำถามเชิงวิเคราะห์
