---
title: "MOD-SA: Student Assistant Chatbot"
year: "2026"
order: 5
role: "ผู้จัดการผลิตภัณฑ์และวิศวกรรม AI"
stack: [LangChain, Neo4j, Typhoon OCR 2, Ollama]
tags: [rag, knowledge-graph, chatbot]
summary: "แชตบอตตอบคำถามนักศึกษาเรื่องการรับสมัคร ค่าเล่าเรียน และทุนการศึกษา สร้างบน RAG และ knowledge graph"
---

MOD-SA คือแชตบอตผู้ช่วยสำหรับนักศึกษา มจธ. ตอบคำถามเกี่ยวกับการรับสมัคร ข้อมูลทั่วไป ค่าเล่าเรียน และทุนการศึกษา

## มีอะไรบ้าง

- ระบบ RAG ที่สร้างด้วย LangChain และ Neo4j knowledge graph
- ใช้ Typhoon OCR 2 แปลงเอกสารที่เป็นภาพให้เป็นข้อความก่อนทำ embedding
- รันโมเดลในเครื่องด้วย Ollama
- นำทีมน้อง ๆ 6 คนในบทบาทผู้จัดการผลิตภัณฑ์ และลงมือพัฒนาส่วน data ingestion และ RAG pipeline
