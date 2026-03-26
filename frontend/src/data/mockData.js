export const mockUser = {
  name: "Budi Santoso",
  role: "Manager Yayasan",
  plan: "Pro Enterprise",
  avatar: "https://i.pravatar.cc/150?u=budi"
};

export const mockGlobalStats = {
  totalIncome: 145500000,
  totalExpand: 82400000,
  netCashflow: 63100000,
  trendDataThisWeek: [
    { name: "Sen", pemasukan: 12000000, pengeluaran: 5500000 },
    { name: "Sel", pemasukan: 15500000, pengeluaran: 8000000 },
    { name: "Rab", pemasukan: 9500000, pengeluaran: 4000000 },
    { name: "Kam", pemasukan: 18000000, pengeluaran: 12000000 },
    { name: "Jum", pemasukan: 35000000, pengeluaran: 15000000 },
    { name: "Sab", pemasukan: 28000000, pengeluaran: 9200000 },
    { name: "Min", pemasukan: 27500000, pengeluaran: 11000000 },
  ],
  trendDataLastWeek: [
    { name: "Sen", pemasukan: 8000000, pengeluaran: 6000000 },
    { name: "Sel", pemasukan: 11000000, pengeluaran: 4500000 },
    { name: "Rab", pemasukan: 14000000, pengeluaran: 5500000 },
    { name: "Kam", pemasukan: 12500000, pengeluaran: 7000000 },
    { name: "Jum", pemasukan: 28000000, pengeluaran: 11000000 },
    { name: "Sab", pemasukan: 22000000, pengeluaran: 8000000 },
    { name: "Min", pemasukan: 18000000, pengeluaran: 9500000 },
  ]
};

export const mockAIBriefing = {
  topCS: "Andi (memproses 32 transferan minggu ini)",
  activeVolunteer: "Budi (kehadiran penuh di Stand Mall A 5 hari berturut-turut)",
  aiAdjustment: "Fokus AI saat ini memantau absensi relawan sesuai preferensi Anda."
};

export const mockGroups = [
  { 
    id: 1, 
    name: "Donasi Yatim 2026", 
    type: "Pemasukan", 
    pieData: [{name: 'BCA', value: 45}, {name: 'Mandiri', value: 30}, {name: 'QRIS', value: 25}],
    barData: [{name: 'S', val: 120}, {name: 'S', val: 155}, {name: 'R', val: 95}, {name: 'K', val: 180}, {name: 'J', val: 350}, {name: 'S', val: 280}, {name: 'M', val: 275}],
    aiScore: "9/10 - Luar Biasa",
    aiInsight: "Donasi melonjak 25% setelah Admin Susi aktif jam 9-11 pagi.",
    clientMetric: "Jumlah Donasi Harian"
  },
  { 
    id: 2, 
    name: "Operasional Pusat", 
    type: "Pengeluaran", 
    pieData: [{name: 'Gaji', value: 55}, {name: 'Sewa', value: 25}, {name: 'Listrik', value: 10}, {name: 'Internet', value: 10}],
    barData: [{name: 'S', val: 55}, {name: 'S', val: 80}, {name: 'R', val: 40}, {name: 'K', val: 120}, {name: 'J', val: 150}, {name: 'S', val: 92}, {name: 'M', val: 110}],
    aiScore: "7/10 - Baik",
    aiInsight: "Pengeluaran ATK di hari Rabu terdeteksi sedikit tinggi.",
    clientMetric: "Efisiensi Biaya"
  },
  { 
    id: 3, 
    name: "Absen Stand Mall A", 
    type: "Absensi", 
    pieData: [{name: 'Hadir', value: 28}, {name: 'Izin', value: 3}, {name: 'Sakit', value: 1}],
    barData: [{name: 'S', val: 5}, {name: 'S', val: 5}, {name: 'R', val: 4}, {name: 'K', val: 5}, {name: 'J', val: 6}, {name: 'S', val: 7}, {name: 'M', val: 8}],
    aiScore: "8/10 - Mengesankan",
    aiInsight: "Absensi relawan penuh di akhir pekan, sangat baik.",
    clientMetric: "Kehadiran Akhir Pekan"
  },
  {
    id: 4,
    name: "Zakat Fitrah 1447H",
    originalName: "Zakat Fitrah 1447H",
    type: "Pemasukan",
    totalAmount: 15000000,
    memberCount: 7,
    lastUpdate: "2 jam lalu",
    aiScore: "10/10 - Sempurna",
    aiInsight: "Admin Budi memproses zakat paling cepat dan teliti di antara semua staf.",
    clientMetric: "Kecepatan Proses Admin",
    pieData: [{ name: 'Beras', value: 60 }, { name: 'Tunai', value: 40 }],
    barData: [{ name: 'Sen', val: 1000000 }, { name: 'Sel', val: 1500000 }, { name: 'Rab', val: 2500000 }, { name: 'Kam', val: 4000000 }, { name: 'Jum', val: 6000000 }]
  },
  {
    id: 5,
    name: "Distribusi Sembako",
    originalName: "Distribusi Sembako",
    type: "Pengeluaran",
    totalAmount: 8000000,
    memberCount: 10,
    lastUpdate: "4 jam lalu",
    aiScore: "8/10 - Efisien",
    aiInsight: "Distribusi area selatan dapat selesai lebih awal karena optimasi rute relawan.",
    clientMetric: "Waktu Distribusi",
    pieData: [{ name: 'Beras', value: 50 }, { name: 'Minyak', value: 30 }, { name: 'Lainnya', value: 20 }],
    barData: [{ name: 'Sen', val: 3000000 }, { name: 'Sel', val: 2000000 }, { name: 'Rab', val: 1500000 }, { name: 'Kam', val: 1000000 }, { name: 'Jum', val: 500000 }]
  },
  { 
    id: 6, 
    name: "Relawan Bencana", 
    type: "Absensi", 
    pieData: [{name: 'Hadir', value: 45}, {name: 'Izin', value: 5}],
    barData: [{name: 'S', val: 10}, {name: 'S', val: 12}, {name: 'R', val: 15}, {name: 'K', val: 20}, {name: 'J', val: 22}, {name: 'S', val: 25}, {name: 'M', val: 25}],
    aiScore: "9/10 - Responsif",
    aiInsight: "Tim siaga selalu merespon panggilan darurat dalam < 10 menit.",
    clientMetric: "Respons Relawan"
  },
  { 
    id: 7, 
    name: "Infaq Masjid Jami", 
    type: "Pemasukan", 
    pieData: [{name: 'Kotak Amal', value: 70}, {name: 'QRIS', value: 30}],
    barData: [{name: 'S', val: 15}, {name: 'S', val: 10}, {name: 'R', val: 12}, {name: 'K', val: 18}, {name: 'J', val: 95}, {name: 'S', val: 15}, {name: 'M', val: 20}],
    aiScore: "7/10 - Stabil",
    aiInsight: "Pemasukan melalui QRIS minggu ini tidak ada peningkatan berarti.",
    clientMetric: "Pertumbuhan QRIS"
  },
  { 
    id: 8, 
    name: "Tukang & Material", 
    type: "Pengeluaran", 
    pieData: [{name: 'Semen', value: 40}, {name: 'Tukang', value: 40}, {name: 'Cat', value: 20}],
    barData: [{name: 'S', val: 25}, {name: 'S', val: 25}, {name: 'R', val: 25}, {name: 'K', val: 25}, {name: 'J', val: 45}, {name: 'S', val: 45}, {name: 'M', val: 0}],
    aiScore: "6/10 - Waspada",
    aiInsight: "Biaya lembur tukang memuncak sangat tinggi di hari Jumat.",
    clientMetric: "Efisiensi Lembur"
  }
];

// ─── Static Dummy Datasets (contohdata.md) ───────────────────────────────────
// Reference date: 2026-03-26  |  Format: YYYY-MM-DD for filterByTimeframe

export const dummyTelemarketingData = [];

export const dummyPDTLData = [];

export const dummyPengeluaranData = [];

export const dummyAbsensiData = [];

export const dummyRekapDonaturData = [];
