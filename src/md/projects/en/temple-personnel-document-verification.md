---
title: "Document Verification for Temple Personnel"
year: "2026"
order: 8
role: "Research engineering · KBTG"
stack: [Python, Gemini API, OCR]
tags: [ocr, information-extraction, document-ai]
summary: "Extracts information from monks’ and temple staff’s documents into structured fields for opening bank accounts."
---

A document verification project at KBTG for monks and temple staff opening bank accounts. It extracts information from their documents into structured fields, reducing manual entry for bank employees.

## What's inside

- Python, Gemini models and OCR for information extraction
- The same evaluation as the statement project: column-level dictionaries built from OCR results, and dual checks of predictions against labeled images
- Investigating hallucinated outputs on blurred or unreadable documents against labels and originals, and tuning prompts to reduce them
