// Mock data for MedNet AI+ demo - Premium healthcare intelligence platform
export const kpiUser = [
  { label: "Active Prescriptions", value: 6, delta: "+2 this week", trend: "up" },
  { label: "Adherence Score", value: "94%", delta: "+5% vs last month", trend: "up" },
  { label: "Next Refill", value: "2 days", delta: "Metformin 850mg", trend: "neutral" },
  { label: "Missed Doses", value: 1, delta: "-4 vs last week", trend: "down" },
];

export const kpiHospital = [
  { label: "SKU in Stock", value: "2,847", delta: "99.2% availability", trend: "up" },
  { label: "Critical Shortages", value: 3, delta: "-4 in 24h", trend: "down" },
  { label: "Expiring < 30d", value: "₹2.8L", delta: "41 batches flagged", trend: "down" },
  { label: "Active Transfers", value: 18, delta: "5 emergency priority", trend: "up" },
];

export const kpiPharma = [
  { label: "Daily Output", value: "156.8K", delta: "units / 24h", trend: "up" },
  { label: "Forecast Accuracy", value: "96.2%", delta: "+2.1% vs baseline", trend: "up" },
  { label: "At-Risk Inventory", value: "₹24L", delta: "8 SKUs monitored", trend: "down" },
  { label: "Active Partners", value: 524, delta: "+32 this month", trend: "up" },
];

export const kpiAdmin = [
  { label: "Hospitals Online", value: "8,847", delta: "99.8% uptime SLA", trend: "up" },
  { label: "Disease Hotspots", value: 31, delta: "+8 flagged today", trend: "down" },
  { label: "Active Emergencies", value: 6, delta: "3 critical priority", trend: "down" },
  { label: "Medicine Saved", value: "₹18.4 Cr", delta: "this quarter YTD", trend: "up" },
];

export const demandForecast = Array.from({ length: 14 }, (_, i) => ({
  day: `Day ${i + 1}`,
  actual: i < 7 ? 185 + Math.round(Math.sin(i) * 35 + Math.random() * 18) : null,
  forecast: 185 + Math.round(Math.sin(i) * 35 + i * 4.5),
  upper: 225 + Math.round(Math.sin(i) * 35 + i * 4.5),
  lower: 145 + Math.round(Math.sin(i) * 35 + i * 4.5),
}));

export const wasteTrend = Array.from({ length: 12 }, (_, i) => ({
  month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i],
  waste: Math.max(15, 75 - i * 5.2 + Math.round(Math.random() * 12)),
  saved: 35 + i * 7 + Math.round(Math.random() * 14),
}));

export const inventory = [
  { name: "Paracetamol 500mg", batch: "PCM-2410-A", qty: 3240, expiry: "2026-06-15", risk: "low", supplier: "Cipla Ltd" },
  { name: "Amoxicillin 250mg", batch: "AMX-2408-C", qty: 142, expiry: "2025-11-28", risk: "high", supplier: "Sun Pharma" },
  { name: "Insulin Glargine 100IU", batch: "INS-2411-B", qty: 284, expiry: "2026-03-10", risk: "medium", supplier: "Novo Nordisk" },
  { name: "Metformin 850mg", batch: "MET-2409-D", qty: 4208, expiry: "2027-02-28", risk: "low", supplier: "Lupin Limited" },
  { name: "ORS Sachet 4.25g", batch: "ORS-2412-A", qty: 52, expiry: "2025-10-15", risk: "high", supplier: "Dr Reddy's Labs" },
  { name: "Azithromycin 500mg", batch: "AZT-2410-B", qty: 625, expiry: "2026-09-20", risk: "low", supplier: "Cipla Ltd" },
  { name: "Salbutamol Inhaler", batch: "SLB-2407-A", qty: 142, expiry: "2025-11-30", risk: "medium", supplier: "GSK India" },
  { name: "Amlodipine 5mg", batch: "AML-2411-C", qty: 1840, expiry: "2026-07-12", risk: "low", supplier: "Micro Labs" },
  { name: "Ciprofloxacin 500mg", batch: "CIP-2410-D", qty: 956, expiry: "2026-05-08", risk: "low", supplier: "Cipla Ltd" },
  { name: "Atorvastatin 10mg", batch: "ATO-2411-E", qty: 2104, expiry: "2027-01-25", risk: "low", supplier: "Aurobindo Pharma" },
  { name: "Diclofenac 50mg", batch: "DIC-2409-F", qty: 740, expiry: "2026-08-14", risk: "low", supplier: "Ranbaxy Labs" },
  { name: "Cefixime 200mg", batch: "CEF-2410-G", qty: 318, expiry: "2026-04-22", risk: "medium", supplier: "Alembic Pharma" },
];

export const transfers = [
  { id: "TR-2051", from: "AIIMS Delhi", to: "Safdarjung Hospital, Delhi", medicine: "Insulin Glargine 100IU", qty: 120, urgency: "EMERGENCY", status: "DISPATCHED", eta: "48m", lat1: 28.5921, lng1: 77.2099, lat2: 28.5707, lng2: 77.1998 },
  { id: "TR-2050", from: "Apollo Hospitals Chennai", to: "Vellore Christian Medical College", medicine: "Amoxicillin 250mg", qty: 400, urgency: "HIGH", status: "APPROVED", eta: "3h 24m", lat1: 13.1939, lng1: 80.2829, lat2: 12.9689, lng2: 79.1344 },
  { id: "TR-2049", from: "Fortis Healthcare Mumbai", to: "KEM Hospital Mumbai", medicine: "ORS Sachet 4.25g", qty: 1200, urgency: "NORMAL", status: "PENDING", eta: "—", lat1: 19.0760, lng1: 72.8777, lat2: 19.0176, lng2: 72.8194 },
  { id: "TR-2048", from: "Max Healthcare Chandigarh", to: "Government Medical College Patiala", medicine: "Salbutamol Inhaler", qty: 80, urgency: "HIGH", status: "COMPLETED", eta: "Delivered", lat1: 30.7333, lng1: 76.7794, lat2: 30.3398, lng2: 76.3914 },
  { id: "TR-2047", from: "Lilavati Hospital Mumbai", to: "BYL Nair Hospital Mumbai", medicine: "Paracetamol 500mg", qty: 2400, urgency: "NORMAL", status: "DISPATCHED", eta: "2h 12m", lat1: 19.1136, lng1: 72.8277, lat2: 18.9676, lng2: 72.8194 },
  { id: "TR-2046", from: "Kokilaben Hospital Mumbai", to: "Lokmanya Tilak Municipal Hospital", medicine: "Metformin 850mg", qty: 1800, urgency: "NORMAL", status: "APPROVED", eta: "—", lat1: 19.0176, lng1: 72.8194, lat2: 18.9596, lng2: 72.8290 },
  { id: "TR-2045", from: "PGIMER Chandigarh", to: "Civil Hospital Ludhiana", medicine: "Azithromycin 500mg", qty: 350, urgency: "HIGH", status: "COMPLETED", eta: "Delivered", lat1: 30.7684, lng1: 76.7739, lat2: 30.8854, lng2: 75.8525 },
  { id: "TR-2044", from: "Manipal Hospitals Bangalore", to: "Victoria Hospital Bangalore", medicine: "Amlodipine 5mg", qty: 620, urgency: "NORMAL", status: "DISPATCHED", eta: "1h 45m", lat1: 13.1939, lng1: 80.2829, lat2: 13.0014, lng2: 80.2509 },
  { id: "TR-2043", from: "Sir Ganga Ram Hospital Delhi", to: "Lady Hardinge Medical College", medicine: "Ciprofloxacin 500mg", qty: 480, urgency: "HIGH", status: "PENDING", eta: "—", lat1: 28.7041, lng1: 77.1988, lat2: 28.5808, lng2: 77.2288 },
  { id: "TR-2042", from: "Hinduja Healthcare Bombay", to: "Grant Medical College Mumbai", medicine: "Atorvastatin 10mg", qty: 940, urgency: "NORMAL", status: "APPROVED", eta: "—", lat1: 19.0760, lng1: 72.8777, lat2: 18.9596, lng2: 72.8290 },
];

export const hospitals = [
  { id: "HOS-001", name: "AIIMS Delhi", tier: "Tier 1", beds: 1625, region: "Delhi NCR", network: "National", status: "active" },
  { id: "HOS-002", name: "Safdarjung Hospital", tier: "Tier 2", beds: 912, region: "Delhi", network: "Central", status: "active" },
  { id: "HOS-003", name: "Apollo Hospitals Chennai", tier: "Tier 1", beds: 742, region: "Chennai", network: "Private", status: "active" },
  { id: "HOS-004", name: "Vellore Christian Medical College", tier: "Tier 2", beds: 1200, region: "Tamil Nadu", network: "Academic", status: "active" },
  { id: "HOS-005", name: "Fortis Healthcare Mumbai", tier: "Tier 1", beds: 548, region: "Mumbai", network: "Private", status: "active" },
  { id: "HOS-006", name: "KEM Hospital Mumbai", tier: "Tier 2", beds: 1045, region: "Mumbai", network: "Government", status: "active" },
  { id: "HOS-007", name: "Civil Hospital Jaipur", tier: "Tier 2", beds: 412, region: "Jaipur", network: "State", status: "active" },
  { id: "HOS-008", name: "Max Healthcare Chandigarh", tier: "Tier 1", beds: 386, region: "Chandigarh", network: "Private", status: "active" },
];

export const heatmapRegions = [
  { region: "Delhi NCR", demand: 92, shortage: 14, disease: "Dengue", lat: 28.7041, lng: 77.1988 },
  { region: "Mumbai MMR", demand: 87, shortage: 9, disease: "Influenza", lat: 19.0760, lng: 72.8777 },
  { region: "Bengaluru", demand: 74, shortage: 6, disease: "Viral Fever", lat: 12.9716, lng: 77.5946 },
  { region: "Kolkata", demand: 81, shortage: 18, disease: "Dengue", lat: 22.5726, lng: 88.3639 },
  { region: "Chennai", demand: 69, shortage: 4, disease: "Diarrhea", lat: 13.0827, lng: 80.2707 },
  { region: "Hyderabad", demand: 72, shortage: 7, disease: "Malaria", lat: 17.3850, lng: 78.4867 },
  { region: "Pune", demand: 64, shortage: 5, disease: "Influenza", lat: 18.5204, lng: 73.8567 },
  { region: "Ahmedabad", demand: 58, shortage: 3, disease: "Typhoid", lat: 23.0225, lng: 72.5714 },
  { region: "Lucknow", demand: 77, shortage: 12, disease: "Dengue", lat: 26.8467, lng: 80.9462 },
  { region: "Jaipur", demand: 61, shortage: 8, disease: "Viral Fever", lat: 26.9124, lng: 75.7873 },
  { region: "Bhopal", demand: 49, shortage: 4, disease: "Malaria", lat: 23.1815, lng: 79.9864 },
  { region: "Patna", demand: 88, shortage: 21, disease: "Dengue", lat: 25.5941, lng: 85.1376 },
];

export const emergencies = [
  { id: "EM-024", region: "Patna, Bihar", medicine: "Dengue NS1 Kit", severity: "CRITICAL", reportedAt: "8 min ago", status: "ROUTING", hospital: "Nalanda Medical College" },
  { id: "EM-023", region: "Kolkata, West Bengal", medicine: "Platelet Concentrate", severity: "CRITICAL", reportedAt: "32 min ago", status: "DISPATCHED", hospital: "SSKM Hospital" },
  { id: "EM-022", region: "Lucknow, Uttar Pradesh", medicine: "Anti-rabies Vaccine", severity: "HIGH", reportedAt: "58m ago", status: "MATCHED", hospital: "KGMU Lucknow" },
  { id: "EM-021", region: "Delhi NCR", medicine: "Insulin Glargine", severity: "HIGH", reportedAt: "1h 45m ago", status: "RESOLVED", hospital: "AIIMS Delhi" },
  { id: "EM-020", region: "Mumbai, Maharashtra", medicine: "Cefixime 200mg", severity: "CRITICAL", reportedAt: "3h ago", status: "DISPATCHED", hospital: "JJ Hospital" },
];

export const diseaseTrend = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  Dengue: Math.max(30, 45 + Math.round(Math.sin(i / 3) * 28 + i * 1.8)),
  Influenza: Math.max(40, 65 + Math.round(Math.cos(i / 4) * 22)),
  Malaria: Math.max(15, 28 + Math.round(Math.sin(i / 5) * 14)),
}));

export const reminders = [
  { time: "08:00", medicine: "Metformin 850mg", instruction: "Take with breakfast & water", status: "taken" },
  { time: "13:00", medicine: "Amlodipine 5mg", instruction: "After lunch, take with milk", status: "taken" },
  { time: "20:00", medicine: "Metformin 850mg", instruction: "Take with dinner & avoid late night meals", status: "upcoming" },
  { time: "22:00", medicine: "Atorvastatin 10mg", instruction: "Before sleep, on empty stomach", status: "upcoming" },
];

export const chatStarters = [
  "What does my new prescription mean?",
  "Find Insulin Glargine near me",
  "Side effects of Amoxicillin?",
  "When should I refill Metformin?",
  "What to do if I miss a dose?",
  "Medicine interactions?",
];
