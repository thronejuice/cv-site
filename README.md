# เว็บ CV

Astro + Tailwind CSS, static, สำหรับ Cloudflare Pages

## แก้เนื้อหา

- ข้อมูล CV: `src/data/cv.ts` 
- ผลงาน: เพิ่มไฟล์ `.md` ใน `src/content/projects/` (ต้องมี `title`, `summary`, `tech`; `repo` และ `demo` ไม่บังคับ) 

## รันในเครื่อง

ต้องใช้ Node 22.23.4 ขึ้นไป (ดู `.node-version`)

    npm install
    npm run dev

## ขึ้นเว็บ

1. push โค้ดขึ้น GitHub
2. ใน Cloudflare เลือก Workers & Pages → สร้าง Pages → **Connect to Git** (อย่าใช้ Direct Upload)
3. ตั้ง Framework preset: Astro, Build command: `npm run build`, Output directory: `dist`
4. ชื่อโปรเจกต์จะกลายเป็นลิงก์ `<ชื่อ>.pages.dev`
