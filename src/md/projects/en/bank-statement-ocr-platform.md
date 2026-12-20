---
title: "Bank Statement OCR Platform"
year: "2026"
order: 7
role: "Research engineering · KBTG"
stack: [Python, Gemini API, OCR, Google Cloud Vision]
tags: [ocr, information-extraction, document-ai]
summary: "A document intelligence pipeline that turns bank statement images into structured tables, so bank staff skip manual data entry."
---

A document intelligence project at KBTG. Bank employees can import another bank's statement data for account opening or credit card applications without typing it in.

## What's inside

- A Python pipeline that sends statement images to Gemini models for OCR and returns structured tables mapped to specific columns
- Accuracy checks: dictionaries built automatically from OCR results to validate values within their own columns, plus dual checks of predicted values against labeled images
- Hallucination tracing: comparing predictions, labels and the original document, mostly on blurred or unreadable pages, then adjusting prompts to reduce it
- Google Cloud Vision API as a fallback
