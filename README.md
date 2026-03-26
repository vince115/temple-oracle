# Temple Oracle

Temple Oracle is a digital ritual experience that simulates traditional temple fortune drawing through structured interaction and interface design.

Inspired by practices such as Guanyin lots and Sensoji omikuji, this project focuses on **ritual flow, typography, spacing, and subtle animation** to recreate a calm and contemplative experience in a modern web interface.

---

Temple Oracle 是一個以傳統廟宇抽籤文化為靈感的數位體驗專案。

不同於一般隨機抽籤工具，本專案著重於「儀式流程設計」，
透過留白、排版、紙張質感與 3D 翻面動畫，
在數位介面中重現抽籤過程的沉靜與節奏。

目前收錄：
觀音、城隍、月老，以及日本淺草觀音籤。

---

## Features

- Structured ritual flow  
  Step-based interaction that simulates real-world fortune drawing behavior

- Multi-deity system  
  Supports Guanyin, Chenghuang, Yuelao, and Sensoji traditions

- Immersive card interaction  
  3D flip animation with true front/back rendering (not mirrored transform)

- Data-driven architecture  
  JSON-based fortune system for flexible content extension

- Responsive design  
  Optimized experience across mobile and desktop

---

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- CSS 3D Transform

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