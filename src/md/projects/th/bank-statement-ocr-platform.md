---
title: "Bank Statement OCR Platform"
year: "2026"
order: 7
role: "วิศวกรวิจัย · KBTG"
stack: [Python, Gemini API, OCR, Google Cloud Vision]
tags: [ocr, information-extraction, document-ai]
summary: "ไปป์ไลน์ document intelligence ที่แปลงภาพ statement ธนาคารเป็นตารางข้อมูล ลดการคีย์ข้อมูลของพนักงานธนาคาร"
---

โปรเจกต์ document intelligence ที่ KBTG ช่วยให้พนักงานธนาคารนำเข้าข้อมูล statement ของอีกธนาคารสำหรับการเปิดบัญชีหรือสมัครบัตรเครดิต โดยไม่ต้องคีย์เอง

## มีอะไรบ้าง

- ไปป์ไลน์ Python ที่ส่งภาพ statement ให้โมเดล Gemini ทำ OCR และคืนค่าเป็นตารางที่แมปกับคอลัมน์เป้าหมาย
- ตรวจความแม่นยำด้วยดิกชันนารีที่สร้างอัตโนมัติจากผล OCR เพื่อตรวจค่าภายในคอลัมน์ของตัวเอง และตรวจซ้ำเทียบค่าที่ทำนายกับภาพที่ติดป้ายกำกับ
- ไล่หาค่าที่โมเดลมั่ว (hallucination) ซึ่งส่วนใหญ่มาจากเอกสารเบลอหรืออ่านไม่ออก โดยเทียบผลทำนาย ป้ายกำกับ และเอกสารต้นฉบับ แล้วปรับพรอมต์ให้ลดปัญหา
- มี Google Cloud Vision API เป็นตัวสำรอง
