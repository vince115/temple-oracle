# Temple Oracle

Temple Oracle is a minimalist online fortune drawing project inspired by traditional temple practices such as Guanyin lots and Sensoji omikuji.

This project explores how ritual, typography, spacing, and subtle animation can recreate a calm and contemplative experience in a digital environment.

Temple Oracle 是一個以傳統廟宇抽籤文化為靈感的線上籤詩專案。
透過留白、紙張質感與 3D 翻面動畫，嘗試在數位介面中重現抽籤儀式的沉靜感。

---

## Features

- Multi-deity support  
  Guanyin / Chenghuang / Yuelao / Sensoji

- 3D card flip animation  
  Real front/back rendering instead of mirrored transform

- JSON-driven fortune structure  

- Paper-inspired background tone and texture alignment

- Responsive layout (mobile / desktop)

---

## Tech Stack

Next.js (App Router)  
TypeScript  
Tailwind CSS  
CSS 3D Transform  

---

## Project Structure
app/
page.tsx
temples/
draw/[deity]/

public/
fortune/
sensoji/
guanyin/

data/
fortunes.json


---

## Design Approach

Temple Oracle focuses on:

- Minimal typography
- Controlled color palette
- Paper-like background tone
- Subtle motion instead of exaggerated interaction
- Preserving ritual atmosphere over decorative UI

本專案並非單純功能實作，
而是嘗試將傳統信仰文化轉譯為數位體驗，
在技術與視覺之間取得平衡。

---

## Development

```bash
npm install
npm run dev
```
Open http://localhost:3000

License

MIT