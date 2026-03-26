# AI Cashflow Tracker SaaS (WhatsApp-Based)

## 🎯 Vision
Membangun software tracking cashflow berbasis AI berbasis WhatsApp yang simpel, powerful, dan bikin user gak perlu ribet catat manual.

---

## ⚙️ Core Concept

Sistem bekerja dengan konsep:
- User kirim transaksi via WhatsApp (personal atau group)
- AI membaca & mengubah jadi data keuangan
- Data bisa difilter berdasarkan group / label

👉 Fokus: **chat → jadi laporan otomatis**

---

## 🧠 Key Features

### 1. AI Transaction Parsing
Contoh input:
"Bayar supplier 1 juta"

Output:
- Type: Expense
- Amount: 1,000,000
- Category: Supplier
- Date: Auto detect

---

### 2. Group-Based Tracking (Core Feature 🔥)

User bisa tracking berdasarkan:
- Group WhatsApp
- Atau custom label manual

#### Flow:
1. User connect ke bot
2. Tambahkan bot ke group
3. Pilih group yang mau ditrack
4. Assign nama (opsional)
   - Contoh:
     - "Bisnis Ayam"
     - "Pribadi"
     - "Tim Marketing"

5. AI hanya membaca transaksi dari group tersebut

👉 1 user = multiple “rekening versi group”

---

### 3. Custom Group Label

User bisa rename group jadi lebih meaningful

Contoh:
- Group asli: "WA Group 123"
- Jadi: "Cabang Jakarta"

---

### 4. Smart Query (Chat-Based)

User bisa tanya:
- "Total pengeluaran dari group Bisnis Ayam minggu ini?"
- "Cashflow bulan ini gimana?"
- "Group mana paling boros?"

---

## 💰 Monetization (Subscription System)

### 🟢 Basic Plan
- Harga: 49k/bulan
- Limit: **1 group**

Fitur:
- AI parsing
- Laporan basic

---

### 🔵 Pro Plan
- Harga: 99k – 149k/bulan
- Limit: **3–5 group**

Fitur:
- Multi group tracking
- Custom label
- Insight sederhana

---

### 🟣 Ultra Plan
- Harga: 199k+/bulan
- Limit: **Unlimited group**

Fitur:
- Semua Pro
- Advanced AI insight
- Priority processing

---

## 🏗️ System Architecture

### 1. Input Layer
- WhatsApp Bot
- WhatsApp Business API / Gateway

---

### 2. Backend
- Node.js / FastAPI
- REST API

---

### 3. AI Layer
Fungsi:
- Extract nominal
- Deteksi income / expense
- Kategori otomatis
- Context understanding

---

### 4. Database (PostgreSQL)

#### Tables:

**users**
- id
- name
- plan

**groups**
- id
- user_id
- whatsapp_group_id
- custom_name

**transactions**
- id
- group_id
- type (income/expense)
- amount
- category
- created_at

**subscriptions**
- user_id
- plan
- max_groups

---

## 🔄 Data Flow

1. Message masuk dari WhatsApp
2. Sistem cek apakah group terdaftar
3. Jika iya → kirim ke AI
4. AI parsing transaksi
5. Simpan ke database sesuai group
6. Data siap dipanggil via query

---

## 🧪 MVP Scope (7–14 Days)

### ✅ Must Have:
- WhatsApp bot jalan
- Parsing transaksi sederhana
- Simpan ke database
- Filter berdasarkan 1 group

---

### ⚡ Next Step:
- Multi-group support
- Custom label
- Subscription limit system

---

## 🚀 Scaling Plan

### Phase 2
- Dashboard web
- Grafik cashflow per group

### Phase 3
- AI Insight:
  - "Pengeluaran terlalu besar di X"
  - "Cashflow tidak sehat"

---

## ⚠️ Risks & Solutions

### ❌ Parsing Error
✔️ Solusi:
- Tambahin konfirmasi user

---

### ❌ Spam Chat
✔️ Solusi:
- Filter keyword transaksi

---

### ❌ User Bingung
✔️ Solusi:
- Onboarding simple + contoh chat

---

## 🔥 Closing

Ini bukan sekadar app…

👉 Ini bisa jadi:
- SaaS
- Recurring income
- Financial tool buat UMKM

Kalau dieksekusi bener:
Lo lagi bikin **financial brain untuk bisnis kecil**

Dan itu = market gede + repeat income.
