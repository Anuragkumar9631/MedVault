import React, { useState, useEffect, useCallback, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { actions } from "./store";
import * as recharts from "recharts";
const { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } = recharts;

// ╔══════════════════════════════════════════════════════════════════════════════╗
// ║  MEDVAULT PRO — Enterprise Healthcare Management System                     ║
// ║  React + Redux + RESTful API + RBAC + Full CRUD + Analytics                 ║
// ╚══════════════════════════════════════════════════════════════════════════════╝

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §1 — REDUX STORE HOOKS (RTK via react-redux)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const useSel = (fn) => useSelector(fn);
const useDis = () => useDispatch();

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §2 — SEED DATA (Simulated Database)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const PATIENTS=[
  {id:"P001",name:"Aarav Sharma",age:34,gender:"Male",phone:"+91 98765 43210",email:"aarav@email.com",bloodGroup:"O+",conditions:["Hypertension"],allergies:["Penicillin"],status:"active",lastVisit:"2026-03-28",registeredDate:"2024-06-15",address:"12 MG Road, Bengaluru",emergencyContact:"Priya Sharma — +91 98765 43211",insurance:"Star Health — SH2024",vitals:{bp:"130/85",hr:78,temp:98.4,wt:72,ht:175,spo2:97,rr:16,bmi:23.5},photo:null},
  {id:"P002",name:"Meera Patel",age:28,gender:"Female",phone:"+91 87654 32109",email:"meera@email.com",bloodGroup:"A+",conditions:["Diabetes Type 2"],allergies:[],status:"active",lastVisit:"2026-04-01",registeredDate:"2023-11-20",address:"45 Jubilee Hills, Hyderabad",emergencyContact:"Raj Patel — +91 87654 32108",insurance:"HDFC Ergo — HE2023",vitals:{bp:"120/80",hr:72,temp:98.6,wt:58,ht:162,spo2:98,rr:14,bmi:22.1},photo:null},
  {id:"P003",name:"Rohan Gupta",age:45,gender:"Male",phone:"+91 76543 21098",email:"rohan@email.com",bloodGroup:"B+",conditions:["Asthma","Obesity"],allergies:["Aspirin","Ibuprofen"],status:"critical",lastVisit:"2026-04-05",registeredDate:"2022-03-10",address:"78 Connaught Place, Delhi",emergencyContact:"Anita Gupta — +91 76543 21099",insurance:"Bajaj Allianz — BA2022",vitals:{bp:"145/95",hr:92,temp:99.1,wt:105,ht:170,spo2:93,rr:22,bmi:36.3},photo:null},
  {id:"P004",name:"Ananya Reddy",age:62,gender:"Female",phone:"+91 65432 10987",email:"ananya@email.com",bloodGroup:"AB-",conditions:["Arthritis","Hypertension"],allergies:["Sulfa"],status:"active",lastVisit:"2026-03-20",registeredDate:"2021-08-05",address:"23 Anna Nagar, Chennai",emergencyContact:"Vikram Reddy — +91 65432 10986",insurance:"NIA — NI2021",vitals:{bp:"138/88",hr:68,temp:98.2,wt:65,ht:158,spo2:96,rr:15,bmi:26.0},photo:null},
  {id:"P005",name:"Kabir Singh",age:19,gender:"Male",phone:"+91 54321 09876",email:"kabir@email.com",bloodGroup:"O-",conditions:[],allergies:[],status:"active",lastVisit:"2026-04-03",registeredDate:"2025-01-12",address:"56 Park Street, Kolkata",emergencyContact:"Deepak Singh — +91 54321 09877",insurance:"ICICI Lombard — IL2025",vitals:{bp:"118/76",hr:70,temp:98.6,wt:68,ht:180,spo2:99,rr:14,bmi:21.0},photo:null},
  {id:"P006",name:"Fatima Khan",age:55,gender:"Female",phone:"+91 43210 98765",email:"fatima@email.com",bloodGroup:"A-",conditions:["Chronic Kidney Disease"],allergies:["Contrast Dye"],status:"critical",lastVisit:"2026-04-06",registeredDate:"2023-05-18",address:"90 Marine Drive, Mumbai",emergencyContact:"Ahmed Khan — +91 43210 98764",insurance:"Max Bupa — MB2023",vitals:{bp:"150/98",hr:88,temp:99.3,wt:70,ht:155,spo2:94,rr:20,bmi:29.1},photo:null},
  {id:"P007",name:"Arjun Nair",age:41,gender:"Male",phone:"+91 32109 87654",email:"arjun@email.com",bloodGroup:"B-",conditions:["Migraine"],allergies:[],status:"inactive",lastVisit:"2025-12-15",registeredDate:"2024-02-28",address:"34 MG Road, Kochi",emergencyContact:"Lakshmi Nair — +91 32109 87655",insurance:"Care Health — CH2024",vitals:{bp:"122/78",hr:74,temp:98.5,wt:78,ht:172,spo2:98,rr:15,bmi:26.4},photo:null},
  {id:"P008",name:"Priya Joshi",age:37,gender:"Female",phone:"+91 21098 76543",email:"priya.j@email.com",bloodGroup:"AB+",conditions:["Thyroid","PCOS"],allergies:["Latex"],status:"active",lastVisit:"2026-04-04",registeredDate:"2024-09-01",address:"67 FC Road, Pune",emergencyContact:"Amit Joshi — +91 21098 76542",insurance:"Niva Bupa — NB2024",vitals:{bp:"126/82",hr:76,temp:98.7,wt:64,ht:165,spo2:98,rr:14,bmi:23.5},photo:null},
  {id:"P009",name:"Siddharth Rao",age:70,gender:"Male",phone:"+91 10987 65432",email:"sid.rao@email.com",bloodGroup:"A+",conditions:["COPD","Diabetes Type 2","Hypertension"],allergies:["Morphine"],status:"critical",lastVisit:"2026-04-07",registeredDate:"2020-11-30",address:"12 Banjara Hills, Hyderabad",emergencyContact:"Kavita Rao — +91 10987 65433",insurance:"Star Health — SH2020",vitals:{bp:"155/100",hr:96,temp:99.5,wt:80,ht:168,spo2:91,rr:24,bmi:28.3},photo:null},
  {id:"P010",name:"Divya Menon",age:32,gender:"Female",phone:"+91 09876 54321",email:"divya.m@email.com",bloodGroup:"O+",conditions:["Anemia"],allergies:[],status:"active",lastVisit:"2026-03-30",registeredDate:"2025-03-15",address:"88 MG Road, Bengaluru",emergencyContact:"Suresh Menon — +91 09876 54322",insurance:"HDFC Ergo — HE2025",vitals:{bp:"110/70",hr:82,temp:98.4,wt:52,ht:160,spo2:97,rr:16,bmi:20.3},photo:null},
  {id:"P011",name:"Vikram Malhotra",age:48,gender:"Male",phone:"+91 98761 23456",email:"vikram.m@email.com",bloodGroup:"B+",conditions:["Cardiac Arrhythmia"],allergies:["Amoxicillin"],status:"active",lastVisit:"2026-04-02",registeredDate:"2023-07-22",address:"15 Sector 17, Chandigarh",emergencyContact:"Neha Malhotra — +91 98761 23457",insurance:"Bajaj Allianz — BA2023",vitals:{bp:"135/88",hr:110,temp:98.3,wt:85,ht:178,spo2:96,rr:18,bmi:26.8},photo:null},
  {id:"P012",name:"Lakshmi Iyer",age:58,gender:"Female",phone:"+91 87651 23456",email:"lakshmi.i@email.com",bloodGroup:"AB+",conditions:["Osteoporosis","Vitamin D Deficiency"],allergies:[],status:"active",lastVisit:"2026-03-25",registeredDate:"2022-12-10",address:"42 T. Nagar, Chennai",emergencyContact:"Ravi Iyer — +91 87651 23457",insurance:"NIA — NI2022",vitals:{bp:"128/82",hr:72,temp:98.5,wt:55,ht:155,spo2:97,rr:15,bmi:22.9},photo:null},
];

const DOCTORS=[
  // ── General Medicine ──────────────────────────────────────────────────────
  {id:"D001",name:"Dr. Sarah Chen",specialty:"General Medicine",avatar:"SC",available:true,patients:45,rating:4.9,phone:"+91 99001 10001",email:"sarah.chen@medvault.in",qualifications:"MBBS, MD (Internal Medicine)",experience:12,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-13:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D009",name:"Dr. Ramesh Iyer",specialty:"General Medicine",avatar:"RI",available:true,patients:38,rating:4.7,phone:"+91 99001 10009",email:"ramesh.i@medvault.in",qualifications:"MBBS, MD (General Medicine)",experience:10,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"Off",sun:"Off"}},
  {id:"D010",name:"Dr. Kavitha Nair",specialty:"General Medicine",avatar:"KN",available:true,patients:52,rating:4.8,phone:"+91 99001 10010",email:"kavitha.n@medvault.in",qualifications:"MBBS, MD (Internal Medicine), FRCP",experience:14,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"Off",thu:"8:00-16:00",fri:"8:00-16:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D011",name:"Dr. Suresh Pandey",specialty:"General Medicine",avatar:"SP",available:false,patients:29,rating:4.5,phone:"+91 99001 10011",email:"suresh.p@medvault.in",qualifications:"MBBS, MD (General Medicine)",experience:8,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"10:00-18:00",thu:"Off",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D012",name:"Dr. Anita Bose",specialty:"General Medicine",avatar:"AB",available:true,patients:41,rating:4.6,phone:"+91 99001 10012",email:"anita.b@medvault.in",qualifications:"MBBS, MD (Internal Medicine)",experience:16,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-13:00",sat:"Off",sun:"Off"}},
  {id:"D013",name:"Dr. Mohan Verma",specialty:"General Medicine",avatar:"MV",available:true,patients:35,rating:4.7,phone:"+91 99001 10013",email:"mohan.v@medvault.in",qualifications:"MBBS, MD (General Medicine)",experience:9,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D014",name:"Dr. Sunita Rao",specialty:"General Medicine",avatar:"SR",available:true,patients:44,rating:4.8,phone:"+91 99001 10014",email:"sunita.r@medvault.in",qualifications:"MBBS, MD (Internal Medicine), DNB",experience:13,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"8:30-16:30",thu:"8:30-16:30",fri:"8:30-16:30",sat:"Off",sun:"Off"}},
  {id:"D015",name:"Dr. Ashok Mehta",specialty:"General Medicine",avatar:"AM",available:false,patients:27,rating:4.4,phone:"+91 99001 10015",email:"ashok.m@medvault.in",qualifications:"MBBS, MD (General Medicine)",experience:7,schedule:{mon:"Off",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-14:00",sun:"Off"}},
  {id:"D016",name:"Dr. Rekha Sharma",specialty:"General Medicine",avatar:"RS",available:true,patients:49,rating:4.9,phone:"+91 99001 10016",email:"rekha.s@medvault.in",qualifications:"MBBS, MD (Internal Medicine), PhD",experience:18,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-13:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D017",name:"Dr. Vivek Choudhary",specialty:"General Medicine",avatar:"VC",available:true,patients:33,rating:4.6,phone:"+91 99001 10017",email:"vivek.c@medvault.in",qualifications:"MBBS, MD (General Medicine)",experience:11,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-15:00",sat:"Off",sun:"Off"}},
  // ── Cardiology ────────────────────────────────────────────────────────────
  {id:"D002",name:"Dr. Rajesh Kumar",specialty:"Cardiology",avatar:"RK",available:true,patients:38,rating:4.8,phone:"+91 99001 10002",email:"rajesh.k@medvault.in",qualifications:"MBBS, DM (Cardiology)",experience:18,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D018",name:"Dr. Suresh Pillai",specialty:"Cardiology",avatar:"SP",available:true,patients:42,rating:4.8,phone:"+91 99001 10018",email:"suresh.pi@medvault.in",qualifications:"MBBS, MD, DM (Cardiology)",experience:20,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D019",name:"Dr. Neha Agarwal",specialty:"Cardiology",avatar:"NA",available:true,patients:36,rating:4.7,phone:"+91 99001 10019",email:"neha.a@medvault.in",qualifications:"MBBS, DM (Cardiology), FACC",experience:13,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"Off",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D020",name:"Dr. Prakash Joshi",specialty:"Cardiology",avatar:"PJ",available:true,patients:55,rating:4.9,phone:"+91 99001 10020",email:"prakash.j@medvault.in",qualifications:"MBBS, MD, DM (Cardiology)",experience:22,schedule:{mon:"7:30-15:30",tue:"7:30-15:30",wed:"7:30-15:30",thu:"7:30-15:30",fri:"7:30-13:00",sat:"Off",sun:"Off"}},
  {id:"D021",name:"Dr. Meena Krishnan",specialty:"Cardiology",avatar:"MK",available:false,patients:31,rating:4.6,phone:"+91 99001 10021",email:"meena.k@medvault.in",qualifications:"MBBS, DM (Cardiology)",experience:11,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"10:00-18:00",thu:"Off",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D022",name:"Dr. Vinod Malhotra",specialty:"Cardiology",avatar:"VM",available:true,patients:48,rating:4.8,phone:"+91 99001 10022",email:"vinod.m@medvault.in",qualifications:"MBBS, DM (Cardiology), DNB",experience:17,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-16:00",sat:"Off",sun:"Off"}},
  {id:"D023",name:"Dr. Pooja Saxena",specialty:"Cardiology",avatar:"PS",available:true,patients:39,rating:4.7,phone:"+91 99001 10023",email:"pooja.s@medvault.in",qualifications:"MBBS, MD, DM (Cardiology)",experience:14,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-13:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D024",name:"Dr. Deepak Bhatt",specialty:"Cardiology",avatar:"DB",available:true,patients:62,rating:4.9,phone:"+91 99001 10024",email:"deepak.b@medvault.in",qualifications:"MBBS, MD, DM (Cardiology), FESC",experience:25,schedule:{mon:"8:00-14:00",tue:"8:00-14:00",wed:"8:00-14:00",thu:"8:00-14:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D025",name:"Dr. Anjali Singh",specialty:"Cardiology",avatar:"AS",available:false,patients:28,rating:4.5,phone:"+91 99001 10025",email:"anjali.s@medvault.in",qualifications:"MBBS, DM (Cardiology)",experience:9,schedule:{mon:"Off",tue:"10:00-18:00",wed:"10:00-18:00",thu:"10:00-18:00",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D026",name:"Dr. Ravi Patel",specialty:"Cardiology",avatar:"RP",available:true,patients:44,rating:4.8,phone:"+91 99001 10026",email:"ravi.p@medvault.in",qualifications:"MBBS, DM (Cardiology), FACC",experience:16,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"Off",thu:"8:30-16:30",fri:"8:30-16:30",sat:"Off",sun:"Off"}},
  // ── Endocrinology ─────────────────────────────────────────────────────────
  {id:"D003",name:"Dr. Priya Menon",specialty:"Endocrinology",avatar:"PM",available:false,patients:32,rating:4.7,phone:"+91 99001 10003",email:"priya.m@medvault.in",qualifications:"MBBS, DM (Endocrinology)",experience:10,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"Off",thu:"10:00-18:00",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D027",name:"Dr. Rahul Sharma",specialty:"Endocrinology",avatar:"RaS",available:true,patients:33,rating:4.7,phone:"+91 99001 10027",email:"rahul.sh@medvault.in",qualifications:"MBBS, MD, DM (Endocrinology)",experience:12,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"Off",sun:"Off"}},
  {id:"D028",name:"Dr. Smita Desai",specialty:"Endocrinology",avatar:"SD",available:true,patients:41,rating:4.8,phone:"+91 99001 10028",email:"smita.d@medvault.in",qualifications:"MBBS, DM (Endocrinology), FACE",experience:15,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"Off",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D029",name:"Dr. Kiran Reddy",specialty:"Endocrinology",avatar:"KR",available:false,patients:28,rating:4.5,phone:"+91 99001 10029",email:"kiran.r@medvault.in",qualifications:"MBBS, DM (Endocrinology)",experience:8,schedule:{mon:"10:00-18:00",tue:"Off",wed:"10:00-18:00",thu:"10:00-18:00",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D030",name:"Dr. Ajay Verma",specialty:"Endocrinology",avatar:"AV",available:true,patients:35,rating:4.6,phone:"+91 99001 10030",email:"ajay.v@medvault.in",qualifications:"MBBS, MD (Endocrinology), DNB",experience:9,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-15:00",sat:"Off",sun:"Off"}},
  {id:"D031",name:"Dr. Nisha Kapoor",specialty:"Endocrinology",avatar:"NK",available:true,patients:44,rating:4.8,phone:"+91 99001 10031",email:"nisha.k@medvault.in",qualifications:"MBBS, MD, DM (Endocrinology)",experience:14,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D032",name:"Dr. Ganesh Iyer",specialty:"Endocrinology",avatar:"GI",available:true,patients:38,rating:4.7,phone:"+91 99001 10032",email:"ganesh.i@medvault.in",qualifications:"MBBS, DM (Endocrinology)",experience:11,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-13:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D033",name:"Dr. Preethi Nair",specialty:"Endocrinology",avatar:"PN",available:false,patients:25,rating:4.4,phone:"+91 99001 10033",email:"preethi.n@medvault.in",qualifications:"MBBS, DM (Endocrinology)",experience:6,schedule:{mon:"Off",tue:"10:00-18:00",wed:"10:00-18:00",thu:"10:00-18:00",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D034",name:"Dr. Rajiv Mehta",specialty:"Endocrinology",avatar:"RaM",available:true,patients:51,rating:4.9,phone:"+91 99001 10034",email:"rajiv.m@medvault.in",qualifications:"MBBS, MD, DM (Endocrinology), PhD",experience:19,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"8:30-16:30",thu:"8:30-16:30",fri:"8:30-14:00",sat:"Off",sun:"Off"}},
  {id:"D035",name:"Dr. Divya Rao",specialty:"Endocrinology",avatar:"DR",available:true,patients:30,rating:4.6,phone:"+91 99001 10035",email:"divya.r@medvault.in",qualifications:"MBBS, MD (Endocrinology), DNB",experience:10,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"Off",sun:"Off"}},
  // ── Orthopedics ───────────────────────────────────────────────────────────
  {id:"D004",name:"Dr. Anil Kapoor",specialty:"Orthopedics",avatar:"AK",available:true,patients:41,rating:4.6,phone:"+91 99001 10004",email:"anil.k@medvault.in",qualifications:"MBBS, MS (Orthopedics)",experience:15,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"Off",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D036",name:"Dr. Sunil Kumar",specialty:"Orthopedics",avatar:"SK",available:true,patients:58,rating:4.9,phone:"+91 99001 10036",email:"sunil.k@medvault.in",qualifications:"MBBS, MS (Orthopedics), MCh",experience:22,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D037",name:"Dr. Preeti Sharma",specialty:"Orthopedics",avatar:"PrS",available:true,patients:45,rating:4.8,phone:"+91 99001 10037",email:"preeti.sh@medvault.in",qualifications:"MBBS, MS (Orthopedics), DNB",experience:16,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-15:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D038",name:"Dr. Rajan Pillai",specialty:"Orthopedics",avatar:"RaP",available:false,patients:33,rating:4.6,phone:"+91 99001 10038",email:"rajan.p@medvault.in",qualifications:"MBBS, MS (Orthopedics)",experience:12,schedule:{mon:"Off",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D039",name:"Dr. Kaveri Menon",specialty:"Orthopedics",avatar:"KM",available:true,patients:39,rating:4.7,phone:"+91 99001 10039",email:"kaveri.m@medvault.in",qualifications:"MBBS, MS (Orthopedics), Fellowship (Joint Replacement)",experience:14,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"Off",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D040",name:"Dr. Naresh Jain",specialty:"Orthopedics",avatar:"NJ",available:true,patients:52,rating:4.8,phone:"+91 99001 10040",email:"naresh.j@medvault.in",qualifications:"MBBS, MS (Orthopedics), MCh (Spine Surgery)",experience:19,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-16:00",sat:"Off",sun:"Off"}},
  {id:"D041",name:"Dr. Swathi Bose",specialty:"Orthopedics",avatar:"SB",available:true,patients:28,rating:4.5,phone:"+91 99001 10041",email:"swathi.b@medvault.in",qualifications:"MBBS, DNB (Orthopedics)",experience:7,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"10:00-18:00",thu:"10:00-18:00",fri:"10:00-16:00",sat:"Off",sun:"Off"}},
  {id:"D042",name:"Dr. Manish Gupta",specialty:"Orthopedics",avatar:"MG",available:false,patients:41,rating:4.7,phone:"+91 99001 10042",email:"manish.g@medvault.in",qualifications:"MBBS, MS (Orthopedics), Fellowship (Sports Medicine)",experience:15,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"Off",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D043",name:"Dr. Lakshmi Devi",specialty:"Orthopedics",avatar:"LD",available:true,patients:36,rating:4.6,phone:"+91 99001 10043",email:"lakshmi.d@medvault.in",qualifications:"MBBS, MS (Orthopedics), DNB",experience:13,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-13:00",sat:"Off",sun:"Off"}},
  {id:"D044",name:"Dr. Tanveer Ahmed",specialty:"Orthopedics",avatar:"TA",available:true,patients:47,rating:4.8,phone:"+91 99001 10044",email:"tanveer.a@medvault.in",qualifications:"MBBS, MS (Orthopedics), Fellowship (Arthroplasty)",experience:17,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"8:30-16:30",thu:"8:30-16:30",fri:"8:30-14:30",sat:"Off",sun:"Off"}},
  // ── Nephrology ────────────────────────────────────────────────────────────
  {id:"D005",name:"Dr. Fatima Sheikh",specialty:"Nephrology",avatar:"FS",available:true,patients:28,rating:4.9,phone:"+91 99001 10005",email:"fatima.s@medvault.in",qualifications:"MBBS, DM (Nephrology)",experience:14,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"8:30-16:30",thu:"8:30-16:30",fri:"8:30-16:30",sat:"Off",sun:"Off"}},
  {id:"D045",name:"Dr. Sanjay Mathur",specialty:"Nephrology",avatar:"SM",available:true,patients:34,rating:4.7,phone:"+91 99001 10045",email:"sanjay.m@medvault.in",qualifications:"MBBS, MD, DM (Nephrology)",experience:13,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"Off",sun:"Off"}},
  {id:"D046",name:"Dr. Geeta Krishnan",specialty:"Nephrology",avatar:"GK",available:true,patients:42,rating:4.8,phone:"+91 99001 10046",email:"geeta.k@medvault.in",qualifications:"MBBS, DM (Nephrology), FASN",experience:16,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"Off",thu:"8:00-16:00",fri:"8:00-16:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D047",name:"Dr. Arun Nambiar",specialty:"Nephrology",avatar:"AN",available:false,patients:29,rating:4.5,phone:"+91 99001 10047",email:"arun.n@medvault.in",qualifications:"MBBS, DM (Nephrology)",experience:9,schedule:{mon:"Off",tue:"10:00-18:00",wed:"10:00-18:00",thu:"10:00-18:00",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D048",name:"Dr. Sheetal Joshi",specialty:"Nephrology",avatar:"SJ",available:true,patients:38,rating:4.7,phone:"+91 99001 10048",email:"sheetal.j@medvault.in",qualifications:"MBBS, MD, DM (Nephrology)",experience:12,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-15:00",sat:"Off",sun:"Off"}},
  {id:"D049",name:"Dr. Mukesh Patel",specialty:"Nephrology",avatar:"MP",available:true,patients:55,rating:4.9,phone:"+91 99001 10049",email:"mukesh.p@medvault.in",qualifications:"MBBS, MD, DM (Nephrology), PhD",experience:21,schedule:{mon:"8:00-14:00",tue:"8:00-14:00",wed:"8:00-14:00",thu:"8:00-14:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D050",name:"Dr. Bhavna Shah",specialty:"Nephrology",avatar:"BS",available:true,patients:31,rating:4.6,phone:"+91 99001 10050",email:"bhavna.sh@medvault.in",qualifications:"MBBS, DM (Nephrology), DNB",experience:10,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-13:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D051",name:"Dr. Rajeev Sinha",specialty:"Nephrology",avatar:"RvS",available:false,patients:44,rating:4.7,phone:"+91 99001 10051",email:"rajeev.si@medvault.in",qualifications:"MBBS, DM (Nephrology)",experience:15,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"10:00-18:00",thu:"Off",fri:"10:00-18:00",sat:"Off",sun:"Off"}},
  {id:"D052",name:"Dr. Usha Rani",specialty:"Nephrology",avatar:"UR",available:true,patients:37,rating:4.8,phone:"+91 99001 10052",email:"usha.r@medvault.in",qualifications:"MBBS, MD, DM (Nephrology)",experience:14,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"8:30-16:30",thu:"8:30-16:30",fri:"8:30-16:30",sat:"Off",sun:"Off"}},
  {id:"D053",name:"Dr. Harish Chand",specialty:"Nephrology",avatar:"HC",available:true,patients:26,rating:4.5,phone:"+91 99001 10053",email:"harish.c@medvault.in",qualifications:"MBBS, DM (Nephrology)",experience:8,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"Off",sun:"Off"}},
  // ── Pulmonology ───────────────────────────────────────────────────────────
  {id:"D006",name:"Dr. Vikram Rao",specialty:"Pulmonology",avatar:"VR",available:false,patients:35,rating:4.5,phone:"+91 99001 10006",email:"vikram.r@medvault.in",qualifications:"MBBS, DM (Pulmonology)",experience:11,schedule:{mon:"9:00-17:00",tue:"Off",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D054",name:"Dr. Prasad Rao",specialty:"Pulmonology",avatar:"PR",available:true,patients:43,rating:4.8,phone:"+91 99001 10054",email:"prasad.r@medvault.in",qualifications:"MBBS, MD, DM (Pulmonology)",experience:17,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D055",name:"Dr. Shobha Iyer",specialty:"Pulmonology",avatar:"SI",available:true,patients:36,rating:4.7,phone:"+91 99001 10055",email:"shobha.i@medvault.in",qualifications:"MBBS, DM (Pulmonology), Fellowship (Interventional Bronchoscopy)",experience:13,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D056",name:"Dr. Dinesh Kumar",specialty:"Pulmonology",avatar:"DK",available:false,patients:31,rating:4.5,phone:"+91 99001 10056",email:"dinesh.k@medvault.in",qualifications:"MBBS, DM (Pulmonology)",experience:10,schedule:{mon:"Off",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D057",name:"Dr. Ananya Pillai",specialty:"Pulmonology",avatar:"AP",available:true,patients:48,rating:4.8,phone:"+91 99001 10057",email:"ananya.p@medvault.in",qualifications:"MBBS, MD, DM (Pulmonology)",experience:18,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"Off",thu:"8:30-16:30",fri:"8:30-16:30",sat:"Off",sun:"Off"}},
  {id:"D058",name:"Dr. Ravi Shankar",specialty:"Pulmonology",avatar:"RvSh",available:true,patients:55,rating:4.9,phone:"+91 99001 10058",email:"ravi.sh@medvault.in",qualifications:"MBBS, DM (Pulmonology), FCCP",experience:23,schedule:{mon:"8:00-14:00",tue:"8:00-14:00",wed:"8:00-14:00",thu:"8:00-14:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D059",name:"Dr. Poornima Nair",specialty:"Pulmonology",avatar:"PnN",available:true,patients:39,rating:4.7,phone:"+91 99001 10059",email:"poornima.n@medvault.in",qualifications:"MBBS, MD (Pulmonology), DNB",experience:12,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-15:00",sat:"Off",sun:"Off"}},
  {id:"D060",name:"Dr. Satish Mehta",specialty:"Pulmonology",avatar:"StM",available:false,patients:27,rating:4.4,phone:"+91 99001 10060",email:"satish.m@medvault.in",qualifications:"MBBS, DM (Pulmonology)",experience:8,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"10:00-18:00",thu:"Off",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D061",name:"Dr. Jyothi Reddy",specialty:"Pulmonology",avatar:"JR",available:true,patients:42,rating:4.8,phone:"+91 99001 10061",email:"jyothi.r@medvault.in",qualifications:"MBBS, MD, DM (Pulmonology)",experience:15,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D062",name:"Dr. Venkatesan P.",specialty:"Pulmonology",avatar:"VP",available:true,patients:35,rating:4.6,phone:"+91 99001 10062",email:"venkatesan.p@medvault.in",qualifications:"MBBS, DM (Pulmonology), DNB",experience:13,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  // ── Dermatology ───────────────────────────────────────────────────────────
  {id:"D007",name:"Dr. Nandini Bose",specialty:"Dermatology",avatar:"NB",available:true,patients:52,rating:4.8,phone:"+91 99001 10007",email:"nandini.b@medvault.in",qualifications:"MBBS, MD (Dermatology)",experience:9,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"10:00-18:00",thu:"10:00-18:00",fri:"10:00-16:00",sat:"Off",sun:"Off"}},
  {id:"D063",name:"Dr. Priya Khanna",specialty:"Dermatology",avatar:"PK",available:true,patients:61,rating:4.9,phone:"+91 99001 10063",email:"priya.kh@medvault.in",qualifications:"MBBS, MD (Dermatology), DVD",experience:18,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-15:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D064",name:"Dr. Rohit Sharma",specialty:"Dermatology",avatar:"RoS",available:true,patients:45,rating:4.8,phone:"+91 99001 10064",email:"rohit.sh@medvault.in",qualifications:"MBBS, MD (Dermatology), Fellowship (Cosmetic Dermatology)",experience:14,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"Off",thu:"10:00-18:00",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D065",name:"Dr. Meenakshi Iyer",specialty:"Dermatology",avatar:"MI",available:false,patients:32,rating:4.6,phone:"+91 99001 10065",email:"meenakshi.i@medvault.in",qualifications:"MBBS, MD (Dermatology)",experience:10,schedule:{mon:"Off",tue:"10:00-18:00",wed:"10:00-18:00",thu:"10:00-18:00",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D066",name:"Dr. Saurabh Jain",specialty:"Dermatology",avatar:"SaJ",available:true,patients:38,rating:4.7,phone:"+91 99001 10066",email:"saurabh.j@medvault.in",qualifications:"MBBS, MD (Dermatology), Fellowship (Trichology)",experience:11,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"Off",sun:"Off"}},
  {id:"D067",name:"Dr. Lavanya Reddy",specialty:"Dermatology",avatar:"LR",available:true,patients:52,rating:4.8,phone:"+91 99001 10067",email:"lavanya.r@medvault.in",qualifications:"MBBS, MD (Dermatology), FAAD",experience:16,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-13:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D068",name:"Dr. Harshad Patel",specialty:"Dermatology",avatar:"HP",available:true,patients:29,rating:4.5,phone:"+91 99001 10068",email:"harshad.p@medvault.in",qualifications:"MBBS, MD (Dermatology)",experience:7,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"10:00-18:00",thu:"10:00-18:00",fri:"10:00-16:00",sat:"Off",sun:"Off"}},
  {id:"D069",name:"Dr. Nalini Menon",specialty:"Dermatology",avatar:"NlM",available:false,patients:44,rating:4.7,phone:"+91 99001 10069",email:"nalini.m@medvault.in",qualifications:"MBBS, MD (Dermatology), DVD",experience:15,schedule:{mon:"9:00-17:00",tue:"Off",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D070",name:"Dr. Sameer Khan",specialty:"Dermatology",avatar:"SaK",available:true,patients:37,rating:4.8,phone:"+91 99001 10070",email:"sameer.k@medvault.in",qualifications:"MBBS, MD (Dermatology), Fellowship (Laser Dermatology)",experience:12,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"Off",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D071",name:"Dr. Vandana Sharma",specialty:"Dermatology",avatar:"VS",available:true,patients:49,rating:4.9,phone:"+91 99001 10071",email:"vandana.s@medvault.in",qualifications:"MBBS, MD (Dermatology), PhD (Immunodermatology)",experience:20,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"8:30-16:30",thu:"8:30-16:30",fri:"8:30-14:30",sat:"Off",sun:"Off"}},
  // ── Neurology ─────────────────────────────────────────────────────────────
  {id:"D008",name:"Dr. Arjun Desai",specialty:"Neurology",avatar:"AD",available:true,patients:30,rating:4.7,phone:"+91 99001 10008",email:"arjun.d@medvault.in",qualifications:"MBBS, DM (Neurology)",experience:16,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D072",name:"Dr. Krishnamurthy B.",specialty:"Neurology",avatar:"KB",available:true,patients:48,rating:4.9,phone:"+91 99001 10072",email:"krishna.b@medvault.in",qualifications:"MBBS, MD, DM (Neurology), FAAN",experience:24,schedule:{mon:"8:00-14:00",tue:"8:00-14:00",wed:"8:00-14:00",thu:"8:00-14:00",fri:"8:00-14:00",sat:"Off",sun:"Off"}},
  {id:"D073",name:"Dr. Sindhu Rajan",specialty:"Neurology",avatar:"SiR",available:true,patients:36,rating:4.7,phone:"+91 99001 10073",email:"sindhu.r@medvault.in",qualifications:"MBBS, DM (Neurology), Fellowship (Epileptology)",experience:13,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D074",name:"Dr. Mahesh Gupta",specialty:"Neurology",avatar:"MhG",available:false,patients:31,rating:4.5,phone:"+91 99001 10074",email:"mahesh.g@medvault.in",qualifications:"MBBS, DM (Neurology)",experience:10,schedule:{mon:"Off",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D075",name:"Dr. Padma Iyer",specialty:"Neurology",avatar:"PI",available:true,patients:42,rating:4.8,phone:"+91 99001 10075",email:"padma.i@medvault.in",qualifications:"MBBS, MD, DM (Neurology)",experience:17,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"Off",thu:"9:00-17:00",fri:"9:00-17:00",sat:"9:00-13:00",sun:"Off"}},
  {id:"D076",name:"Dr. Zafar Ali",specialty:"Neurology",avatar:"ZA",available:true,patients:55,rating:4.9,phone:"+91 99001 10076",email:"zafar.a@medvault.in",qualifications:"MBBS, DM (Neurology), Fellowship (Stroke Medicine)",experience:21,schedule:{mon:"8:00-16:00",tue:"8:00-16:00",wed:"8:00-16:00",thu:"8:00-16:00",fri:"8:00-16:00",sat:"Off",sun:"Off"}},
  {id:"D077",name:"Dr. Sushma Nair",specialty:"Neurology",avatar:"SuN",available:true,patients:38,rating:4.7,phone:"+91 99001 10077",email:"sushma.n@medvault.in",qualifications:"MBBS, DM (Neurology), DNB",experience:14,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-15:00",sat:"Off",sun:"Off"}},
  {id:"D078",name:"Dr. Aditya Kulkarni",specialty:"Neurology",avatar:"AKl",available:false,patients:29,rating:4.5,phone:"+91 99001 10078",email:"aditya.kl@medvault.in",qualifications:"MBBS, DM (Neurology)",experience:9,schedule:{mon:"10:00-18:00",tue:"10:00-18:00",wed:"10:00-18:00",thu:"Off",fri:"10:00-18:00",sat:"10:00-14:00",sun:"Off"}},
  {id:"D079",name:"Dr. Rajashree Bose",specialty:"Neurology",avatar:"RjB",available:true,patients:44,rating:4.8,phone:"+91 99001 10079",email:"rajashree.b@medvault.in",qualifications:"MBBS, MD, DM (Neurology), Fellowship (Movement Disorders)",experience:19,schedule:{mon:"8:30-16:30",tue:"8:30-16:30",wed:"8:30-16:30",thu:"8:30-16:30",fri:"8:30-14:00",sat:"Off",sun:"Off"}},
  {id:"D080",name:"Dr. Tarun Malhotra",specialty:"Neurology",avatar:"TM",available:true,patients:33,rating:4.6,phone:"+91 99001 10080",email:"tarun.m@medvault.in",qualifications:"MBBS, DM (Neurology), DNB",experience:11,schedule:{mon:"9:00-17:00",tue:"9:00-17:00",wed:"9:00-17:00",thu:"9:00-17:00",fri:"9:00-17:00",sat:"Off",sun:"Off"}},
];

const APPOINTMENTS=[
  {id:"AP001",patientId:"P001",patientName:"Aarav Sharma",doctorId:"D002",doctorName:"Dr. Rajesh Kumar",date:"2026-04-07",time:"09:00",endTime:"09:30",type:"Follow-up",status:"confirmed",notes:"BP monitoring review",department:"Cardiology",room:"C-204",priority:"normal"},
  {id:"AP002",patientId:"P002",patientName:"Meera Patel",doctorId:"D003",doctorName:"Dr. Priya Menon",date:"2026-04-07",time:"10:30",endTime:"11:00",type:"Consultation",status:"confirmed",notes:"HbA1c results discussion",department:"Endocrinology",room:"E-108",priority:"normal"},
  {id:"AP003",patientId:"P003",patientName:"Rohan Gupta",doctorId:"D006",doctorName:"Dr. Vikram Rao",date:"2026-04-07",time:"11:00",endTime:"11:45",type:"Emergency",status:"in-progress",notes:"Acute asthma exacerbation",department:"Pulmonology",room:"ER-3",priority:"urgent"},
  {id:"AP004",patientId:"P006",patientName:"Fatima Khan",doctorId:"D005",doctorName:"Dr. Fatima Sheikh",date:"2026-04-07",time:"14:00",endTime:"14:45",type:"Follow-up",status:"pending",notes:"Dialysis schedule review",department:"Nephrology",room:"N-302",priority:"high"},
  {id:"AP005",patientId:"P008",patientName:"Priya Joshi",doctorId:"D001",doctorName:"Dr. Sarah Chen",date:"2026-04-08",time:"09:30",endTime:"10:00",type:"Check-up",status:"confirmed",notes:"Thyroid panel review",department:"General Medicine",room:"G-101",priority:"normal"},
  {id:"AP006",patientId:"P005",patientName:"Kabir Singh",doctorId:"D001",doctorName:"Dr. Sarah Chen",date:"2026-04-08",time:"11:00",endTime:"11:30",type:"Check-up",status:"pending",notes:"Annual physical",department:"General Medicine",room:"G-102",priority:"low"},
  {id:"AP007",patientId:"P004",patientName:"Ananya Reddy",doctorId:"D004",doctorName:"Dr. Anil Kapoor",date:"2026-04-09",time:"10:00",endTime:"10:45",type:"Follow-up",status:"pending",notes:"Joint pain assessment",department:"Orthopedics",room:"O-205",priority:"normal"},
  {id:"AP008",patientId:"P009",patientName:"Siddharth Rao",doctorId:"D002",doctorName:"Dr. Rajesh Kumar",date:"2026-04-07",time:"15:30",endTime:"16:15",type:"Emergency",status:"in-progress",notes:"Chest pain evaluation, ECG ordered",department:"Cardiology",room:"ER-1",priority:"urgent"},
  {id:"AP009",patientId:"P011",patientName:"Vikram Malhotra",doctorId:"D002",doctorName:"Dr. Rajesh Kumar",date:"2026-04-10",time:"09:00",endTime:"09:30",type:"Follow-up",status:"pending",notes:"Arrhythmia medication review",department:"Cardiology",room:"C-204",priority:"high"},
  {id:"AP010",patientId:"P010",patientName:"Divya Menon",doctorId:"D001",doctorName:"Dr. Sarah Chen",date:"2026-04-10",time:"14:00",endTime:"14:30",type:"Consultation",status:"pending",notes:"Anemia workup",department:"General Medicine",room:"G-101",priority:"normal"},
  {id:"AP011",patientId:"P012",patientName:"Lakshmi Iyer",doctorId:"D004",doctorName:"Dr. Anil Kapoor",date:"2026-04-11",time:"10:30",endTime:"11:00",type:"Follow-up",status:"pending",notes:"DEXA scan results",department:"Orthopedics",room:"O-205",priority:"normal"},
  {id:"AP012",patientId:"P007",patientName:"Arjun Nair",doctorId:"D008",doctorName:"Dr. Arjun Desai",date:"2026-04-11",time:"14:00",endTime:"14:45",type:"Consultation",status:"pending",notes:"Chronic migraine management",department:"Neurology",room:"NR-401",priority:"normal"},
];

const RECORDS=[
  {id:"R001",patientId:"P001",date:"2026-03-28",doctor:"Dr. Rajesh Kumar",diagnosis:"Essential Hypertension",prescription:"Amlodipine 5mg daily",notes:"BP stable at 130/85. Continue current medication. Review in 2 weeks. Low sodium diet advised.",type:"Consultation",icd:"I10"},
  {id:"R002",patientId:"P002",date:"2026-04-01",doctor:"Dr. Priya Menon",diagnosis:"Type 2 Diabetes Mellitus",prescription:"Metformin 500mg twice daily",notes:"HbA1c at 7.2%. Dietary adjustments recommended. Consider increasing dose if no improvement.",type:"Lab Review",icd:"E11.9"},
  {id:"R003",patientId:"P003",date:"2026-04-05",doctor:"Dr. Vikram Rao",diagnosis:"Acute Asthma Exacerbation",prescription:"Salbutamol inhaler PRN, Prednisolone 40mg x5 days",notes:"Severe episode. Nebulized in ER. Peak flow improved to 75%. Follow up in 48 hours.",type:"Emergency",icd:"J45.41"},
  {id:"R004",patientId:"P006",date:"2026-04-06",doctor:"Dr. Fatima Sheikh",diagnosis:"Chronic Kidney Disease Stage 3",prescription:"Losartan 50mg, Sodium bicarbonate 650mg",notes:"eGFR 42. Scheduling dialysis evaluation. Restrict protein intake to 0.8g/kg/day.",type:"Follow-up",icd:"N18.3"},
  {id:"R005",patientId:"P009",date:"2026-04-07",doctor:"Dr. Rajesh Kumar",diagnosis:"Unstable Angina",prescription:"Aspirin 325mg, Nitroglycerin SL PRN, Atorvastatin 40mg",notes:"ECG shows ST depression. Troponin pending. Admitted for observation. Cardiology consult stat.",type:"Emergency",icd:"I20.0"},
  {id:"R006",patientId:"P011",date:"2026-04-02",doctor:"Dr. Rajesh Kumar",diagnosis:"Atrial Fibrillation",prescription:"Metoprolol 50mg, Apixaban 5mg BID",notes:"24h Holter shows paroxysmal AF. Rate controlled. CHADS2 score = 2. Anticoagulation started.",type:"Follow-up",icd:"I48.0"},
  {id:"R007",patientId:"P010",date:"2026-03-30",doctor:"Dr. Sarah Chen",diagnosis:"Iron Deficiency Anemia",prescription:"Ferrous sulfate 325mg TID, Vitamin C 500mg",notes:"Hgb 9.2. Ferritin 8. Stool occult blood negative. GI referral if no improvement in 8 weeks.",type:"Consultation",icd:"D50.9"},
  {id:"R008",patientId:"P012",date:"2026-03-25",doctor:"Dr. Anil Kapoor",diagnosis:"Postmenopausal Osteoporosis",prescription:"Alendronate 70mg weekly, Calcium 1200mg, Vitamin D3 2000 IU",notes:"DEXA T-score -2.8 lumbar. Fall risk assessment done. Physical therapy referral.",type:"Follow-up",icd:"M81.0"},
];

const LAB_RESULTS=[
  {id:"L001",patientId:"P001",date:"2026-03-28",test:"Lipid Panel",results:{totalChol:220,ldl:140,hdl:45,triglycerides:180},unit:"mg/dL",status:"abnormal",orderedBy:"Dr. Rajesh Kumar",notes:"Elevated LDL. Consider statin therapy."},
  {id:"L002",patientId:"P002",date:"2026-04-01",test:"HbA1c",results:{value:7.2},unit:"%",status:"borderline",orderedBy:"Dr. Priya Menon",notes:"Target <7%. Adjust metformin."},
  {id:"L003",patientId:"P003",date:"2026-04-05",test:"Peak Flow",results:{value:320,predicted:450,percentage:71},unit:"L/min",status:"abnormal",orderedBy:"Dr. Vikram Rao",notes:"Moderate obstruction. Improved post-nebulization."},
  {id:"L004",patientId:"P006",date:"2026-04-06",test:"Renal Panel",results:{creatinine:2.1,bun:38,egfr:42,potassium:5.2},unit:"various",status:"critical",orderedBy:"Dr. Fatima Sheikh",notes:"Declining renal function. Hyperkalemia watch."},
  {id:"L005",patientId:"P009",date:"2026-04-07",test:"Cardiac Markers",results:{troponinI:0.08,ckMb:12,bnp:450},unit:"various",status:"critical",orderedBy:"Dr. Rajesh Kumar",notes:"Elevated troponin. Rule out MI."},
  {id:"L006",patientId:"P010",date:"2026-03-30",test:"CBC",results:{hgb:9.2,hct:28,wbc:6.8,platelets:250,mcv:72,ferritin:8},unit:"various",status:"abnormal",orderedBy:"Dr. Sarah Chen",notes:"Microcytic anemia. Iron studies confirm deficiency."},
  {id:"L007",patientId:"P008",date:"2026-04-04",test:"Thyroid Panel",results:{tsh:6.8,t3:80,t4:4.5},unit:"various",status:"abnormal",orderedBy:"Dr. Sarah Chen",notes:"Subclinical hypothyroidism. Monitor."},
  {id:"L008",patientId:"P005",date:"2026-04-03",test:"CBC",results:{hgb:15.1,hct:45,wbc:7.2,platelets:280},unit:"various",status:"normal",orderedBy:"Dr. Sarah Chen",notes:"All values within normal limits."},
];

const PRESCRIPTIONS=[
  {id:"RX001",patientId:"P001",patientName:"Aarav Sharma",medication:"Amlodipine",dosage:"5mg",frequency:"Once daily",route:"Oral",startDate:"2026-03-28",endDate:"2026-06-28",refills:2,status:"active",prescribedBy:"Dr. Rajesh Kumar",pharmacy:"MedPlus, MG Road",notes:"Take in morning. Monitor BP daily."},
  {id:"RX002",patientId:"P002",patientName:"Meera Patel",medication:"Metformin",dosage:"500mg",frequency:"Twice daily",route:"Oral",startDate:"2026-04-01",endDate:"2026-10-01",refills:3,status:"active",prescribedBy:"Dr. Priya Menon",pharmacy:"Apollo Pharmacy",notes:"Take with meals. Monitor blood sugar."},
  {id:"RX003",patientId:"P003",patientName:"Rohan Gupta",medication:"Prednisolone",dosage:"40mg",frequency:"Once daily",route:"Oral",startDate:"2026-04-05",endDate:"2026-04-10",refills:0,status:"active",prescribedBy:"Dr. Vikram Rao",pharmacy:"MedPlus, CP",notes:"5-day course. Taper not needed."},
  {id:"RX004",patientId:"P003",patientName:"Rohan Gupta",medication:"Salbutamol Inhaler",dosage:"100mcg",frequency:"PRN",route:"Inhalation",startDate:"2026-04-05",endDate:"2027-04-05",refills:5,status:"active",prescribedBy:"Dr. Vikram Rao",pharmacy:"MedPlus, CP",notes:"2 puffs as needed for shortness of breath."},
  {id:"RX005",patientId:"P006",patientName:"Fatima Khan",medication:"Losartan",dosage:"50mg",frequency:"Once daily",route:"Oral",startDate:"2026-04-06",endDate:"2026-10-06",refills:3,status:"active",prescribedBy:"Dr. Fatima Sheikh",pharmacy:"Apollo, Marine Drive",notes:"Monitor potassium levels."},
  {id:"RX006",patientId:"P009",patientName:"Siddharth Rao",medication:"Aspirin",dosage:"325mg",frequency:"Once daily",route:"Oral",startDate:"2026-04-07",endDate:"2027-04-07",refills:6,status:"active",prescribedBy:"Dr. Rajesh Kumar",pharmacy:"MedPlus, Banjara Hills",notes:"Do not crush. Take with food."},
  {id:"RX007",patientId:"P011",patientName:"Vikram Malhotra",medication:"Metoprolol",dosage:"50mg",frequency:"Twice daily",route:"Oral",startDate:"2026-04-02",endDate:"2026-10-02",refills:3,status:"active",prescribedBy:"Dr. Rajesh Kumar",pharmacy:"Apollo, Sector 17",notes:"Monitor heart rate. Do not stop abruptly."},
  {id:"RX008",patientId:"P007",patientName:"Arjun Nair",medication:"Sumatriptan",dosage:"50mg",frequency:"PRN",route:"Oral",startDate:"2025-12-15",endDate:"2026-06-15",refills:2,status:"expired",prescribedBy:"Dr. Arjun Desai",pharmacy:"MedPlus, Kochi",notes:"Max 2 doses in 24h."},
];

const BILLING=[
  {id:"INV001",patientId:"P001",patientName:"Aarav Sharma",date:"2026-03-28",items:[{desc:"Consultation — Cardiology",amt:1500},{desc:"Lipid Panel",amt:800},{desc:"ECG",amt:500}],total:2800,paid:2800,status:"paid",method:"UPI",insuranceClaim:null},
  {id:"INV002",patientId:"P002",patientName:"Meera Patel",date:"2026-04-01",items:[{desc:"Consultation — Endocrinology",amt:1800},{desc:"HbA1c Test",amt:600}],total:2400,paid:2400,status:"paid",method:"Card",insuranceClaim:"CLM-2024-0421"},
  {id:"INV003",patientId:"P003",patientName:"Rohan Gupta",date:"2026-04-05",items:[{desc:"ER Visit",amt:5000},{desc:"Nebulization x3",amt:1500},{desc:"Peak Flow Test",amt:400},{desc:"Medications",amt:1200}],total:8100,paid:5000,status:"partial",method:"Cash",insuranceClaim:"CLM-2024-0520"},
  {id:"INV004",patientId:"P006",patientName:"Fatima Khan",date:"2026-04-06",items:[{desc:"Consultation — Nephrology",amt:2000},{desc:"Renal Panel",amt:1200},{desc:"Ultrasound KUB",amt:2500}],total:5700,paid:0,status:"pending",method:null,insuranceClaim:"CLM-2024-0618"},
  {id:"INV005",patientId:"P009",patientName:"Siddharth Rao",date:"2026-04-07",items:[{desc:"ER Visit — Cardiac",amt:8000},{desc:"ECG",amt:500},{desc:"Cardiac Markers",amt:2000},{desc:"Chest X-Ray",amt:800},{desc:"Admission Deposit",amt:10000}],total:21300,paid:10000,status:"partial",method:"Card",insuranceClaim:"CLM-2024-0701"},
  {id:"INV006",patientId:"P010",patientName:"Divya Menon",date:"2026-03-30",items:[{desc:"Consultation — General",amt:1000},{desc:"CBC",amt:500},{desc:"Iron Studies",amt:900}],total:2400,paid:2400,status:"paid",method:"UPI",insuranceClaim:null},
];

const MESSAGES=[
  {id:"M001",from:"Dr. Rajesh Kumar",fromId:"D002",to:"Dr. Sarah Chen",toId:"D001",subject:"Re: Siddharth Rao — Urgent",body:"Sarah, troponin elevated at 0.08. ECG shows ST depression in V4-V6. Admitting to CCU. Please review his medication list for interactions. Need your sign-off on the admit orders.",date:"2026-04-07T15:45",read:false,priority:"urgent",thread:"T001"},
  {id:"M002",from:"Dr. Fatima Sheikh",fromId:"D005",to:"Dr. Sarah Chen",toId:"D001",subject:"Fatima Khan — Dialysis Planning",body:"Hi Sarah, Fatima's eGFR has dropped to 42. We need to start planning for dialysis access. Can we schedule a multidisciplinary meeting this week? Her potassium is also trending up.",date:"2026-04-06T14:20",read:false,priority:"high",thread:"T002"},
  {id:"M003",from:"Lab Department",fromId:"LAB",to:"Dr. Sarah Chen",toId:"D001",subject:"Critical Lab Alert — P009",body:"CRITICAL VALUE: Troponin I = 0.08 ng/mL for patient Siddharth Rao (P009). Physician notification required. Please acknowledge.",date:"2026-04-07T15:30",read:true,priority:"critical",thread:"T003"},
  {id:"M004",from:"Nursing Station 3",fromId:"NS3",to:"Dr. Sarah Chen",toId:"D001",subject:"Bed Request — ICU",body:"Dr. Chen, we have a bed request for ICU bed 4 for patient Siddharth Rao. Current occupancy is at 85%. Please confirm transfer from ER.",date:"2026-04-07T16:00",read:false,priority:"high",thread:"T004"},
  {id:"M005",from:"Dr. Priya Menon",fromId:"D003",to:"Dr. Sarah Chen",toId:"D001",subject:"Meera Patel Follow-up",body:"Hi Sarah, just wanted to loop you in — Meera's HbA1c came back at 7.2%. I've increased her metformin and recommended dietary changes. She may need an endo referral if numbers don't improve by next quarter.",date:"2026-04-02T09:15",read:true,priority:"normal",thread:"T005"},
  {id:"M006",from:"Admin Office",fromId:"ADMIN",to:"Dr. Sarah Chen",toId:"D001",subject:"Monthly Staff Meeting — April",body:"Reminder: Monthly staff meeting is scheduled for April 14, 2026 at 2:00 PM in Conference Room A. Agenda includes Q1 review, new EMR module training, and policy updates.",date:"2026-04-05T08:00",read:true,priority:"low",thread:"T006"},
];

const BEDS=[
  {id:"B001",number:"ICU-1",ward:"ICU",floor:2,status:"occupied",patientId:"P009",patientName:"Siddharth Rao",admitDate:"2026-04-07",doctor:"Dr. Rajesh Kumar",notes:"Cardiac monitoring"},
  {id:"B002",number:"ICU-2",ward:"ICU",floor:2,status:"occupied",patientId:"P003",patientName:"Rohan Gupta",admitDate:"2026-04-05",doctor:"Dr. Vikram Rao",notes:"Respiratory distress"},
  {id:"B003",number:"ICU-3",ward:"ICU",floor:2,status:"available",patientId:null,patientName:null,admitDate:null,doctor:null,notes:null},
  {id:"B004",number:"ICU-4",ward:"ICU",floor:2,status:"maintenance",patientId:null,patientName:null,admitDate:null,doctor:null,notes:"Equipment calibration"},
  {id:"B005",number:"GW-101",ward:"General",floor:1,status:"occupied",patientId:"P006",patientName:"Fatima Khan",admitDate:"2026-04-06",doctor:"Dr. Fatima Sheikh",notes:"Renal observation"},
  {id:"B006",number:"GW-102",ward:"General",floor:1,status:"available",patientId:null,patientName:null,admitDate:null,doctor:null,notes:null},
  {id:"B007",number:"GW-103",ward:"General",floor:1,status:"available",patientId:null,patientName:null,admitDate:null,doctor:null,notes:null},
  {id:"B008",number:"GW-104",ward:"General",floor:1,status:"occupied",patientId:"P004",patientName:"Ananya Reddy",admitDate:"2026-04-03",doctor:"Dr. Anil Kapoor",notes:"Post-procedure observation"},
  {id:"B009",number:"PW-201",ward:"Private",floor:3,status:"available",patientId:null,patientName:null,admitDate:null,doctor:null,notes:null},
  {id:"B010",number:"PW-202",ward:"Private",floor:3,status:"occupied",patientId:"P011",patientName:"Vikram Malhotra",admitDate:"2026-04-06",doctor:"Dr. Rajesh Kumar",notes:"Cardiac monitoring — Holter study"},
  {id:"B011",number:"PW-203",ward:"Private",floor:3,status:"available",patientId:null,patientName:null,admitDate:null,doctor:null,notes:null},
  {id:"B012",number:"PW-204",ward:"Private",floor:3,status:"reserved",patientId:null,patientName:null,admitDate:null,doctor:null,notes:"Reserved for post-surgical patient"},
];

const DEPARTMENTS=[
  {id:"DEP01",name:"General Medicine",head:"Dr. Sarah Chen",doctors:2,beds:12,patients:45,floor:"1st",ext:"1001"},
  {id:"DEP02",name:"Cardiology",head:"Dr. Rajesh Kumar",doctors:3,beds:8,patients:38,floor:"2nd",ext:"2001"},
  {id:"DEP03",name:"Endocrinology",head:"Dr. Priya Menon",doctors:2,beds:4,patients:32,floor:"1st",ext:"1002"},
  {id:"DEP04",name:"Orthopedics",head:"Dr. Anil Kapoor",doctors:3,beds:10,patients:41,floor:"3rd",ext:"3001"},
  {id:"DEP05",name:"Nephrology",head:"Dr. Fatima Sheikh",doctors:2,beds:6,patients:28,floor:"2nd",ext:"2002"},
  {id:"DEP06",name:"Pulmonology",head:"Dr. Vikram Rao",doctors:2,beds:6,patients:35,floor:"2nd",ext:"2003"},
  {id:"DEP07",name:"Dermatology",head:"Dr. Nandini Bose",doctors:2,beds:2,patients:52,floor:"1st",ext:"1003"},
  {id:"DEP08",name:"Neurology",head:"Dr. Arjun Desai",doctors:2,beds:8,patients:30,floor:"4th",ext:"4001"},
  {id:"DEP09",name:"Emergency",head:"Dr. Sarah Chen",doctors:4,beds:6,patients:0,floor:"Ground",ext:"9999"},
  {id:"DEP10",name:"ICU",head:"Dr. Rajesh Kumar",doctors:3,beds:4,patients:2,floor:"2nd",ext:"2099"},
];

const INVENTORY=[
  {id:"INV01",name:"Surgical Gloves (Box)",category:"Supplies",stock:450,minStock:100,unit:"boxes",cost:350,supplier:"MedSupply India",lastOrdered:"2026-03-15",expiryDate:"2027-06-01"},
  {id:"INV02",name:"Syringes 5ml (Pack/100)",category:"Supplies",stock:82,minStock:50,unit:"packs",cost:420,supplier:"BD Medical",lastOrdered:"2026-03-20",expiryDate:"2028-01-01"},
  {id:"INV03",name:"Paracetamol 500mg",category:"Medication",stock:2000,minStock:500,unit:"tablets",cost:2,supplier:"Cipla",lastOrdered:"2026-04-01",expiryDate:"2027-12-01"},
  {id:"INV04",name:"Amoxicillin 250mg",category:"Medication",stock:800,minStock:200,unit:"capsules",cost:5,supplier:"Sun Pharma",lastOrdered:"2026-03-25",expiryDate:"2027-09-01"},
  {id:"INV05",name:"Normal Saline 500ml",category:"IV Fluids",stock:35,minStock:50,unit:"bags",cost:85,supplier:"B Braun",lastOrdered:"2026-03-28",expiryDate:"2027-03-01"},
  {id:"INV06",name:"ECG Electrodes (Pack/50)",category:"Equipment",stock:24,minStock:10,unit:"packs",cost:280,supplier:"3M Healthcare",lastOrdered:"2026-04-02",expiryDate:"2028-06-01"},
  {id:"INV07",name:"Metformin 500mg",category:"Medication",stock:1500,minStock:300,unit:"tablets",cost:3,supplier:"USV Pharma",lastOrdered:"2026-04-01",expiryDate:"2027-11-01"},
  {id:"INV08",name:"Oxygen Cylinder (Type D)",category:"Equipment",stock:8,minStock:5,unit:"cylinders",cost:4500,supplier:"Linde India",lastOrdered:"2026-03-30",expiryDate:null},
  {id:"INV09",name:"Nebulizer Masks (Adult)",category:"Equipment",stock:15,minStock:20,unit:"pieces",cost:180,supplier:"Philips Healthcare",lastOrdered:"2026-03-18",expiryDate:null},
  {id:"INV10",name:"Insulin Pen Needles",category:"Supplies",stock:42,minStock:60,unit:"boxes",cost:650,supplier:"Novo Nordisk",lastOrdered:"2026-03-22",expiryDate:"2027-08-01"},
];

const AUDIT_LOG=[
  {id:"AU01",timestamp:"2026-04-07T16:00:00",user:"Dr. Sarah Chen",action:"Viewed Patient Record",target:"P009 — Siddharth Rao",ip:"192.168.1.45"},
  {id:"AU02",timestamp:"2026-04-07T15:45:00",user:"Dr. Rajesh Kumar",action:"Admitted Patient",target:"P009 — Siddharth Rao → ICU-1",ip:"192.168.1.22"},
  {id:"AU03",timestamp:"2026-04-07T15:30:00",user:"Lab System",action:"Critical Lab Alert",target:"L005 — Troponin I = 0.08",ip:"10.0.0.5"},
  {id:"AU04",timestamp:"2026-04-06T14:00:00",user:"Dr. Fatima Sheikh",action:"Updated Prescription",target:"RX005 — Losartan for P006",ip:"192.168.1.33"},
  {id:"AU05",timestamp:"2026-04-06T10:00:00",user:"Admin",action:"Bed Status Changed",target:"B004 — ICU-4 → Maintenance",ip:"192.168.1.10"},
];

// REST API simulation
const wait=(ms)=>new Promise(r=>setTimeout(r,ms));
const API={
  patients:{getAll:async()=>{await wait(200);return[...PATIENTS]},create:async(d)=>{await wait(300);return{...d,id:`P${String(PATIENTS.length+1).padStart(3,'0')}`}}},
  appointments:{getAll:async()=>{await wait(200);return[...APPOINTMENTS]},book:async(d)=>{await wait(500);const ap={...d,status:'confirmed',createdAt:new Date().toISOString()};APPOINTMENTS.push(ap);return ap}},
  doctors:{getAll:async()=>{await wait(150);return[...DOCTORS]}},
  records:{getAll:async()=>{await wait(200);return[...RECORDS]}},
  labs:{getAll:async()=>{await wait(200);return[...LAB_RESULTS]}},
  prescriptions:{getAll:async()=>{await wait(200);return[...PRESCRIPTIONS]}},
  billing:{getAll:async()=>{await wait(200);return[...BILLING]}},
  messages:{getAll:async()=>{await wait(150);return[...MESSAGES]}},
  beds:{getAll:async()=>{await wait(150);return[...BEDS]}},
  departments:{getAll:async()=>{await wait(100);return[...DEPARTMENTS]}},
  inventory:{getAll:async()=>{await wait(200);return[...INVENTORY]}},
  audit:{getAll:async()=>{await wait(150);return[...AUDIT_LOG]}},
  payments:{process:async(d)=>{await wait(700);return{txnId:`TXN${Date.now()}`,amount:d.amount,method:d.method,patientName:d.patientName,status:'success',timestamp:new Date().toISOString()}}},
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §3 — ICON SYSTEM
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const I=({d,sz=20,c="currentColor",...p})=><svg width={sz} height={sz} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>{typeof d==='string'?<path d={d}/>:d}</svg>;
const IC={
  Dashboard:(p)=><I {...p} d={<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>}/>,
  Patients:(p)=><I {...p} d={<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>}/>,
  Calendar:(p)=><I {...p} d={<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>}/>,
  Records:(p)=><I {...p} d={<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>}/>,
  Doctors:(p)=><I {...p} d={<><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></>}/>,
  Bell:(p)=><I {...p} d={<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>}/>,
  Search:(p)=><I {...p} d={<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>}/>,
  Plus:(p)=><I {...p} d={<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>}/>,
  Close:(p)=><I {...p} d={<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>}/>,
  Heart:(p)=><I {...p} d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>,
  Activity:(p)=><I {...p} d="M22 12h-4l-3 9L9 3l-3 9H2"/>,
  TrendUp:(p)=><I {...p} d={<><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>}/>,
  Clock:(p)=><I {...p} d={<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>}/>,
  Check:(p)=><I {...p} d={<><polyline points="20 6 9 17 4 12"/></>}/>,
  Alert:(p)=><I {...p} d={<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>}/>,
  Edit:(p)=><I {...p} d={<><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>}/>,
  Trash:(p)=><I {...p} d={<><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>}/>,
  Eye:(p)=><I {...p} d={<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>}/>,
  Menu:(p)=><I {...p} d={<><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}/>,
  ChevDown:(p)=><I {...p} d={<><polyline points="6 9 12 15 18 9"/></>}/>,
  ChevRight:(p)=><I {...p} d={<><polyline points="9 18 15 12 9 6"/></>}/>,
  Settings:(p)=><I {...p} d={<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>}/>,
  Logout:(p)=><I {...p} d={<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>}/>,
  Pill:(p)=><I {...p} d={<><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z"/><path d="m8.5 8.5 7 7"/></>}/>,
  Flask:(p)=><I {...p} d={<><path d="M9 3h6v7l5 8H4l5-8V3z"/><line x1="8" y1="3" x2="16" y2="3"/></>}/>,
  Dollar:(p)=><I {...p} d={<><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>}/>,
  Mail:(p)=><I {...p} d={<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>}/>,
  Bed:(p)=><I {...p} d={<><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></>}/>,
  Building:(p)=><I {...p} d={<><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></>}/>,
  Package:(p)=><I {...p} d={<><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>}/>,
  Shield:(p)=><I {...p} d={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>}/>,
  BarChart:(p)=><I {...p} d={<><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></>}/>,
  Download:(p)=><I {...p} d={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>}/>,
  Refresh:(p)=><I {...p} d={<><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></>}/>,
  Star:(p)=><I {...p} d={<><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>}/>,
  Send:(p)=><I {...p} d={<><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>}/>,
  Filter:(p)=><I {...p} d={<><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>}/>,
  Map:(p)=><I {...p} d={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>}/>,
  Clipboard:(p)=><I {...p} d={<><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></>}/>,
  FileText:(p)=><I {...p} d={<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></>}/>,
  Zap:(p)=><I {...p} d={<><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>}/>,
  Globe:(p)=><I {...p} d={<><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>}/>,
  Newspaper:(p)=><I {...p} d={<><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/></>}/>,
  Sun:(p)=><I {...p} d={<><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>}/>,
  Moon:(p)=><I {...p} d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>,
  Virus:(p)=><I {...p} d={<><circle cx="12" cy="12" r="5"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></>}/>,
  Pencil:(p)=><I {...p} d={<><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></>}/>,
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §4 — GLOBAL STYLES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
:root{
  --bg0:#060b18;--bg1:#0c1322;--bg2:#131c30;--bg3:#1a2540;--bg4:#21304d;--bg5:#2a3b5c;
  --brd:#1e2d4a;--brd2:#283a5e;
  --t1:#e8edf8;--t2:#9aa8c4;--t3:#6b7a9a;--t4:#4a5875;
  --acc:#00e5ff;--acc2:#00b8d4;--acc-d:rgba(0,229,255,.1);--acc-g:rgba(0,229,255,.25);
  --grn:#00e676;--grn-d:rgba(0,230,118,.1);
  --red:#ff5252;--red-d:rgba(255,82,82,.1);
  --ylw:#ffab00;--ylw-d:rgba(255,171,0,.1);
  --pur:#b388ff;--pur-d:rgba(179,136,255,.1);
  --pnk:#ff80ab;--org:#ff9100;--blu:#448aff;
  --ff:'Outfit',sans-serif;--fm:'JetBrains Mono',monospace;
  --r:10px;--r2:14px;--r3:18px;
  --sh:0 4px 20px rgba(0,0,0,.35);--sh2:0 8px 32px rgba(0,0,0,.45);
  --tr:.18s cubic-bezier(.4,0,.2,1);
}
*{margin:0;padding:0;box-sizing:border-box;}
::-webkit-scrollbar{width:5px;height:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:var(--brd);border-radius:3px}

.app{font-family:var(--ff);background:var(--bg0);color:var(--t1);min-height:100vh;display:flex;overflow:hidden}

/* Sidebar */
.sb{width:250px;min-width:250px;background:var(--bg1);border-right:1px solid var(--brd);display:flex;flex-direction:column;height:100vh;position:sticky;top:0;z-index:50;transition:transform .3s ease}
.sb-brand{padding:20px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--brd)}
.sb-logo{width:38px;height:38px;background:linear-gradient(135deg,var(--acc),var(--acc2));border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:800;color:var(--bg0);box-shadow:0 3px 12px rgba(0,229,255,.3)}
.sb-brand h2{font-size:15px;font-weight:700;background:linear-gradient(135deg,var(--acc),#67e8f9);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.sb-brand span{font-size:9px;color:var(--t4);letter-spacing:2px;text-transform:uppercase;display:block}
.sb-nav{flex:1;padding:12px 8px;overflow-y:auto}
.sb-sec{font-size:9px;font-weight:700;color:var(--t4);letter-spacing:2px;text-transform:uppercase;padding:14px 14px 6px}
.sb-item{display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:var(--r);cursor:pointer;transition:all var(--tr);color:var(--t3);font-size:13px;font-weight:500;border:none;background:none;width:100%;text-align:left;margin-bottom:1px;position:relative}
.sb-item:hover{background:var(--bg3);color:var(--t1)}
.sb-item.on{background:var(--acc-d);color:var(--acc);box-shadow:inset 3px 0 0 var(--acc)}
.sb-item .bdg{margin-left:auto;font-size:10px;font-weight:700;background:var(--red);color:#fff;padding:1px 6px;border-radius:8px;min-width:18px;text-align:center}
.sb-item .bdg.warn{background:var(--ylw);color:var(--bg0)}
.sb-foot{padding:12px;border-top:1px solid var(--brd)}
.sb-user{display:flex;align-items:center;gap:10px;padding:8px;border-radius:var(--r);cursor:pointer}
.sb-user:hover{background:var(--bg3)}
.av{border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;flex-shrink:0}
.av-sm{width:32px;height:32px;font-size:11px}
.av-md{width:40px;height:40px;font-size:14px}
.av-lg{width:64px;height:64px;font-size:22px}
.av-xl{width:80px;height:80px;font-size:28px}

/* Main */
.main{flex:1;display:flex;flex-direction:column;height:100vh;overflow:hidden}
.top{height:60px;border-bottom:1px solid var(--brd);display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:var(--bg1);position:sticky;top:0;z-index:40}
.top-l{display:flex;align-items:center;gap:14px}
.top-t{font-size:18px;font-weight:700;letter-spacing:-.3px}
.top-r{display:flex;align-items:center;gap:6px}
.mob-btn{background:none;border:none;color:var(--t3);cursor:pointer;padding:6px;border-radius:var(--r);display:none}
.srch{position:relative;display:flex;align-items:center}
.srch input{background:var(--bg2);border:1px solid var(--brd);color:var(--t1);padding:7px 10px 7px 32px;border-radius:var(--r);font-size:12px;width:220px;transition:all var(--tr);font-family:var(--ff)}
.srch input:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-d);width:280px}
.srch input::placeholder{color:var(--t4)}
.srch svg{position:absolute;left:9px;color:var(--t4)}
.top-btn{background:none;border:1px solid var(--brd);color:var(--t3);padding:7px;border-radius:var(--r);cursor:pointer;transition:all var(--tr);position:relative}
.top-btn:hover{background:var(--bg3);color:var(--t1);border-color:var(--acc)}
.ndot{position:absolute;top:3px;right:3px;width:7px;height:7px;background:var(--red);border-radius:50%;border:2px solid var(--bg1)}

.page{flex:1;overflow-y:auto;padding:24px}

/* Stats */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}
.scard{background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r2);padding:18px;transition:all var(--tr);position:relative;overflow:hidden}
.scard::after{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--acc),transparent);opacity:0;transition:opacity var(--tr)}
.scard:hover{transform:translateY(-2px);box-shadow:var(--sh);border-color:var(--brd2)}
.scard:hover::after{opacity:1}
.scard-h{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px}
.scard-ic{width:38px;height:38px;border-radius:9px;display:flex;align-items:center;justify-content:center}
.scard-ic.cy{background:var(--acc-d);color:var(--acc)}.scard-ic.gn{background:var(--grn-d);color:var(--grn)}
.scard-ic.yl{background:var(--ylw-d);color:var(--ylw)}.scard-ic.pr{background:var(--pur-d);color:var(--pur)}
.scard-ic.rd{background:var(--red-d);color:var(--red)}.scard-ic.bl{background:rgba(68,138,255,.1);color:var(--blu)}
.trend{font-size:11px;font-weight:600;display:flex;align-items:center;gap:3px;padding:2px 6px;border-radius:5px}
.trend.up{color:var(--grn);background:var(--grn-d)}.trend.dn{color:var(--red);background:var(--red-d)}
.sval{font-size:28px;font-weight:700;letter-spacing:-1px;font-family:var(--fm)}
.slab{font-size:12px;color:var(--t4);margin-top:2px}

/* Grid */
.cgrid{display:grid;grid-template-columns:1fr 360px;gap:20px}
.cgrid.full{grid-template-columns:1fr}

/* Panel */
.pnl{background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r2);overflow:hidden}
.pnl-h{padding:16px 20px;border-bottom:1px solid var(--brd);display:flex;justify-content:space-between;align-items:center}
.pnl-t{font-size:14px;font-weight:600;display:flex;align-items:center;gap:8px}
.pnl-b{padding:0}.pnl-b.pad{padding:20px}

/* Table */
.dtbl{width:100%;border-collapse:collapse}
.dtbl th{text-align:left;font-size:10px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:1px;padding:12px 16px;border-bottom:1px solid var(--brd);background:var(--bg3)}
.dtbl td{padding:12px 16px;border-bottom:1px solid var(--brd);font-size:12.5px;vertical-align:middle}
.dtbl tr{transition:background var(--tr)}.dtbl tbody tr:hover{background:var(--bg3)}.dtbl tbody tr:last-child td{border-bottom:none}
.dtbl-wrap{overflow-x:auto}

/* Badge */
.bst{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:5px;font-size:11px;font-weight:600}
.bst .dt{width:5px;height:5px;border-radius:50%}
.bst-active,.bst-confirmed,.bst-paid,.bst-normal{background:var(--grn-d);color:var(--grn)}.bst-active .dt,.bst-confirmed .dt,.bst-paid .dt,.bst-normal .dt{background:var(--grn)}
.bst-critical,.bst-emergency,.bst-urgent,.bst-abnormal,.bst-expired{background:var(--red-d);color:var(--red)}.bst-critical .dt,.bst-emergency .dt,.bst-urgent .dt,.bst-abnormal .dt,.bst-expired .dt{background:var(--red);animation:pdot 2s infinite}
.bst-inactive,.bst-pending,.bst-partial,.bst-borderline,.bst-reserved,.bst-low{background:var(--ylw-d);color:var(--ylw)}.bst-inactive .dt,.bst-pending .dt,.bst-partial .dt,.bst-borderline .dt,.bst-reserved .dt,.bst-low .dt{background:var(--ylw)}
.bst-in-progress,.bst-high{background:var(--acc-d);color:var(--acc)}.bst-in-progress .dt,.bst-high .dt{background:var(--acc);animation:pdot 1.5s infinite}
.bst-completed,.bst-available{background:var(--pur-d);color:var(--pur)}.bst-completed .dt,.bst-available .dt{background:var(--pur)}
.bst-occupied{background:rgba(68,138,255,.1);color:var(--blu)}.bst-occupied .dt{background:var(--blu)}
.bst-maintenance{background:rgba(255,128,171,.1);color:var(--pnk)}.bst-maintenance .dt{background:var(--pnk)}
@keyframes pdot{0%,100%{opacity:1}50%{opacity:.35}}

/* Buttons */
.btn{display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:var(--r);font-size:12px;font-weight:600;cursor:pointer;border:1px solid transparent;transition:all var(--tr);font-family:var(--ff);white-space:nowrap}
.btn-p{background:linear-gradient(135deg,var(--acc),var(--acc2));color:var(--bg0);box-shadow:0 2px 8px rgba(0,229,255,.2)}
.btn-p:hover{transform:translateY(-1px);box-shadow:0 4px 14px rgba(0,229,255,.3)}
.btn-s{background:var(--bg3);color:var(--t1);border-color:var(--brd)}.btn-s:hover{border-color:var(--acc);background:var(--bg4)}
.btn-d{background:var(--red-d);color:var(--red);border-color:rgba(255,82,82,.25)}.btn-d:hover{background:var(--red);color:#fff}
.btn-g{background:transparent;color:var(--t3);border:none}.btn-g:hover{color:var(--t1);background:var(--bg3)}
.btn-sm{padding:5px 10px;font-size:11px}.btn-ic{padding:7px}
.abtns{display:flex;gap:3px}

/* Modal */
.mov{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);z-index:100;display:flex;align-items:center;justify-content:center;animation:fi .15s ease}
.mod{background:var(--bg2);border:1px solid var(--brd2);border-radius:var(--r3);width:92%;max-width:600px;max-height:88vh;overflow-y:auto;box-shadow:var(--sh2);animation:su .2s ease}
.mod-h{padding:18px 22px;border-bottom:1px solid var(--brd);display:flex;justify-content:space-between;align-items:center}
.mod-h h3{font-size:16px;font-weight:700}
.mod-b{padding:22px}.mod-f{padding:14px 22px;border-top:1px solid var(--brd);display:flex;justify-content:flex-end;gap:8px}
@keyframes fi{from{opacity:0}to{opacity:1}}
@keyframes su{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}

/* Form */
.fg{margin-bottom:16px}.fl{display:block;font-size:11px;font-weight:600;color:var(--t3);margin-bottom:5px;text-transform:uppercase;letter-spacing:.5px}
.fi,.fsel,.fta{width:100%;background:var(--bg1);border:1px solid var(--brd);color:var(--t1);padding:9px 12px;border-radius:var(--r);font-size:13px;font-family:var(--ff);transition:all var(--tr)}
.fi:focus,.fsel:focus,.fta:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-d)}
.fta{min-height:70px;resize:vertical}.fsel{appearance:none;cursor:pointer}
.fr{display:grid;grid-template-columns:1fr 1fr;gap:14px}

/* Appt items */
.aitem{display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid var(--brd);transition:background var(--tr);cursor:pointer}
.aitem:hover{background:var(--bg3)}.aitem:last-child{border-bottom:none}
.atm{font-family:var(--fm);font-size:12px;font-weight:700;color:var(--acc);min-width:50px}
.ainf{flex:1}.ainf-n{font-size:13px;font-weight:600}.ainf-m{font-size:11px;color:var(--t4);margin-top:1px}

/* Tabs */
.tabs{display:flex;gap:0;border-bottom:1px solid var(--brd);padding:0 18px}
.tab{background:none;border:none;color:var(--t4);padding:11px 16px;font-size:12px;font-weight:600;cursor:pointer;position:relative;font-family:var(--ff);transition:color var(--tr)}
.tab.on{color:var(--acc)}.tab.on::after{content:'';position:absolute;bottom:-1px;left:0;right:0;height:2px;background:var(--acc);border-radius:2px 2px 0 0}
.tab:hover{color:var(--t1)}

/* Vitals */
.vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;padding:18px}
.vcard{background:var(--bg3);border-radius:var(--r);padding:12px;text-align:center}
.vlab{font-size:10px;color:var(--t4);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px}
.vval{font-size:18px;font-weight:700;font-family:var(--fm)}

/* Toast */
.tcon{position:fixed;bottom:20px;right:20px;z-index:200;display:flex;flex-direction:column-reverse;gap:6px}
.tst{background:var(--bg3);border:1px solid var(--brd2);border-radius:var(--r);padding:12px 16px;display:flex;align-items:center;gap:10px;min-width:300px;box-shadow:var(--sh2);animation:tsin .3s ease}
.tst.success{border-left:3px solid var(--grn)}.tst.error{border-left:3px solid var(--red)}.tst.info{border-left:3px solid var(--acc)}.tst.warn{border-left:3px solid var(--ylw)}
.tst-m{flex:1;font-size:12px;font-weight:500}.tst-c{background:none;border:none;color:var(--t4);cursor:pointer;padding:3px}
@keyframes tsin{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}

/* Priority pill */
.ppill{font-size:10px;font-weight:700;padding:2px 6px;border-radius:4px;text-transform:uppercase;letter-spacing:.5px}
.ppill-urgent{background:var(--red-d);color:var(--red)}.ppill-high{background:var(--ylw-d);color:var(--ylw)}.ppill-normal{background:var(--acc-d);color:var(--acc)}.ppill-low{background:var(--pur-d);color:var(--pur)}

/* Bed grid */
.bed-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:10px;padding:18px}
.bed-card{border:1px solid var(--brd);border-radius:var(--r);padding:14px;text-align:center;transition:all var(--tr);cursor:pointer;position:relative}
.bed-card:hover{border-color:var(--brd2);transform:translateY(-1px)}
.bed-card.occ{background:rgba(68,138,255,.05);border-color:rgba(68,138,255,.2)}
.bed-card.avail{background:var(--grn-d);border-color:rgba(0,230,118,.2)}
.bed-card.maint{background:rgba(255,128,171,.05);border-color:rgba(255,128,171,.2)}
.bed-card.resv{background:var(--ylw-d);border-color:rgba(255,171,0,.2)}
.bed-num{font-family:var(--fm);font-size:16px;font-weight:700;margin-bottom:4px}
.bed-pt{font-size:11px;font-weight:600;margin-top:6px}.bed-doc{font-size:10px;color:var(--t4)}

/* Msg list */
.msg-item{display:flex;gap:12px;padding:14px 18px;border-bottom:1px solid var(--brd);cursor:pointer;transition:background var(--tr)}
.msg-item:hover{background:var(--bg3)}.msg-item.unread{background:rgba(0,229,255,.03);border-left:3px solid var(--acc)}
.msg-from{font-size:13px;font-weight:600}.msg-subj{font-size:12px;color:var(--t2);margin-top:2px}
.msg-date{font-size:10px;color:var(--t4);font-family:var(--fm);white-space:nowrap}
.msg-body{font-size:13px;line-height:1.6;color:var(--t2);padding:20px;white-space:pre-wrap}

/* Inventory */
.stock-low{color:var(--red);font-weight:700}.stock-ok{color:var(--grn)}.stock-warn{color:var(--ylw);font-weight:600}

/* Loading */
.ldg{display:flex;align-items:center;justify-content:center;padding:40px;color:var(--t4);gap:8px}
.spin{width:18px;height:18px;border:2px solid var(--brd);border-top-color:var(--acc);border-radius:50%;animation:sp .7s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}

/* Empty */
.empty{text-align:center;padding:40px 20px;color:var(--t4)}.empty p{font-size:13px;margin-top:8px}

/* Charts custom */
.recharts-cartesian-grid-horizontal line,.recharts-cartesian-grid-vertical line{stroke:var(--brd)!important}
.recharts-text{fill:var(--t4)!important;font-size:10px!important;font-family:var(--fm)!important}

/* ── Responsive Grid Utilities ── */
.rg-2{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px}
.rg-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:20px}
.bk-form-grid{display:grid;grid-template-columns:1fr 320px;gap:20px;align-items:start}
.mob-srch-btn{display:none}

/* ── 1280px: Wide monitors ── */
@media(max-width:1280px){
  .stats{grid-template-columns:repeat(2,1fr)}
  .cgrid{grid-template-columns:1fr}
  .rg-3{grid-template-columns:1fr 1fr}
}

/* ── 1024px: Tablet landscape ── */
@media(max-width:1024px){
  .page{padding:18px}
  .rg-2,.rg-3{grid-template-columns:1fr}
  .bk-form-grid{grid-template-columns:1fr}
  .bk-step>span{font-size:10px}
  .bk-step::after{left:60px;width:calc(100% - 60px)}
}

/* ── 768px: Tablet portrait / large mobile ── */
@media(max-width:768px){
  /* Sidebar: slide in/out */
  .sb{position:fixed;height:100vh;z-index:60;transform:translateX(-250px)}
  .sb.open{transform:translateX(0)}
  .mob-btn{display:block}

  /* Top bar */
  .top{padding:0 14px;position:relative}
  .top-t{font-size:15px}
  .top-r{gap:4px}
  .srch{display:none}
  .srch.mob-open{display:flex;position:fixed;top:54px;left:0;right:0;z-index:45;background:var(--bg1);border-bottom:1px solid var(--brd);padding:10px 16px;box-shadow:var(--sh)}
  .srch.mob-open input{width:100%!important;max-width:100%}
  .mob-srch-btn{display:flex}
  .hide-mob{display:none!important}

  /* Page */
  .page{padding:14px}

  /* Stats: 2 columns on tablet, 1 on phone */
  .stats{grid-template-columns:repeat(2,1fr);gap:10px}
  .sval{font-size:22px}

  /* Grids collapse to single column */
  .cgrid,.rg-2,.rg-3,.bk-form-grid{grid-template-columns:1fr}

  /* Forms */
  .fr{grid-template-columns:1fr}

  /* Vitals */
  .vgrid{grid-template-columns:repeat(3,1fr)}

  /* Beds */
  .bed-grid{grid-template-columns:repeat(2,1fr)}

  /* Tables: horizontal scroll */
  .dtbl-wrap{-webkit-overflow-scrolling:touch}
  .dtbl th,.dtbl td{padding:10px 12px}

  /* Tabs: horizontal scroll, no wrap */
  .tabs{overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:0 10px}
  .tabs::-webkit-scrollbar{display:none}
  .tab{white-space:nowrap;padding:10px 12px}

  /* Panels */
  .pnl-h{flex-wrap:wrap;gap:8px}
  .mod{width:97%;border-radius:var(--r2);max-height:95vh}

  /* Booking */
  .bk-steps{padding:12px 14px;overflow-x:auto;gap:2px}
  .bk-step::after{display:none}
  .bk-step>span{display:none}
  .bk-step.active>span{display:inline}
  .bk-grid{grid-template-columns:repeat(2,1fr);padding:12px;gap:10px}

  /* Appointment items */
  .aitem{padding:10px 14px;gap:10px}
  .ainf-m{font-size:10px}
}

/* ── 480px: Mobile phones ── */
@media(max-width:480px){
  .page{padding:10px}
  .top{padding:0 10px;height:52px}
  .top-t{font-size:13px;letter-spacing:0}
  .srch.mob-open{top:52px}

  /* Stats: 1 column */
  .stats{grid-template-columns:1fr;gap:8px}
  .sval{font-size:20px;letter-spacing:-.5px}
  .scard{padding:14px 12px}
  .scard-ic{width:32px;height:32px}

  /* Vitals: 2 columns */
  .vgrid{grid-template-columns:repeat(2,1fr)}

  /* Beds */
  .bed-grid{grid-template-columns:1fr 1fr}

  /* Booking */
  .bk-grid{grid-template-columns:1fr 1fr;gap:8px;padding:10px}
  .bk-card{padding:16px 10px;font-size:12px}
  .bk-steps{padding:10px}
  .bk-doc-card{gap:10px;padding:12px 14px}
  .bk-slots{gap:6px}
  .bk-slot{padding:6px 10px;font-size:11px}

  /* Panels & tables */
  .pnl-h{padding:12px 14px}
  .pnl-t{font-size:12px}
  .dtbl th{font-size:9px;padding:9px 10px}
  .dtbl td{padding:9px 10px;font-size:11.5px}

  /* Buttons */
  .btn{padding:7px 11px;font-size:11px}
  .abtns{flex-wrap:wrap;gap:4px}

  /* Sidebar brand */
  .sb-brand{padding:16px 14px}
  .sb-brand h2{font-size:14px}

  /* Modals */
  .mod{width:99%;border-radius:var(--r)}
  .mod-b{padding:16px}
  .mod-h{padding:14px 16px}

  /* Avatar sizes on small screens */
  .av-xl{width:60px;height:60px;font-size:20px}
  .av-lg{width:50px;height:50px;font-size:18px}

  /* Toast: full width */
  .tst{min-width:unset;width:calc(100vw - 24px)}
  .tcon{right:12px;bottom:12px}
}

/* ── Booking Flow ──────────────────────────────────────────── */
.bk-steps{display:flex;align-items:center;margin-bottom:26px;background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r2);padding:16px 24px;gap:0}
.bk-step{display:flex;align-items:center;gap:8px;flex:1;position:relative}
.bk-step:not(:last-child)::after{content:'';position:absolute;left:88px;right:0;top:50%;height:1px;background:var(--brd)}
.bk-dot{width:28px;height:28px;border-radius:50%;background:var(--bg4);border:1.5px solid var(--brd2);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--t4);z-index:1;flex-shrink:0;transition:all var(--tr)}
.bk-step.active .bk-dot{background:var(--acc-d);border-color:var(--acc);color:var(--acc)}
.bk-step.done .bk-dot{background:var(--grn-d);border-color:var(--grn);color:var(--grn)}
.bk-step>span{font-size:11px;font-weight:600;color:var(--t4);white-space:nowrap}
.bk-step.active>span{color:var(--acc)}.bk-step.done>span{color:var(--t3)}
.bk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;padding:18px}
.bk-card{background:var(--bg3);border:1.5px solid var(--brd);border-radius:var(--r2);padding:22px 14px;text-align:center;cursor:pointer;transition:all var(--tr)}
.bk-card:hover{border-color:var(--acc);transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,229,255,.1)}
.bk-card.sel{border-color:var(--acc);background:var(--acc-d)}
.bk-doc-card{display:flex;align-items:center;gap:14px;background:var(--bg3);border:1.5px solid var(--brd);border-radius:var(--r2);padding:16px 18px;cursor:pointer;transition:all var(--tr)}
.bk-doc-card:hover:not(.unavail){border-color:var(--acc);background:var(--bg4)}
.bk-doc-card.unavail{opacity:.5;cursor:not-allowed}
.bk-slots{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.bk-slot{background:var(--bg3);border:1.5px solid var(--brd);color:var(--t3);padding:7px 13px;border-radius:var(--r);font-size:12px;font-weight:600;cursor:pointer;transition:all var(--tr);font-family:var(--fm)}
.bk-slot:hover{border-color:var(--acc);color:var(--acc)}.bk-slot.sel{background:var(--acc-d);border-color:var(--acc);color:var(--acc)}
.bk-sum-row{display:flex;justify-content:space-between;align-items:center;padding:7px 0;font-size:12.5px;border-bottom:1px solid var(--brd)}
.bk-sum-row:last-child{border-bottom:none}
.pay-method{display:flex;align-items:center;gap:14px;background:var(--bg3);border:1.5px solid var(--brd);border-radius:var(--r2);padding:14px 16px;cursor:pointer;transition:all var(--tr)}
.pay-method:hover{border-color:var(--brd2);background:var(--bg4)}.pay-method.sel{border-color:var(--acc);background:var(--acc-d)}
.pay-radio{width:16px;height:16px;border-radius:50%;border:2px solid var(--brd2);transition:all var(--tr);flex-shrink:0}
.pay-radio.sel{border-color:var(--acc);background:var(--acc);box-shadow:0 0 0 3px var(--acc-d)}
.bk-success-icon{width:76px;height:76px;border-radius:50%;background:var(--grn-d);border:2px solid var(--grn);display:flex;align-items:center;justify-content:center;margin:0 auto 20px}

/* ── Light mode ──────────────────────────────────────────── */
.app.light{--bg0:#f0f4fc;--bg1:#ffffff;--bg2:#f6f9ff;--bg3:#edf1fa;--bg4:#e3e9f5;--bg5:#d8e0ef;--brd:#dde4f0;--brd2:#c8d2e8;--t1:#0d1629;--t2:#2d3a5e;--t3:#556080;--t4:#8a97b8;--acc:#0077b6;--acc2:#005f99;--acc-d:rgba(0,119,182,.1);--acc-g:rgba(0,119,182,.2);--grn:#00a651;--grn-d:rgba(0,166,81,.1);--red:#d32f2f;--red-d:rgba(211,47,47,.1);--ylw:#f57c00;--ylw-d:rgba(245,124,0,.1);--pur:#7b1fa2;--pur-d:rgba(123,31,162,.1);--sh:0 4px 20px rgba(0,0,0,.1);--sh2:0 8px 32px rgba(0,0,0,.15)}
.app.light .app{background:var(--bg0)}

/* ── Skeleton loader ──────────────────────────────────────── */
.skel{background:var(--bg3);border-radius:var(--r);overflow:hidden;position:relative;flex-shrink:0}
.skel::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent);animation:sk 1.5s infinite}
@keyframes sk{from{transform:translateX(-100%)}to{transform:translateX(100%)}}

/* ── Calendar ─────────────────────────────────────────────── */
.cal-wrap{padding:12px}
.cal-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding:0 4px}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.cal-day-header{font-size:9px;font-weight:700;color:var(--t4);text-align:center;padding:6px 2px;text-transform:uppercase;letter-spacing:.5px}
.cal-cell{min-height:80px;background:var(--bg3);border:1px solid var(--brd);border-radius:var(--r);padding:6px;cursor:pointer;transition:all var(--tr);overflow:hidden}
.cal-cell:hover{border-color:var(--brd2);background:var(--bg4)}
.cal-cell.today{border-color:var(--acc);background:var(--acc-d)}
.cal-cell.empty-cell{background:transparent;border-color:transparent;cursor:default;min-height:80px}
.cal-date{font-size:11px;font-weight:700;color:var(--t3);margin-bottom:3px;font-family:var(--fm)}
.cal-cell.today .cal-date{color:var(--acc)}
.cal-event{font-size:9px;background:var(--pur-d);color:var(--pur);border-radius:3px;padding:2px 5px;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-left:2px solid var(--pur)}
.cal-event.urgent{background:var(--red-d);color:var(--red);border-left-color:var(--red)}
.cal-event.confirmed{background:var(--grn-d);color:var(--grn);border-left-color:var(--grn)}
.cal-more{font-size:9px;color:var(--t4);margin-top:1px}
@media(max-width:768px){.cal-cell{min-height:52px;padding:4px}.cal-event{display:none}.cal-cell.has-evt::after{content:attr(data-n);font-size:9px;background:var(--acc-d);color:var(--acc);padding:1px 4px;border-radius:3px;display:block;text-align:center}}

/* ── News ─────────────────────────────────────────────────── */
.news-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.news-card{background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r2);overflow:hidden;cursor:pointer;transition:all var(--tr);display:flex;flex-direction:column}
.news-card:hover{transform:translateY(-3px);box-shadow:var(--sh);border-color:var(--brd2)}
.news-img{width:100%;height:160px;object-fit:cover;background:var(--bg3);display:block}
.news-img-ph{width:100%;height:160px;background:linear-gradient(135deg,var(--bg3),var(--bg4));display:flex;align-items:center;justify-content:center;color:var(--t4)}
.news-body{padding:14px;flex:1;display:flex;flex-direction:column}
.news-src{font-size:9px;font-weight:700;color:var(--acc);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:6px}
.news-title{font-size:13px;font-weight:600;line-height:1.4;margin-bottom:6px;flex:1}
.news-desc{font-size:11.5px;color:var(--t3);line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:8px}
.news-date{font-size:10px;color:var(--t4);font-family:var(--fm)}
.news-cats{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px}
.news-cat{font-size:9px;background:var(--acc-d);color:var(--acc);border:1px solid var(--acc-g);padding:1px 6px;border-radius:3px;font-weight:600}

/* ── Drug search ──────────────────────────────────────────── */
.drug-result{background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r2);padding:18px;cursor:pointer;transition:all var(--tr)}
.drug-result:hover{border-color:var(--acc);background:var(--bg3)}
.drug-result.sel{border-color:var(--acc);background:var(--acc-d)}
.drug-detail{background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r2);padding:20px}
.drug-section{margin-bottom:16px}
.drug-section h4{font-size:11px;font-weight:700;color:var(--acc);text-transform:uppercase;letter-spacing:1px;margin-bottom:6px}
.drug-section p{font-size:12.5px;color:var(--t2);line-height:1.6}
.drug-tag{display:inline-block;background:var(--acc-d);color:var(--acc);border:1px solid rgba(0,229,255,.15);border-radius:4px;padding:2px 8px;font-size:10px;font-weight:600;margin:2px}

/* ── Global stats ─────────────────────────────────────────── */
.gs-num{font-size:26px;font-weight:800;font-family:var(--fm);letter-spacing:-1px}
.gs-ctry{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--brd);font-size:12px}
.gs-ctry:last-child{border-bottom:none}
.gs-rank{font-size:10px;font-weight:700;color:var(--t4);font-family:var(--fm);width:18px;text-align:right;flex-shrink:0}
.gs-flag{font-size:18px;width:24px;text-align:center;flex-shrink:0}
.gs-bar-wrap{flex:1;height:5px;background:var(--bg4);border-radius:3px;overflow:hidden}
.gs-bar{height:100%;background:var(--red);border-radius:3px;transition:width 1.2s ease}

/* ── Quick search ─────────────────────────────────────────── */
.qs-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);backdrop-filter:blur(4px);z-index:150;display:flex;align-items:flex-start;justify-content:center;padding-top:80px;animation:fi .15s ease}
.qs-box{background:var(--bg2);border:1px solid var(--brd2);border-radius:var(--r3);width:92%;max-width:600px;overflow:hidden;box-shadow:var(--sh2)}
.qs-inp{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid var(--brd)}
.qs-inp input{flex:1;background:none;border:none;color:var(--t1);font-size:15px;font-family:var(--ff);outline:none}
.qs-inp input::placeholder{color:var(--t4)}
.qs-res{max-height:380px;overflow-y:auto}
.qs-lbl{font-size:9px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:1.5px;padding:8px 18px 4px}
.qs-item{display:flex;align-items:center;gap:12px;padding:10px 18px;cursor:pointer;transition:background var(--tr)}
.qs-item:hover,.qs-item:focus{background:var(--bg3);outline:none}
.qs-item-ico{width:32px;height:32px;border-radius:8px;background:var(--bg4);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.qs-info{flex:1}.qs-name{font-size:13px;font-weight:600}.qs-sub{font-size:11px;color:var(--t4);margin-top:1px}
.qs-hint{font-size:11px;color:var(--t4);padding:12px 18px;text-align:center}

/* ── Clock ────────────────────────────────────────────────── */
.top-clock{font-family:var(--fm);font-size:11px;color:var(--t4);padding:5px 10px;background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r);white-space:nowrap}

/* ── Compose ──────────────────────────────────────────────── */
.compose-to{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding:8px 12px;background:var(--bg1);border:1px solid var(--brd);border-radius:var(--r);cursor:text;min-height:40px}
.compose-to input{flex:1;min-width:120px;background:none;border:none;color:var(--t1);font-size:13px;font-family:var(--ff);outline:none}
.compose-chip{display:inline-flex;align-items:center;gap:4px;background:var(--acc-d);color:var(--acc);border:1px solid var(--acc-g);border-radius:4px;padding:2px 8px;font-size:11px;font-weight:600}

@media(max-width:768px){.news-grid{grid-template-columns:1fr}.qs-box{width:97%}.top-clock{display:none}}

/* ── Hospital Map ─────────────────────────────────────────────────────────── */
.map-layout{display:grid;grid-template-columns:1fr 360px;gap:20px}
.map-container{height:460px;width:100%;background:var(--bg3);position:relative}
.map-sidebar{display:flex;flex-direction:column;overflow:hidden;background:var(--bg2);border:1px solid var(--brd);border-radius:var(--r2)}
.map-hospital-card{padding:16px 18px;border-bottom:1px solid var(--brd);background:linear-gradient(135deg,var(--acc-d),transparent)}
.map-place-list{flex:1;overflow-y:auto;max-height:400px}
.map-place-item{padding:12px 16px;border-bottom:1px solid var(--brd);transition:background var(--tr);cursor:default}
.map-place-item:hover{background:var(--bg3)}
.map-place-item:last-child{border-bottom:none}
.map-route-bar{padding:14px 18px;border-top:1px solid var(--brd);background:var(--bg3)}
.map-route-steps{margin-top:12px;max-height:200px;overflow-y:auto;border-radius:8px;background:var(--bg2);border:1px solid var(--brd)}
.map-step{display:flex;gap:10px;padding:9px 14px;border-bottom:1px solid var(--brd);align-items:flex-start}
.map-step:last-child{border-bottom:none}
.map-step-num{font-family:var(--fm);font-size:10px;color:var(--acc);min-width:20px;padding-top:2px}
.map-step-text{font-size:12px;color:var(--t2);flex:1;line-height:1.5}
.map-step-dist{font-family:var(--fm);font-size:11px;color:var(--t4);white-space:nowrap}
.map-pat-addr{max-height:140px;overflow-y:auto}
.map-pat-row{display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.04)}
.map-pat-row:last-child{border-bottom:none}
.map-no-key{padding:48px 24px;text-align:center}
.map-key-hint{background:var(--bg3);border:1px solid var(--brd);border-radius:10px;padding:16px 24px;display:inline-block;text-align:left;margin-bottom:16px}
@media(max-width:1024px){.map-layout{grid-template-columns:1fr}}
`;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §5 — SHARED COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function Badge({s}){const k=s?.toLowerCase().replace(/[\s]/g,'-');return <span className={`bst bst-${k}`}><span className="dt"/>{s}</span>}
function PriorityPill({p}){return <span className={`ppill ppill-${p}`}>{p}</span>}

function Modal({open,onClose,title,children,footer,wide}){
  if(!open)return null;
  return(<div className="mov" onClick={onClose}><div className="mod" onClick={e=>e.stopPropagation()} style={wide?{maxWidth:780}:{}}>
    <div className="mod-h"><h3>{title}</h3><button className="btn btn-g btn-ic" onClick={onClose}><IC.Close sz={16}/></button></div>
    <div className="mod-b">{children}</div>
    {footer&&<div className="mod-f">{footer}</div>}
  </div></div>);
}

function Toasts({list,onDismiss}){
  return(<div className="tcon">{list.map(t=><div key={t.id} className={`tst ${t.type}`}>
    {t.type==='success'?<IC.Check sz={16} c="var(--grn)"/>:t.type==='error'?<IC.Alert sz={16} c="var(--red)"/>:t.type==='warn'?<IC.Alert sz={16} c="var(--ylw)"/>:<IC.Bell sz={16} c="var(--acc)"/>}
    <span className="tst-m">{t.message}</span>
    <button className="tst-c" onClick={()=>onDismiss(t.id)}><IC.Close sz={12}/></button>
  </div>)}</div>);
}

function Empty({icon:Ico,msg}){return <div className="empty">{Ico&&<Ico sz={36} c="var(--t4)"/>}<p>{msg||"No data found"}</p></div>}

const fmtCurrency=(n)=>`₹${n.toLocaleString('en-IN')}`;

const getInitials=(n)=>n.split(' ').map(w=>w[0]).join('').slice(0,2);

function Skel({h=14,w='100%',style={}}){return <div className="skel" style={{height:h,width:w,...style}}/>}


function QuickSearch({open,onClose,go,viewPt}){
  const[q,setQ]=useState('');
  const pts=useSel(s=>s.patients);
  const drs=useSel(s=>s.doctors);
  const aps=useSel(s=>s.appointments);
  useEffect(()=>{if(open)setQ('');},[open]);
  useEffect(()=>{
    const h=(e)=>{if(e.key==='Escape')onClose();};
    document.addEventListener('keydown',h);
    return()=>document.removeEventListener('keydown',h);
  },[onClose]);
  if(!open)return null;
  const lq=q.toLowerCase();
  const fPts=q.length>1?pts.filter(p=>p.name.toLowerCase().includes(lq)||p.id.toLowerCase().includes(lq)).slice(0,4):[];
  const fDrs=q.length>1?drs.filter(d=>d.name.toLowerCase().includes(lq)||d.specialty.toLowerCase().includes(lq)).slice(0,3):[];
  const fAps=q.length>1?aps.filter(a=>a.patientName.toLowerCase().includes(lq)||a.doctorName.toLowerCase().includes(lq)).slice(0,3):[];
  const hasResults=fPts.length||fDrs.length||fAps.length;
  return(<div className="qs-ov" onClick={onClose}>
    <div className="qs-box" onClick={e=>e.stopPropagation()}>
      <div className="qs-inp"><IC.Search sz={16} c="var(--t4)"/><input autoFocus placeholder="Search patients, doctors, appointments..." value={q} onChange={e=>setQ(e.target.value)}/><button className="btn btn-g btn-ic btn-sm" onClick={onClose}><IC.Close sz={14}/></button></div>
      <div className="qs-res">
        {!q&&<div className="qs-hint">Type to search across patients, doctors and appointments</div>}
        {q&&!hasResults&&<div className="qs-hint">No results for "{q}"</div>}
        {fPts.length>0&&<><div className="qs-lbl">Patients</div>{fPts.map(p=><div key={p.id} className="qs-item" onClick={()=>{viewPt(p.id);onClose();}}>
          <div className="qs-item-ico"><IC.Patients sz={16} c="var(--acc)"/></div>
          <div className="qs-info"><div className="qs-name">{p.name}</div><div className="qs-sub">{p.id} · {p.bloodGroup} · {p.status}</div></div>
          <Badge s={p.status}/>
        </div>)}</>}
        {fDrs.length>0&&<><div className="qs-lbl">Doctors</div>{fDrs.map(d=><div key={d.id} className="qs-item" onClick={()=>{go('doctors');onClose();}}>
          <div className="qs-item-ico" style={{background:'linear-gradient(135deg,var(--acc),var(--pur))',borderRadius:8}}><span style={{fontSize:11,fontWeight:700,color:'#fff'}}>{d.avatar}</span></div>
          <div className="qs-info"><div className="qs-name">{d.name}</div><div className="qs-sub">{d.specialty} · {d.experience} yrs</div></div>
          <Badge s={d.available?'available':'occupied'}/>
        </div>)}</>}
        {fAps.length>0&&<><div className="qs-lbl">Appointments</div>{fAps.map(a=><div key={a.id} className="qs-item" onClick={()=>{go('appointments');onClose();}}>
          <div className="qs-item-ico"><IC.Calendar sz={16} c="var(--ylw)"/></div>
          <div className="qs-info"><div className="qs-name">{a.patientName}</div><div className="qs-sub">{a.date} at {a.time} · {a.doctorName}</div></div>
          <Badge s={a.status}/>
        </div>)}</>}
        {!q&&<div style={{padding:'12px 18px',display:'flex',gap:8,flexWrap:'wrap'}}>{['Patients','Doctors','Appointments','Billing','Messages'].map(s=><span key={s} style={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:6,padding:'4px 10px',fontSize:11,cursor:'pointer',color:'var(--t3)'}} onClick={()=>{go(s.toLowerCase());onClose();}}>{s}</span>)}</div>}
      </div>
    </div>
  </div>);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §6 — PAGE: DASHBOARD
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function PageDashboard({go}){
  const pts=useSel(s=>s.patients),ap=useSel(s=>s.appointments),dr=useSel(s=>s.doctors),beds=useSel(s=>s.beds),billing=useSel(s=>s.billing),msgs=useSel(s=>s.messages);
  const todayAp=ap.filter(a=>a.date==="2026-04-07");
  const critPts=pts.filter(p=>p.status==="critical");
  const occBeds=beds.filter(b=>b.status==="occupied").length;
  const totalBeds=beds.length;
  const revenue=billing.reduce((s,b)=>s+b.paid,0);
  const unreadMsgs=msgs.filter(m=>!m.read).length;

  const visitData=[{m:"Oct",v:62},{m:"Nov",v:78},{m:"Dec",v:54},{m:"Jan",v:89},{m:"Feb",v:95},{m:"Mar",v:112},{m:"Apr",v:43}];
  const revenueData=[{m:"Oct",v:185000},{m:"Nov",v:220000},{m:"Dec",v:175000},{m:"Jan",v:265000},{m:"Feb",v:310000},{m:"Mar",v:290000},{m:"Apr",v:142000}];
  const deptData=[{name:"General",value:45,fill:"var(--acc)"},{name:"Cardiology",value:38,fill:"var(--red)"},{name:"Ortho",value:41,fill:"var(--grn)"},{name:"Nephro",value:28,fill:"var(--ylw)"},{name:"Pulmo",value:35,fill:"var(--pur)"},{name:"Neuro",value:30,fill:"var(--pnk)"},{name:"Derm",value:52,fill:"var(--org)"},{name:"Endo",value:32,fill:"var(--blu)"}];

  return(<>
    <div className="stats">
      <div className="scard"><div className="scard-h"><div className="scard-ic cy"><IC.Patients sz={18}/></div><span className="trend up"><IC.TrendUp sz={11}/>12%</span></div><div className="sval">{pts.length}</div><div className="slab">Total Patients</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic gn"><IC.Calendar sz={18}/></div><span className="trend up"><IC.TrendUp sz={11}/>8%</span></div><div className="sval">{todayAp.length}</div><div className="slab">Today's Appointments</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic rd"><IC.Activity sz={18}/></div></div><div className="sval">{critPts.length}</div><div className="slab">Critical Patients</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic bl"><IC.Bed sz={18}/></div></div><div className="sval">{occBeds}/{totalBeds}</div><div className="slab">Beds Occupied</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic yl"><IC.Dollar sz={18}/></div><span className="trend up"><IC.TrendUp sz={11}/>18%</span></div><div className="sval">{fmtCurrency(revenue)}</div><div className="slab">Revenue Collected</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic pr"><IC.Doctors sz={18}/></div></div><div className="sval">{dr.filter(d=>d.available).length}/{dr.length}</div><div className="slab">Doctors Available</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic cy"><IC.Mail sz={18}/></div></div><div className="sval">{unreadMsgs}</div><div className="slab">Unread Messages</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic gn"><IC.Pill sz={18}/></div></div><div className="sval">{useSel(s=>s.prescriptions.filter(p=>p.status==='active').length)}</div><div className="slab">Active Prescriptions</div></div>
    </div>

    <div className="cgrid">
      <div>
        {/* Charts */}
        <div className="pnl" style={{marginBottom:20}}>
          <div className="pnl-h"><span className="pnl-t"><IC.BarChart sz={15} c="var(--acc)"/>Patient Visits & Revenue</span></div>
          <div style={{padding:16,height:260}}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visitData.map((d,i)=>({...d,rev:revenueData[i].v/1000}))}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--brd)"/>
                <XAxis dataKey="m" tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/>
                <YAxis yAxisId="left" tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/>
                <YAxis yAxisId="right" orientation="right" tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/>
                <Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:12,fontFamily:'var(--ff)'}} labelStyle={{color:'var(--t1)'}}/>
                <Area yAxisId="left" type="monotone" dataKey="v" stroke="#00e5ff" fill="rgba(0,229,255,.1)" strokeWidth={2} name="Visits"/>
                <Area yAxisId="right" type="monotone" dataKey="rev" stroke="#b388ff" fill="rgba(179,136,255,.08)" strokeWidth={2} name="Revenue (K)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20,marginBottom:20}}>
          {/* Dept distribution */}
          <div className="pnl">
            <div className="pnl-h"><span className="pnl-t"><IC.Building sz={15} c="var(--pur)"/>Patients by Department</span></div>
            <div style={{padding:16,height:220}}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deptData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--brd)" horizontal={false}/>
                  <XAxis type="number" tick={{fill:'var(--t4)',fontSize:9}} axisLine={{stroke:'var(--brd)'}}/>
                  <YAxis type="category" dataKey="name" tick={{fill:'var(--t3)',fontSize:10}} width={55} axisLine={{stroke:'var(--brd)'}}/>
                  <Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:11}} />
                  <Bar dataKey="value" radius={[0,4,4,0]}>{deptData.map((d,i)=><Cell key={i} fill={d.fill}/>)}</Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bed occupancy */}
          <div className="pnl">
            <div className="pnl-h"><span className="pnl-t"><IC.Bed sz={15} c="var(--blu)"/>Bed Occupancy</span></div>
            <div style={{padding:16,height:220}}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={[
                    {name:'Occupied',value:beds.filter(b=>b.status==='occupied').length,fill:'var(--blu)'},
                    {name:'Available',value:beds.filter(b=>b.status==='available').length,fill:'var(--grn)'},
                    {name:'Reserved',value:beds.filter(b=>b.status==='reserved').length,fill:'var(--ylw)'},
                    {name:'Maintenance',value:beds.filter(b=>b.status==='maintenance').length,fill:'var(--pnk)'},
                  ]} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  </Pie>
                  <Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:11}}/>
                  <Legend wrapperStyle={{fontSize:10,fontFamily:'var(--ff)'}}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Critical */}
        <div className="pnl">
          <div className="pnl-h"><span className="pnl-t"><IC.Alert sz={15} c="var(--red)"/>Critical Patients</span><button className="btn btn-sm btn-s" onClick={()=>go('patients')}>View All</button></div>
          <div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>Patient</th><th>Conditions</th><th>Vitals</th><th>SpO2</th><th>Status</th></tr></thead><tbody>
            {critPts.map(p=><tr key={p.id}><td style={{fontWeight:600}}>{p.name}</td><td style={{fontSize:11}}>{p.conditions.join(", ")}</td>
              <td><span style={{fontFamily:'var(--fm)',fontSize:11,color:parseInt(p.vitals.bp)>140?'var(--red)':'var(--t2)'}}>{p.vitals.bp}</span> <span style={{fontSize:10,color:'var(--t4)'}}>HR {p.vitals.hr}</span></td>
              <td><span style={{fontFamily:'var(--fm)',fontSize:13,fontWeight:700,color:p.vitals.spo2<95?'var(--red)':'var(--grn)'}}>{p.vitals.spo2}%</span></td>
              <td><Badge s={p.status}/></td></tr>)}
          </tbody></table></div></div>
        </div>
      </div>

      <div>
        {/* Today's schedule */}
        <div className="pnl" style={{marginBottom:20}}>
          <div className="pnl-h"><span className="pnl-t"><IC.Clock sz={15} c="var(--acc)"/>Today's Schedule</span><span style={{fontSize:11,color:'var(--t4)',fontFamily:'var(--fm)'}}>Apr 7, 2026</span></div>
          <div className="pnl-b">{todayAp.length===0?<Empty msg="No appointments"/>:todayAp.map(a=><div key={a.id} className="aitem" onClick={()=>go('appointments')}>
            <span className="atm">{a.time}</span>
            <div className="ainf"><div className="ainf-n">{a.patientName}</div><div className="ainf-m">{a.type} · {a.department} · {a.room}</div></div>
            <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:4}}><Badge s={a.status}/><PriorityPill p={a.priority}/></div>
          </div>)}</div>
        </div>

        {/* Medical team */}
        <div className="pnl" style={{marginBottom:20}}>
          <div className="pnl-h"><span className="pnl-t"><IC.Doctors sz={15} c="var(--pur)"/>Medical Team</span></div>
          <div className="pnl-b">{dr.slice(0,6).map(d=><div key={d.id} className="aitem">
            <div className="av av-sm" style={{background:d.available?'linear-gradient(135deg,var(--acc),var(--acc2))':'var(--bg4)'}}>{d.avatar}</div>
            <div className="ainf"><div className="ainf-n">{d.name}</div><div className="ainf-m">{d.specialty} · {d.patients} pts</div></div>
            <Badge s={d.available?'available':'occupied'}/>
          </div>)}</div>
        </div>

        {/* Unread messages */}
        <div className="pnl">
          <div className="pnl-h"><span className="pnl-t"><IC.Mail sz={15} c="var(--ylw)"/>Messages</span><button className="btn btn-sm btn-g" onClick={()=>go('messages')}>View All</button></div>
          <div className="pnl-b">{msgs.filter(m=>!m.read).slice(0,3).map(m=><div key={m.id} className="msg-item unread" onClick={()=>go('messages')}>
            <div className="ainf"><div className="msg-from">{m.from}</div><div className="msg-subj">{m.subject}</div></div>
            <PriorityPill p={m.priority}/>
          </div>)}</div>
        </div>
      </div>
    </div>
  </>);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §7 — PAGE: PATIENTS (with CRUD, detail view, vitals, tabs)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function PagePatients({toast,go,viewPt,selPt}){
  const pts=useSel(s=>s.patients),dis=useDis();
  const recs=useSel(s=>s.records),aps=useSel(s=>s.appointments),labs=useSel(s=>s.labResults),rxs=useSel(s=>s.prescriptions);
  const[search,setSearch]=useState("");const[filt,setFilt]=useState("all");const[showAdd,setShowAdd]=useState(false);
  const[form,setForm]=useState({name:"",age:"",gender:"Male",phone:"",email:"",bloodGroup:"O+",conditions:"",allergies:"",address:"",insurance:""});
  const[tab,setTab]=useState("records");
  const filtered=pts.filter(p=>{const ms=p.name.toLowerCase().includes(search.toLowerCase())||p.id.toLowerCase().includes(search.toLowerCase());const mf=filt==="all"||p.status===filt;return ms&&mf});

  const handleAdd=()=>{
    const np={...form,id:`P${String(pts.length+1).padStart(3,'0')}`,age:parseInt(form.age)||0,conditions:form.conditions?form.conditions.split(",").map(c=>c.trim()):[],allergies:form.allergies?form.allergies.split(",").map(c=>c.trim()):[],status:"active",lastVisit:new Date().toISOString().split('T')[0],registeredDate:new Date().toISOString().split('T')[0],emergencyContact:"",vitals:{bp:"120/80",hr:72,temp:98.6,wt:70,ht:170,spo2:98,rr:14,bmi:24.2},photo:null};
    dis(actions.patients.addPatient(np));setShowAdd(false);setForm({name:"",age:"",gender:"Male",phone:"",email:"",bloodGroup:"O+",conditions:"",allergies:"",address:"",insurance:""});toast("Patient registered successfully","success");
    dis(actions.auditLog.addAudit({id:`AU${Date.now()}`,timestamp:new Date().toISOString(),user:"Dr. Sarah Chen",action:"Registered Patient",target:`${np.id} — ${np.name}`,ip:"192.168.1.45"}));
  };

  // Detail view
  if(selPt){
    const p=pts.find(x=>x.id===selPt);if(!p)return<Empty msg="Patient not found"/>;
    const pRecs=recs.filter(r=>r.patientId===selPt),pAps=aps.filter(a=>a.patientId===selPt),pLabs=labs.filter(l=>l.patientId===selPt),pRx=rxs.filter(r=>r.patientId===selPt);
    return(<div>
      <button className="btn btn-g" onClick={()=>viewPt(null)} style={{marginBottom:14}}>← Back to Patients</button>
      <div className="pnl" style={{marginBottom:20}}>
        <div style={{display:'flex',gap:20,alignItems:'flex-start',padding:22,borderBottom:'1px solid var(--brd)'}}>
          <div className="av av-xl" style={{background:'linear-gradient(135deg,var(--acc),var(--pur))',borderRadius:16}}>{getInitials(p.name)}</div>
          <div style={{flex:1}}>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:6}}><span style={{fontSize:22,fontWeight:700}}>{p.name}</span><Badge s={p.status}/></div>
            <div style={{fontSize:13,color:'var(--t3)',lineHeight:1.8}}>
              {p.age} yrs · {p.gender} · Blood: <strong style={{color:'var(--red)'}}>{p.bloodGroup}</strong> · ID: <span style={{fontFamily:'var(--fm)'}}>{p.id}</span><br/>
              {p.phone} · {p.email}<br/>
              {p.address}<br/>
              Insurance: {p.insurance} · Emergency: {p.emergencyContact}<br/>
              {p.allergies.length>0&&<>Allergies: <span style={{color:'var(--red)',fontWeight:600}}>{p.allergies.join(", ")}</span></>}
            </div>
          </div>
        </div>
        <div className="vgrid">
          {[{l:'Blood Pressure',v:p.vitals.bp,c:parseInt(p.vitals.bp)>140?'var(--red)':'var(--acc)'},{l:'Heart Rate',v:`${p.vitals.hr} bpm`,c:p.vitals.hr>90?'var(--ylw)':'var(--acc)'},
            {l:'SpO2',v:`${p.vitals.spo2}%`,c:p.vitals.spo2<95?'var(--red)':'var(--grn)'},{l:'Temp',v:`${p.vitals.temp}°F`,c:p.vitals.temp>99?'var(--ylw)':'var(--t1)'},
            {l:'Weight',v:`${p.vitals.wt} kg`,c:'var(--t1)'},{l:'Height',v:`${p.vitals.ht} cm`,c:'var(--t1)'},{l:'BMI',v:p.vitals.bmi,c:p.vitals.bmi>30?'var(--red)':p.vitals.bmi>25?'var(--ylw)':'var(--grn)'},
            {l:'Resp Rate',v:`${p.vitals.rr}/min`,c:p.vitals.rr>20?'var(--ylw)':'var(--t1)'}
          ].map((v,i)=><div key={i} className="vcard"><div className="vlab">{v.l}</div><div className="vval" style={{color:v.c}}>{v.v}</div></div>)}
        </div>
      </div>
      <div className="pnl">
        <div className="tabs">
          {["records","appointments","lab results","prescriptions","conditions"].map(t=><button key={t} className={`tab ${tab===t?'on':''}`} onClick={()=>setTab(t)}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>)}
        </div>
        <div className="pnl-b">
          {tab==='records'&&(pRecs.length>0?<div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>Date</th><th>Doctor</th><th>Type</th><th>ICD</th><th>Diagnosis</th><th>Prescription</th></tr></thead><tbody>
            {pRecs.map(r=><tr key={r.id}><td style={{fontFamily:'var(--fm)',fontSize:11}}>{r.date}</td><td>{r.doctor}</td><td><Badge s={r.type}/></td><td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{r.icd}</td><td style={{fontWeight:600}}>{r.diagnosis}</td><td style={{fontSize:11,maxWidth:200,color:'var(--t3)'}}>{r.prescription}</td></tr>)}
          </tbody></table></div>:<Empty icon={IC.Records} msg="No medical records"/>)}
          {tab==='appointments'&&(pAps.length>0?<div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>Date</th><th>Time</th><th>Doctor</th><th>Type</th><th>Room</th><th>Priority</th><th>Status</th></tr></thead><tbody>
            {pAps.map(a=><tr key={a.id}><td style={{fontFamily:'var(--fm)',fontSize:11}}>{a.date}</td><td style={{fontFamily:'var(--fm)',fontWeight:700,color:'var(--acc)'}}>{a.time}</td><td>{a.doctorName}</td><td>{a.type}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{a.room}</td><td><PriorityPill p={a.priority}/></td><td><Badge s={a.status}/></td></tr>)}
          </tbody></table></div>:<Empty icon={IC.Calendar} msg="No appointments"/>)}
          {tab==='lab results'&&(pLabs.length>0?<div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>Date</th><th>Test</th><th>Status</th><th>Ordered By</th><th>Notes</th></tr></thead><tbody>
            {pLabs.map(l=><tr key={l.id}><td style={{fontFamily:'var(--fm)',fontSize:11}}>{l.date}</td><td style={{fontWeight:600}}>{l.test}</td><td><Badge s={l.status}/></td><td>{l.orderedBy}</td><td style={{fontSize:11,color:'var(--t3)',maxWidth:220}}>{l.notes}</td></tr>)}
          </tbody></table></div>:<Empty icon={IC.Flask} msg="No lab results"/>)}
          {tab==='prescriptions'&&(pRx.length>0?<div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>Medication</th><th>Dosage</th><th>Frequency</th><th>Period</th><th>Refills</th><th>Status</th></tr></thead><tbody>
            {pRx.map(r=><tr key={r.id}><td style={{fontWeight:600}}>{r.medication}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{r.dosage}</td><td>{r.frequency}</td><td style={{fontSize:11,color:'var(--t3)'}}>{r.startDate} → {r.endDate}</td><td style={{fontFamily:'var(--fm)',fontWeight:600}}>{r.refills}</td><td><Badge s={r.status}/></td></tr>)}
          </tbody></table></div>:<Empty icon={IC.Pill} msg="No prescriptions"/>)}
          {tab==='conditions'&&(<div style={{padding:22}}>{p.conditions.length>0?<div style={{display:'flex',flexWrap:'wrap',gap:8}}>{p.conditions.map((c,i)=><span key={i} style={{padding:'7px 14px',background:'var(--acc-d)',color:'var(--acc)',borderRadius:8,fontWeight:600,fontSize:12,border:'1px solid rgba(0,229,255,.15)'}}>{c}</span>)}</div>:<Empty msg="No conditions recorded"/>}</div>)}
        </div>
      </div>
    </div>);
  }

  // List view
  return(<>
    <div style={{display:'flex',gap:10,marginBottom:20,flexWrap:'wrap',alignItems:'center'}}>
      <div className="srch" style={{flex:1,minWidth:180}}><IC.Search sz={14}/><input placeholder="Search patients..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
      <select className="fsel" style={{width:130,padding:'7px 10px',fontSize:12}} value={filt} onChange={e=>setFilt(e.target.value)}><option value="all">All Status</option><option value="active">Active</option><option value="critical">Critical</option><option value="inactive">Inactive</option></select>
      <button className="btn btn-p" onClick={()=>setShowAdd(true)}><IC.Plus sz={14}/>Add Patient</button>
    </div>
    <div className="pnl"><div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>ID</th><th>Patient</th><th>Age</th><th>Blood</th><th>Conditions</th><th>SpO2</th><th>Status</th><th>Last Visit</th><th>Actions</th></tr></thead><tbody>
      {filtered.map(p=><tr key={p.id}>
        <td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{p.id}</td>
        <td style={{fontWeight:600,cursor:'pointer'}} onClick={()=>viewPt(p.id)}>{p.name}</td>
        <td>{p.age} / {p.gender.charAt(0)}</td>
        <td><span style={{fontFamily:'var(--fm)',fontWeight:700,color:'var(--red)'}}>{p.bloodGroup}</span></td>
        <td style={{maxWidth:160,fontSize:11}}>{p.conditions.length>0?p.conditions.join(", "):<span style={{color:'var(--t4)'}}>—</span>}</td>
        <td><span style={{fontFamily:'var(--fm)',fontWeight:700,color:p.vitals.spo2<95?'var(--red)':'var(--grn)'}}>{p.vitals.spo2}%</span></td>
        <td><Badge s={p.status}/></td>
        <td style={{fontFamily:'var(--fm)',fontSize:11}}>{p.lastVisit}</td>
        <td><div className="abtns"><button className="btn btn-g btn-sm btn-ic" onClick={()=>viewPt(p.id)}><IC.Eye sz={14}/></button><button className="btn btn-g btn-sm btn-ic" onClick={()=>{dis(actions.patients.deletePatient(p.id));toast(`${p.name} removed`,"info")}}><IC.Trash sz={14} c="var(--red)"/></button></div></td>
      </tr>)}
      {filtered.length===0&&<tr><td colSpan={9}><Empty msg="No patients found"/></td></tr>}
    </tbody></table></div></div></div>

    <Modal open={showAdd} onClose={()=>setShowAdd(false)} title="Register New Patient" footer={<><button className="btn btn-s" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn btn-p" onClick={handleAdd} disabled={!form.name||!form.age}>Register</button></>}>
      <div className="fr"><div className="fg"><label className="fl">Full Name *</label><input className="fi" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Patient name"/></div><div className="fg"><label className="fl">Age *</label><input className="fi" type="number" value={form.age} onChange={e=>setForm({...form,age:e.target.value})}/></div></div>
      <div className="fr"><div className="fg"><label className="fl">Gender</label><select className="fsel" value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})}><option>Male</option><option>Female</option><option>Other</option></select></div><div className="fg"><label className="fl">Blood Group</label><select className="fsel" value={form.bloodGroup} onChange={e=>setForm({...form,bloodGroup:e.target.value})}>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b=><option key={b}>{b}</option>)}</select></div></div>
      <div className="fr"><div className="fg"><label className="fl">Phone</label><input className="fi" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+91 XXXXX XXXXX"/></div><div className="fg"><label className="fl">Email</label><input className="fi" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div></div>
      <div className="fg"><label className="fl">Conditions</label><input className="fi" value={form.conditions} onChange={e=>setForm({...form,conditions:e.target.value})} placeholder="Comma separated"/></div>
      <div className="fg"><label className="fl">Allergies</label><input className="fi" value={form.allergies} onChange={e=>setForm({...form,allergies:e.target.value})} placeholder="Comma separated"/></div>
      <div className="fg"><label className="fl">Address</label><input className="fi" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></div>
      <div className="fg"><label className="fl">Insurance</label><input className="fi" value={form.insurance} onChange={e=>setForm({...form,insurance:e.target.value})}/></div>
    </Modal>
  </>);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §8 — PAGE: APPOINTMENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function PageAppointments({toast}){
  const aps=useSel(s=>s.appointments),pts=useSel(s=>s.patients),drs=useSel(s=>s.doctors),dis=useDis();
  const[showAdd,setShowAdd]=useState(false);const[fDate,setFDate]=useState("all");const[fStatus,setFStatus]=useState("all");
  const[form,setForm]=useState({patientId:"",doctorId:"",date:"2026-04-10",time:"09:00",type:"Check-up",notes:"",priority:"normal",room:""});
  const dates=[...new Set(aps.map(a=>a.date))].sort();
  const filtered=aps.filter(a=>(fDate==="all"||a.date===fDate)&&(fStatus==="all"||a.status===fStatus));

  const handleAdd=()=>{const pt=pts.find(p=>p.id===form.patientId);const dr=drs.find(d=>d.id===form.doctorId);if(!pt||!dr)return;
    const na={id:`AP${String(aps.length+1).padStart(3,'0')}`,patientId:form.patientId,patientName:pt.name,doctorId:form.doctorId,doctorName:dr.name,date:form.date,time:form.time,endTime:"",type:form.type,status:"pending",notes:form.notes,department:dr.specialty,room:form.room||"TBD",priority:form.priority};
    dis(actions.appointments.addAppointment(na));setShowAdd(false);toast("Appointment scheduled","success");
  };

  return(<>
    <div style={{display:'flex',gap:10,marginBottom:20,flexWrap:'wrap',alignItems:'center'}}>
      <select className="fsel" style={{width:150,padding:'7px 10px',fontSize:12}} value={fDate} onChange={e=>setFDate(e.target.value)}><option value="all">All Dates</option>{dates.map(d=><option key={d} value={d}>{d}</option>)}</select>
      <select className="fsel" style={{width:130,padding:'7px 10px',fontSize:12}} value={fStatus} onChange={e=>setFStatus(e.target.value)}><option value="all">All Status</option><option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="in-progress">In Progress</option><option value="completed">Completed</option></select>
      <div style={{flex:1}}/><button className="btn btn-p" onClick={()=>setShowAdd(true)}><IC.Plus sz={14}/>New Appointment</button>
    </div>
    <div className="pnl"><div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>ID</th><th>Patient</th><th>Doctor</th><th>Date/Time</th><th>Type</th><th>Room</th><th>Priority</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      {filtered.map(a=><tr key={a.id}>
        <td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{a.id}</td>
        <td style={{fontWeight:600}}>{a.patientName}</td><td>{a.doctorName}</td>
        <td><span style={{fontFamily:'var(--fm)',fontSize:11}}>{a.date}</span><br/><span style={{fontFamily:'var(--fm)',fontWeight:700,color:'var(--acc)',fontSize:12}}>{a.time}</span></td>
        <td>{a.type}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{a.room}</td>
        <td><PriorityPill p={a.priority}/></td><td><Badge s={a.status}/></td>
        <td><div className="abtns">
          {a.status==='pending'&&<button className="btn btn-sm" style={{background:'var(--grn-d)',color:'var(--grn)',border:'1px solid rgba(0,230,118,.2)'}} onClick={()=>{dis(actions.appointments.updateAppointment({id:a.id,status:'confirmed'}));toast("Confirmed","success")}}><IC.Check sz={12}/></button>}
          {(a.status==='confirmed'||a.status==='in-progress')&&<button className="btn btn-sm" style={{background:'var(--pur-d)',color:'var(--pur)',border:'1px solid rgba(179,136,255,.2)'}} onClick={()=>{dis(actions.appointments.updateAppointment({id:a.id,status:'completed'}));toast("Completed","info")}}>Done</button>}
          <button className="btn btn-g btn-sm btn-ic" onClick={()=>{dis(actions.appointments.deleteAppointment(a.id));toast("Cancelled","error")}}><IC.Trash sz={13} c="var(--red)"/></button>
        </div></td>
      </tr>)}
      {filtered.length===0&&<tr><td colSpan={9}><Empty msg="No appointments"/></td></tr>}
    </tbody></table></div></div></div>

    <Modal open={showAdd} onClose={()=>setShowAdd(false)} title="Schedule Appointment" footer={<><button className="btn btn-s" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn btn-p" onClick={handleAdd} disabled={!form.patientId||!form.doctorId}>Schedule</button></>}>
      <div className="fg"><label className="fl">Patient *</label><select className="fsel" value={form.patientId} onChange={e=>setForm({...form,patientId:e.target.value})}><option value="">Select</option>{pts.map(p=><option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}</select></div>
      <div className="fg"><label className="fl">Doctor *</label><select className="fsel" value={form.doctorId} onChange={e=>setForm({...form,doctorId:e.target.value})}><option value="">Select</option>{drs.map(d=><option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>)}</select></div>
      <div className="fr"><div className="fg"><label className="fl">Date</label><input className="fi" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></div><div className="fg"><label className="fl">Time</label><input className="fi" type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></div></div>
      <div className="fr"><div className="fg"><label className="fl">Type</label><select className="fsel" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>{["Check-up","Consultation","Follow-up","Emergency","Surgery","Lab Work"].map(t=><option key={t}>{t}</option>)}</select></div>
        <div className="fg"><label className="fl">Priority</label><select className="fsel" value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>{["low","normal","high","urgent"].map(p=><option key={p}>{p}</option>)}</select></div></div>
      <div className="fg"><label className="fl">Room</label><input className="fi" value={form.room} onChange={e=>setForm({...form,room:e.target.value})} placeholder="e.g. G-101"/></div>
      <div className="fg"><label className="fl">Notes</label><textarea className="fta" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></div>
    </Modal>
  </>);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §9-14 — REMAINING PAGES (Records, Lab, Rx, Billing, Messages, Beds, Doctors, Inventory, Settings)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function PageRecords({toast}){
  const recs=useSel(s=>s.records),pts=useSel(s=>s.patients),dis=useDis();
  const[search,setSearch]=useState("");const[showAdd,setShowAdd]=useState(false);
  const[form,setForm]=useState({patientId:"",diagnosis:"",prescription:"",notes:"",type:"Consultation",doctor:"Dr. Sarah Chen",icd:""});
  const filtered=recs.filter(r=>{const p=pts.find(x=>x.id===r.patientId);return(p?.name||"").toLowerCase().includes(search.toLowerCase())||r.diagnosis.toLowerCase().includes(search.toLowerCase())});
  const handleAdd=()=>{dis(actions.records.addRecord({id:`R${String(recs.length+1).padStart(3,'0')}`,patientId:form.patientId,date:new Date().toISOString().split('T')[0],...form}));setShowAdd(false);toast("Record added","success")};
  return(<>
    <div style={{display:'flex',gap:10,marginBottom:20,flexWrap:'wrap',alignItems:'center'}}><div className="srch" style={{flex:1,minWidth:180}}><IC.Search sz={14}/><input placeholder="Search records..." value={search} onChange={e=>setSearch(e.target.value)}/></div><button className="btn btn-p" onClick={()=>setShowAdd(true)}><IC.Plus sz={14}/>Add Record</button></div>
    <div className="pnl"><div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>ID</th><th>Patient</th><th>Date</th><th>Doctor</th><th>Type</th><th>ICD</th><th>Diagnosis</th><th>Prescription</th></tr></thead><tbody>
      {filtered.map(r=>{const p=pts.find(x=>x.id===r.patientId);return<tr key={r.id}><td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{r.id}</td><td style={{fontWeight:600}}>{p?.name||r.patientId}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{r.date}</td><td>{r.doctor}</td><td><Badge s={r.type}/></td><td style={{fontFamily:'var(--fm)',fontSize:10,color:'var(--t4)'}}>{r.icd}</td><td style={{fontWeight:600}}>{r.diagnosis}</td><td style={{fontSize:11,maxWidth:200,color:'var(--t3)'}}>{r.prescription}</td></tr>})}
    </tbody></table></div></div></div>
    <Modal open={showAdd} onClose={()=>setShowAdd(false)} title="Add Medical Record" footer={<><button className="btn btn-s" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn btn-p" onClick={handleAdd}>Save</button></>}>
      <div className="fg"><label className="fl">Patient</label><select className="fsel" value={form.patientId} onChange={e=>setForm({...form,patientId:e.target.value})}><option value="">Select</option>{pts.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
      <div className="fr"><div className="fg"><label className="fl">Type</label><select className="fsel" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>{["Consultation","Follow-up","Emergency","Lab Review","Surgery"].map(t=><option key={t}>{t}</option>)}</select></div><div className="fg"><label className="fl">ICD Code</label><input className="fi" value={form.icd} onChange={e=>setForm({...form,icd:e.target.value})} placeholder="e.g. I10"/></div></div>
      <div className="fg"><label className="fl">Diagnosis</label><input className="fi" value={form.diagnosis} onChange={e=>setForm({...form,diagnosis:e.target.value})}/></div>
      <div className="fg"><label className="fl">Prescription</label><textarea className="fta" value={form.prescription} onChange={e=>setForm({...form,prescription:e.target.value})}/></div>
      <div className="fg"><label className="fl">Notes</label><textarea className="fta" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/></div>
    </Modal>
  </>);
}

function PageLab({toast}){
  const labs=useSel(s=>s.labResults),pts=useSel(s=>s.patients);
  return(<div className="pnl"><div className="pnl-h"><span className="pnl-t"><IC.Flask sz={15} c="var(--acc)"/>Laboratory Results</span></div><div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>ID</th><th>Patient</th><th>Date</th><th>Test</th><th>Status</th><th>Ordered By</th><th>Notes</th></tr></thead><tbody>
    {labs.map(l=>{const p=pts.find(x=>x.id===l.patientId);return<tr key={l.id}><td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{l.id}</td><td style={{fontWeight:600}}>{p?.name}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{l.date}</td><td style={{fontWeight:600}}>{l.test}</td><td><Badge s={l.status}/></td><td>{l.orderedBy}</td><td style={{fontSize:11,color:'var(--t3)',maxWidth:250}}>{l.notes}</td></tr>})}
  </tbody></table></div></div></div>);
}

function PagePrescriptions({toast}){
  const rxs=useSel(s=>s.prescriptions);
  return(<div className="pnl"><div className="pnl-h"><span className="pnl-t"><IC.Pill sz={15} c="var(--grn)"/>Prescriptions</span></div><div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>ID</th><th>Patient</th><th>Medication</th><th>Dosage</th><th>Frequency</th><th>Route</th><th>Period</th><th>Refills</th><th>Pharmacy</th><th>Status</th></tr></thead><tbody>
    {rxs.map(r=><tr key={r.id}><td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{r.id}</td><td style={{fontWeight:600}}>{r.patientName}</td><td style={{fontWeight:600}}>{r.medication}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{r.dosage}</td><td>{r.frequency}</td><td>{r.route}</td><td style={{fontSize:11,color:'var(--t3)'}}>{r.startDate} → {r.endDate}</td><td style={{fontFamily:'var(--fm)',fontWeight:700,textAlign:'center'}}>{r.refills}</td><td style={{fontSize:11,color:'var(--t3)'}}>{r.pharmacy}</td><td><Badge s={r.status}/></td></tr>)}
  </tbody></table></div></div></div>);
}

function PageBilling({toast}){
  const bills=useSel(s=>s.billing);
  const totalRev=bills.reduce((s,b)=>s+b.total,0),totalPaid=bills.reduce((s,b)=>s+b.paid,0),outstanding=totalRev-totalPaid;
  return(<>
    <div className="stats" style={{gridTemplateColumns:'repeat(3,1fr)',marginBottom:20}}>
      <div className="scard"><div className="scard-h"><div className="scard-ic gn"><IC.Dollar sz={18}/></div></div><div className="sval">{fmtCurrency(totalRev)}</div><div className="slab">Total Revenue</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic cy"><IC.Check sz={18}/></div></div><div className="sval">{fmtCurrency(totalPaid)}</div><div className="slab">Collected</div></div>
      <div className="scard"><div className="scard-h"><div className="scard-ic rd"><IC.Alert sz={18}/></div></div><div className="sval">{fmtCurrency(outstanding)}</div><div className="slab">Outstanding</div></div>
    </div>
    <div className="pnl"><div className="pnl-h"><span className="pnl-t"><IC.Dollar sz={15} c="var(--ylw)"/>Invoices</span></div><div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>Invoice</th><th>Patient</th><th>Date</th><th>Items</th><th>Total</th><th>Paid</th><th>Balance</th><th>Method</th><th>Insurance</th><th>Status</th></tr></thead><tbody>
      {bills.map(b=><tr key={b.id}><td style={{fontFamily:'var(--fm)',fontSize:11,fontWeight:600}}>{b.id}</td><td style={{fontWeight:600}}>{b.patientName}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{b.date}</td><td style={{fontSize:11}}>{b.items.length} items</td><td style={{fontFamily:'var(--fm)',fontWeight:700}}>{fmtCurrency(b.total)}</td><td style={{fontFamily:'var(--fm)',color:'var(--grn)'}}>{fmtCurrency(b.paid)}</td><td style={{fontFamily:'var(--fm)',color:b.total-b.paid>0?'var(--red)':'var(--grn)',fontWeight:700}}>{fmtCurrency(b.total-b.paid)}</td><td>{b.method||'—'}</td><td style={{fontSize:11,color:'var(--t3)'}}>{b.insuranceClaim||'—'}</td><td><Badge s={b.status}/></td></tr>)}
    </tbody></table></div></div></div>
  </>);
}

function PageMessages({toast}){
  const msgs=useSel(s=>s.messages),dis=useDis();const[sel,setSel]=useState(null);
  const[showCompose,setShowCompose]=useState(false);
  const[compose,setCompose]=useState({to:'',subject:'',body:'',priority:'normal'});
  const selected=msgs.find(m=>m.id===sel);
  const handleSend=()=>{
    if(!compose.to||!compose.subject||!compose.body)return;
    const nm={id:`M${Date.now()}`,from:'Dr. Sarah Chen',fromId:'D001',to:compose.to,toId:'',subject:compose.subject,body:compose.body,date:new Date().toISOString(),read:false,priority:compose.priority,thread:`T${Date.now()}`};
    dis(actions.messages.addMessage(nm));
    setShowCompose(false);setCompose({to:'',subject:'',body:'',priority:'normal'});
    toast('Message sent','success');
  };
  return(<><div className="cgrid"><div>
    <div className="pnl"><div className="pnl-h"><span className="pnl-t"><IC.Mail sz={15} c="var(--acc)"/>Inbox</span><div style={{display:'flex',gap:8,alignItems:'center'}}><span style={{fontSize:11,color:'var(--t4)'}}>{msgs.filter(m=>!m.read).length} unread</span><button className="btn btn-p btn-sm" onClick={()=>setShowCompose(true)}><IC.Pencil sz={12}/>Compose</button></div></div>
      <div className="pnl-b">{msgs.map(m=><div key={m.id} className={`msg-item ${!m.read?'unread':''}`} onClick={()=>{setSel(m.id);if(!m.read)dis(actions.messages.markRead(m.id))}}>
        <div style={{flex:1}}><div className="msg-from">{m.from}</div><div className="msg-subj">{m.subject}</div><div style={{fontSize:10,color:'var(--t4)',fontFamily:'var(--fm)',marginTop:3}}>{m.date.replace('T',' · ')}</div></div>
        <PriorityPill p={m.priority}/>
      </div>)}</div>
    </div>
  </div><div>
    {selected?<div className="pnl"><div className="pnl-h"><span className="pnl-t">{selected.subject}</span><PriorityPill p={selected.priority}/></div>
      <div style={{padding:18,borderBottom:'1px solid var(--brd)',fontSize:12,color:'var(--t3)'}}>From: <strong style={{color:'var(--t1)'}}>{selected.from}</strong> · {selected.date.replace('T',' · ')}</div>
      <div className="msg-body">{selected.body}</div>
      <div style={{padding:18,borderTop:'1px solid var(--brd)',display:'flex',gap:8}}><button className="btn btn-p btn-sm"><IC.Send sz={13}/>Reply</button><button className="btn btn-s btn-sm">Forward</button></div>
    </div>:<div className="pnl"><div className="pnl-b pad"><Empty icon={IC.Mail} msg="Select a message to read"/></div></div>}
  </div></div>
  <Modal open={showCompose} onClose={()=>setShowCompose(false)} title="New Message" footer={<><button className="btn btn-s" onClick={()=>setShowCompose(false)}>Cancel</button><button className="btn btn-p" onClick={handleSend} disabled={!compose.to||!compose.subject||!compose.body}><IC.Send sz={13}/>Send</button></>}>
    <div className="fg"><label className="fl">To</label><input className="fi" value={compose.to} onChange={e=>setCompose(c=>({...c,to:e.target.value}))} placeholder="Recipient name or department"/></div>
    <div className="fg"><label className="fl">Subject</label><input className="fi" value={compose.subject} onChange={e=>setCompose(c=>({...c,subject:e.target.value}))} placeholder="Message subject"/></div>
    <div className="fg"><label className="fl">Priority</label><select className="fsel" value={compose.priority} onChange={e=>setCompose(c=>({...c,priority:e.target.value}))}><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
    <div className="fg"><label className="fl">Message</label><textarea className="fta" style={{minHeight:120}} value={compose.body} onChange={e=>setCompose(c=>({...c,body:e.target.value}))} placeholder="Type your message..."/></div>
  </Modal>
  </>);
}

function PageBeds({toast}){
  const beds=useSel(s=>s.beds);
  const wards=[...new Set(beds.map(b=>b.ward))];
  const[fw,setFw]=useState("all");
  const filtered=beds.filter(b=>fw==="all"||b.ward===fw);
  const occ=beds.filter(b=>b.status==='occupied').length,avail=beds.filter(b=>b.status==='available').length;
  return(<>
    <div className="stats" style={{gridTemplateColumns:'repeat(4,1fr)',marginBottom:20}}>
      <div className="scard"><div className="sval">{beds.length}</div><div className="slab">Total Beds</div></div>
      <div className="scard"><div className="sval" style={{color:'var(--blu)'}}>{occ}</div><div className="slab">Occupied</div></div>
      <div className="scard"><div className="sval" style={{color:'var(--grn)'}}>{avail}</div><div className="slab">Available</div></div>
      <div className="scard"><div className="sval" style={{color:'var(--ylw)'}}>{Math.round(occ/beds.length*100)}%</div><div className="slab">Occupancy Rate</div></div>
    </div>
    <div style={{display:'flex',gap:10,marginBottom:20}}><select className="fsel" style={{width:140,padding:'7px 10px',fontSize:12}} value={fw} onChange={e=>setFw(e.target.value)}><option value="all">All Wards</option>{wards.map(w=><option key={w}>{w}</option>)}</select></div>
    <div className="bed-grid">{filtered.map(b=><div key={b.id} className={`bed-card ${b.status==='occupied'?'occ':b.status==='available'?'avail':b.status==='maintenance'?'maint':'resv'}`}>
      <div className="bed-num">{b.number}</div><Badge s={b.status}/><div style={{fontSize:10,color:'var(--t4)',marginTop:4}}>Floor {b.floor} · {b.ward}</div>
      {b.patientName&&<><div className="bed-pt">{b.patientName}</div><div className="bed-doc">{b.doctor}</div></>}
      {b.notes&&<div style={{fontSize:10,color:'var(--t4)',marginTop:4,fontStyle:'italic'}}>{b.notes}</div>}
    </div>)}</div>
  </>);
}

function PageDoctors(){
  const drs=useSel(s=>s.doctors);
  return(<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16}}>
    {drs.map(d=><div key={d.id} className="pnl"><div className="pnl-b pad" style={{textAlign:'center'}}>
      <div className="av av-lg" style={{margin:'0 auto 14px',background:d.available?'linear-gradient(135deg,var(--acc),var(--acc2))':'var(--bg4)'}}>{d.avatar}</div>
      <h3 style={{fontSize:16,fontWeight:700,marginBottom:2}}>{d.name}</h3>
      <p style={{fontSize:12,color:'var(--t4)',marginBottom:4}}>{d.specialty}</p>
      <p style={{fontSize:11,color:'var(--t4)',marginBottom:10}}>{d.qualifications} · {d.experience} yrs exp</p>
      <div style={{display:'flex',justifyContent:'center',gap:18,marginBottom:12}}>
        <div><div style={{fontSize:18,fontWeight:700,fontFamily:'var(--fm)'}}>{d.patients}</div><div style={{fontSize:10,color:'var(--t4)'}}>Patients</div></div>
        <div><div style={{fontSize:18,fontWeight:700,fontFamily:'var(--fm)',color:'var(--ylw)'}}>★ {d.rating}</div><div style={{fontSize:10,color:'var(--t4)'}}>Rating</div></div>
      </div>
      <Badge s={d.available?'available':'occupied'}/>
      <div style={{marginTop:12,fontSize:11,color:'var(--t4)',lineHeight:1.6}}>{d.email}<br/>{d.phone}</div>
    </div></div>)}
  </div>);
}

function PageInventory({toast}){
  const inv=useSel(s=>s.inventory);
  const lowStock=inv.filter(i=>i.stock<=i.minStock);
  return(<>
    {lowStock.length>0&&<div style={{background:'var(--red-d)',border:'1px solid rgba(255,82,82,.2)',borderRadius:'var(--r2)',padding:14,marginBottom:20,display:'flex',alignItems:'center',gap:10}}><IC.Alert sz={18} c="var(--red)"/><span style={{fontSize:13,fontWeight:600,color:'var(--red)'}}>Low Stock Alert: {lowStock.length} items below minimum</span></div>}
    <div className="pnl"><div className="pnl-h"><span className="pnl-t"><IC.Package sz={15} c="var(--acc)"/>Pharmacy & Inventory</span></div><div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>ID</th><th>Item</th><th>Category</th><th>Stock</th><th>Min</th><th>Unit Cost</th><th>Supplier</th><th>Expiry</th><th>Status</th></tr></thead><tbody>
      {inv.map(i=>{const low=i.stock<=i.minStock;const warn=i.stock<=i.minStock*1.5&&!low;return<tr key={i.id}><td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{i.id}</td><td style={{fontWeight:600}}>{i.name}</td><td>{i.category}</td>
        <td style={{fontFamily:'var(--fm)',fontWeight:700}} className={low?'stock-low':warn?'stock-warn':'stock-ok'}>{i.stock} {i.unit}</td>
        <td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{i.minStock}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{fmtCurrency(i.cost)}</td><td style={{fontSize:11,color:'var(--t3)'}}>{i.supplier}</td><td style={{fontFamily:'var(--fm)',fontSize:11}}>{i.expiryDate||'N/A'}</td>
        <td><Badge s={low?'critical':warn?'borderline':'normal'}/></td></tr>})}
    </tbody></table></div></div></div>
  </>);
}

function PageDepartments(){
  const deps=useSel(s=>s.departments);
  return(<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:16}}>
    {deps.map(d=><div key={d.id} className="pnl"><div className="pnl-b pad">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
        <h3 style={{fontSize:15,fontWeight:700}}>{d.name}</h3>
        <span style={{fontSize:10,fontFamily:'var(--fm)',color:'var(--t4)',background:'var(--bg3)',padding:'2px 6px',borderRadius:4}}>Ext {d.ext}</span>
      </div>
      <p style={{fontSize:12,color:'var(--t3)',marginBottom:14}}>Head: {d.head} · Floor: {d.floor}</p>
      <div style={{display:'flex',gap:16}}>
        <div><div style={{fontSize:20,fontWeight:700,fontFamily:'var(--fm)',color:'var(--acc)'}}>{d.doctors}</div><div style={{fontSize:10,color:'var(--t4)'}}>Doctors</div></div>
        <div><div style={{fontSize:20,fontWeight:700,fontFamily:'var(--fm)',color:'var(--blu)'}}>{d.beds}</div><div style={{fontSize:10,color:'var(--t4)'}}>Beds</div></div>
        <div><div style={{fontSize:20,fontWeight:700,fontFamily:'var(--fm)',color:'var(--grn)'}}>{d.patients}</div><div style={{fontSize:10,color:'var(--t4)'}}>Patients</div></div>
      </div>
    </div></div>)}
  </div>);
}

function PageAudit(){
  const log=useSel(s=>s.auditLog);
  return(<div className="pnl"><div className="pnl-h"><span className="pnl-t"><IC.Shield sz={15} c="var(--ylw)"/>Audit Log</span></div><div className="pnl-b"><div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Target</th><th>IP</th></tr></thead><tbody>
    {log.map(l=><tr key={l.id}><td style={{fontFamily:'var(--fm)',fontSize:11}}>{l.timestamp.replace('T',' ')}</td><td style={{fontWeight:600}}>{l.user}</td><td>{l.action}</td><td style={{fontSize:11,color:'var(--t3)'}}>{l.target}</td><td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t4)'}}>{l.ip}</td></tr>)}
  </tbody></table></div></div></div>);
}

function PageSettings({toast}){
  const user=useSel(s=>s.user);
  return(<div style={{maxWidth:700}}>
    <div className="pnl" style={{marginBottom:20}}>
      <div className="pnl-h"><span className="pnl-t"><IC.Settings sz={15} c="var(--acc)"/>Account Settings</span></div>
      <div className="pnl-b pad">
        <div style={{display:'flex',gap:20,alignItems:'center',marginBottom:24}}>
          <div className="av av-xl" style={{background:'linear-gradient(135deg,var(--acc),var(--pur))',borderRadius:16}}>{user.avatar}</div>
          <div><h3 style={{fontSize:20,fontWeight:700}}>{user.name}</h3><p style={{fontSize:13,color:'var(--t3)'}}>{user.specialty} · {user.role.toUpperCase()}</p><p style={{fontSize:12,color:'var(--t4)',marginTop:4}}>{user.email}</p></div>
        </div>
        <div className="fr"><div className="fg"><label className="fl">Full Name</label><input className="fi" defaultValue={user.name}/></div><div className="fg"><label className="fl">Email</label><input className="fi" defaultValue={user.email}/></div></div>
        <div className="fr"><div className="fg"><label className="fl">Specialty</label><input className="fi" defaultValue={user.specialty}/></div><div className="fg"><label className="fl">Role</label><input className="fi" defaultValue={user.role} disabled style={{opacity:.5}}/></div></div>
        <button className="btn btn-p" style={{marginTop:8}} onClick={()=>toast("Settings saved","success")}>Save Changes</button>
      </div>
    </div>
    <div className="pnl" style={{marginBottom:20}}>
      <div className="pnl-h"><span className="pnl-t"><IC.Shield sz={15} c="var(--red)"/>Security</span></div>
      <div className="pnl-b pad">
        <div className="fg"><label className="fl">Current Password</label><input className="fi" type="password"/></div>
        <div className="fr"><div className="fg"><label className="fl">New Password</label><input className="fi" type="password"/></div><div className="fg"><label className="fl">Confirm Password</label><input className="fi" type="password"/></div></div>
        <button className="btn btn-s" style={{marginTop:4}}>Update Password</button>
      </div>
    </div>
    <div className="pnl">
      <div className="pnl-h"><span className="pnl-t"><IC.Bell sz={15} c="var(--pur)"/>Notifications</span></div>
      <div className="pnl-b pad">
        {["Critical lab alerts","Appointment reminders","New messages","System updates","Billing notifications"].map((n,i)=>
          <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderBottom:i<4?'1px solid var(--brd)':'none'}}>
            <span style={{fontSize:13}}>{n}</span>
            <label style={{position:'relative',width:42,height:22,cursor:'pointer'}}>
              <input type="checkbox" defaultChecked={i<3} style={{display:'none'}}/>
              <span style={{position:'absolute',inset:0,background:i<3?'var(--acc)':'var(--bg4)',borderRadius:11,transition:'background .2s'}}/>
              <span style={{position:'absolute',top:3,left:i<3?23:3,width:16,height:16,background:'#fff',borderRadius:8,transition:'left .2s'}}/>
            </label>
          </div>
        )}
      </div>
    </div>
  </div>);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §15 — MAIN APPLICATION SHELL
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function Shell(){
  const dis=useDis();const user=useSel(s=>s.user);const msgs=useSel(s=>s.messages);
  const theme=useSel(s=>s.theme);
  const[page,setPage]=useState("dashboard");const[sbOpen,setSbOpen]=useState(false);const[toasts,setToasts]=useState([]);
  const[selPt,setSelPt]=useState(null);const[qOpen,setQOpen]=useState(false);
  const[clock,setClock]=useState(()=>new Date());
  useEffect(()=>{const t=setInterval(()=>setClock(new Date()),1000);return()=>clearInterval(t);},[]);
  useEffect(()=>{const h=(e)=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();setQOpen(o=>!o);}};document.addEventListener('keydown',h);return()=>document.removeEventListener('keydown',h);},[]);

  useEffect(()=>{(async()=>{
    dis(actions.loading.setLoading(true));
    const[p,ap,d,r,l,rx,b,m,bd,dp,inv,au]=await Promise.all([API.patients.getAll(),API.appointments.getAll(),API.doctors.getAll(),API.records.getAll(),API.labs.getAll(),API.prescriptions.getAll(),API.billing.getAll(),API.messages.getAll(),API.beds.getAll(),API.departments.getAll(),API.inventory.getAll(),API.audit.getAll()]);
    dis(actions.patients.setPatients(p));dis(actions.appointments.setAppointments(ap));dis(actions.doctors.setDoctors(d));dis(actions.records.setRecords(r));dis(actions.labResults.setLabResults(l));dis(actions.prescriptions.setPrescriptions(rx));dis(actions.billing.setBilling(b));dis(actions.messages.setMessages(m));dis(actions.beds.setBeds(bd));dis(actions.departments.setDepartments(dp));dis(actions.inventory.setInventory(inv));dis(actions.auditLog.setAuditLog(au));
    dis(actions.loading.setLoading(false));
  })()},[dis]);

  const toast=useCallback((msg,type="info")=>{const id=Date.now();setToasts(p=>[...p,{id,message:msg,type}]);setTimeout(()=>setToasts(p=>p.filter(t=>t.id!==id)),4000)},[]);
  const dismissToast=useCallback(id=>setToasts(p=>p.filter(t=>t.id!==id)),[]);
  const go=(pg)=>{setPage(pg);setSelPt(null);setSbOpen(false)};
  const viewPt=(id)=>{setSelPt(id);if(id)setPage('patients')};

  const unread=msgs.filter(m=>!m.read).length;
  const lowStock=useSel(s=>s.inventory.filter(i=>i.stock<=i.minStock).length);

  const nav=[
    {section:"Patient Portal",items:[
      {id:"book-appointment",label:"Book Appointment",icon:IC.Plus},
    ]},
    {section:"Overview",items:[
      {id:"dashboard",label:"Dashboard",icon:IC.Dashboard},
      {id:"analytics",label:"Analytics",icon:IC.BarChart},
    ]},
    {section:"Clinical",items:[
      {id:"patients",label:"Patients",icon:IC.Patients,badge:useSel(s=>s.patients.length)},
      {id:"appointments",label:"Appointments",icon:IC.Calendar,badge:useSel(s=>s.appointments.filter(a=>a.date==="2026-04-07").length)},
      {id:"records",label:"Medical Records",icon:IC.Records},
      {id:"lab",label:"Lab Results",icon:IC.Flask},
      {id:"prescriptions",label:"Prescriptions",icon:IC.Pill},
    ]},
    {section:"Operations",items:[
      {id:"doctors",label:"Medical Team",icon:IC.Doctors},
      {id:"beds",label:"Bed Management",icon:IC.Bed},
      {id:"departments",label:"Departments",icon:IC.Building},
      {id:"inventory",label:"Pharmacy & Inventory",icon:IC.Package,badge:lowStock>0?lowStock:null,badgeWarn:true},
    ]},
    {section:"Finance & Admin",items:[
      {id:"billing",label:"Billing & Invoices",icon:IC.Dollar},
      {id:"messages",label:"Messages",icon:IC.Mail,badge:unread>0?unread:null},
      {id:"audit",label:"Audit Log",icon:IC.Shield},
      {id:"settings",label:"Settings",icon:IC.Settings},
    ]},
    {section:"Health Resources",items:[
      {id:"news",label:"Health News",icon:IC.Newspaper},
      {id:"drugs",label:"Drug Search",icon:IC.Pill},
      {id:"globalstats",label:"Global Statistics",icon:IC.Globe},
      {id:"hospitalmap",label:"Hospital Locator",icon:IC.Map},
    ]},
  ];

  const titles={"book-appointment":"Book Appointment",dashboard:"Dashboard",analytics:"Analytics",patients:selPt?"Patient Details":"Patients",appointments:"Appointments",records:"Medical Records",lab:"Laboratory",prescriptions:"Prescriptions",doctors:"Medical Team",beds:"Bed Management",departments:"Departments",inventory:"Pharmacy & Inventory",billing:"Billing & Invoices",messages:"Messages",audit:"Audit Log",settings:"Settings",news:"Health News",drugs:"Drug Search",globalstats:"Global Health Statistics",hospitalmap:"Hospital Locator & Routes"};

  const toggleTheme=()=>dis(actions.theme.setTheme(theme==='dark'?'light':'dark'));
  const fmtClock=(d)=>`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}`;

  return(<div className={`app ${theme==='light'?'light':''}`}><style>{CSS}</style>
    <aside className={`sb ${sbOpen?'open':''}`}>
      <div className="sb-brand"><div className="sb-logo">+</div><div><h2>MedVault</h2><span>Healthcare Pro</span></div></div>
      <nav className="sb-nav">
        {nav.map(s=><div key={s.section}>
          <div className="sb-sec">{s.section}</div>
          {s.items.map(it=><button key={it.id} className={`sb-item ${page===it.id?'on':''}`} onClick={()=>go(it.id)}>
            <it.icon sz={17}/>{it.label}
            {it.badge&&<span className={`bdg ${it.badgeWarn?'warn':''}`}>{it.badge}</span>}
          </button>)}
        </div>)}
      </nav>
      <div className="sb-foot"><div className="sb-user"><div className="av av-sm" style={{background:'linear-gradient(135deg,var(--acc),var(--pur))'}}>{user.avatar}</div><div style={{flex:1}}><div style={{fontSize:12,fontWeight:600}}>{user.name}</div><div style={{fontSize:10,color:'var(--t4)'}}>{user.specialty}</div></div></div></div>
    </aside>

    {sbOpen&&<div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',zIndex:55}} onClick={()=>setSbOpen(false)}/>}

    <div className="main">
      <header className="top">
        <div className="top-l"><button className="mob-btn" onClick={()=>setSbOpen(!sbOpen)}><IC.Menu sz={19}/></button><h1 className="top-t">{titles[page]}</h1></div>
        <div className="top-r">
          <span className="top-clock hide-mob">{fmtClock(clock)}</span>
          <button className="top-btn hide-mob" style={{fontSize:11,padding:'5px 10px',gap:5,display:'flex',alignItems:'center'}} onClick={()=>setQOpen(true)} title="Ctrl+K / ⌘K"><IC.Search sz={13}/>Search <span style={{fontFamily:'var(--fm)',fontSize:9,color:'var(--t4)',background:'var(--bg3)',padding:'1px 5px',borderRadius:3}}>⌘K</span></button>
          <button className="top-btn mob-srch-btn" onClick={()=>setQOpen(true)}><IC.Search sz={17}/></button>
          <button className="top-btn" onClick={()=>go('messages')}><IC.Mail sz={17}/>{unread>0&&<span className="ndot"/>}</button>
          <button className="top-btn hide-mob" onClick={toggleTheme} title={theme==='dark'?'Switch to light mode':'Switch to dark mode'}>{theme==='dark'?<IC.Sun sz={17}/>:<IC.Moon sz={17}/>}</button>
          <button className="top-btn hide-mob" onClick={()=>go('settings')}><IC.Settings sz={17}/></button>
        </div>
      </header>

      <main className="page">
        {page==="dashboard"&&<PageDashboard go={go}/>}
        {page==="analytics"&&<PageAnalytics/>}
        {page==="patients"&&<PagePatients toast={toast} go={go} viewPt={viewPt} selPt={selPt}/>}
        {page==="appointments"&&<PageAppointments toast={toast}/>}
        {page==="records"&&<PageRecords toast={toast}/>}
        {page==="lab"&&<PageLab toast={toast}/>}
        {page==="prescriptions"&&<PagePrescriptions toast={toast}/>}
        {page==="billing"&&<PageBilling toast={toast}/>}
        {page==="messages"&&<PageMessages toast={toast}/>}
        {page==="beds"&&<PageBeds toast={toast}/>}
        {page==="doctors"&&<PageDoctors/>}
        {page==="departments"&&<PageDepartments/>}
        {page==="inventory"&&<PageInventory toast={toast}/>}
        {page==="audit"&&<PageAudit/>}
        {page==="settings"&&<PageSettings toast={toast}/>}
        {page==="book-appointment"&&<PageBookAppointment toast={toast}/>}
        {page==="news"&&<PageHealthNews toast={toast}/>}
        {page==="drugs"&&<PageDrugSearch toast={toast}/>}
        {page==="globalstats"&&<PageGlobalStats toast={toast}/>}
        {page==="hospitalmap"&&<PageHospitalMap toast={toast}/>}
      </main>
    </div>

    <Toasts list={toasts} onDismiss={dismissToast}/>
    <QuickSearch open={qOpen} onClose={()=>setQOpen(false)} go={go} viewPt={viewPt}/>
  </div>);
}

// Analytics Page
function PageAnalytics(){
  const pts=useSel(s=>s.patients),aps=useSel(s=>s.appointments);
  const monthlyVisits=[{m:"Jul",v:45},{m:"Aug",v:52},{m:"Sep",v:58},{m:"Oct",v:62},{m:"Nov",v:78},{m:"Dec",v:54},{m:"Jan",v:89},{m:"Feb",v:95},{m:"Mar",v:112},{m:"Apr",v:43}];
  const monthlyRev=[{m:"Jul",v:125},{m:"Aug",v:148},{m:"Sep",v:162},{m:"Oct",v:185},{m:"Nov",v:220},{m:"Dec",v:175},{m:"Jan",v:265},{m:"Feb",v:310},{m:"Mar",v:290},{m:"Apr",v:142}];
  const ageGroups=[{range:"0-18",count:1},{range:"19-30",count:3},{range:"31-45",count:4},{range:"46-60",count:3},{range:"60+",count:2}];
  const genderData=[{name:'Male',value:pts.filter(p=>p.gender==='Male').length,fill:'var(--acc)'},{name:'Female',value:pts.filter(p=>p.gender==='Female').length,fill:'var(--pnk)'}];
  const statusData=[{name:'Active',value:pts.filter(p=>p.status==='active').length,fill:'var(--grn)'},{name:'Critical',value:pts.filter(p=>p.status==='critical').length,fill:'var(--red)'},{name:'Inactive',value:pts.filter(p=>p.status==='inactive').length,fill:'var(--ylw)'}];
  const apptTypes=[{type:'Check-up',count:aps.filter(a=>a.type==='Check-up').length},{type:'Follow-up',count:aps.filter(a=>a.type==='Follow-up').length},{type:'Consultation',count:aps.filter(a=>a.type==='Consultation').length},{type:'Emergency',count:aps.filter(a=>a.type==='Emergency').length}];

  return(<>
    <div className="rg-2">
      <div className="pnl"><div className="pnl-h"><span className="pnl-t"><IC.TrendUp sz={15} c="var(--acc)"/>Patient Volume Trend</span></div><div style={{padding:16,height:260}}>
        <ResponsiveContainer><LineChart data={monthlyVisits}><CartesianGrid strokeDasharray="3 3" stroke="var(--brd)"/><XAxis dataKey="m" tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/><YAxis tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/><Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:11}}/><Line type="monotone" dataKey="v" stroke="var(--acc)" strokeWidth={2.5} dot={{fill:'var(--acc)',r:4}} name="Visits"/></LineChart></ResponsiveContainer>
      </div></div>
      <div className="pnl"><div className="pnl-h"><span className="pnl-t"><IC.Dollar sz={15} c="var(--grn)"/>Revenue Trend (₹K)</span></div><div style={{padding:16,height:260}}>
        <ResponsiveContainer><AreaChart data={monthlyRev}><CartesianGrid strokeDasharray="3 3" stroke="var(--brd)"/><XAxis dataKey="m" tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/><YAxis tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/><Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:11}}/><Area type="monotone" dataKey="v" stroke="var(--grn)" fill="rgba(0,230,118,.1)" strokeWidth={2} name="Revenue (K)"/></AreaChart></ResponsiveContainer>
      </div></div>
    </div>

    <div className="rg-3">
      <div className="pnl"><div className="pnl-h"><span className="pnl-t">Gender Distribution</span></div><div style={{padding:16,height:200}}>
        <ResponsiveContainer><PieChart><Pie data={genderData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value"/><Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:11}}/><Legend wrapperStyle={{fontSize:10}}/></PieChart></ResponsiveContainer>
      </div></div>
      <div className="pnl"><div className="pnl-h"><span className="pnl-t">Patient Status</span></div><div style={{padding:16,height:200}}>
        <ResponsiveContainer><PieChart><Pie data={statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value"/><Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:11}}/><Legend wrapperStyle={{fontSize:10}}/></PieChart></ResponsiveContainer>
      </div></div>
      <div className="pnl"><div className="pnl-h"><span className="pnl-t">Appointment Types</span></div><div style={{padding:16,height:200}}>
        <ResponsiveContainer><BarChart data={apptTypes}><CartesianGrid strokeDasharray="3 3" stroke="var(--brd)"/><XAxis dataKey="type" tick={{fill:'var(--t4)',fontSize:9}} axisLine={{stroke:'var(--brd)'}}/><YAxis tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/><Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:11}}/><Bar dataKey="count" fill="var(--pur)" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer>
      </div></div>
    </div>

    <div className="pnl"><div className="pnl-h"><span className="pnl-t">Age Distribution</span></div><div style={{padding:16,height:200}}>
      <ResponsiveContainer><BarChart data={ageGroups}><CartesianGrid strokeDasharray="3 3" stroke="var(--brd)"/><XAxis dataKey="range" tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/><YAxis tick={{fill:'var(--t4)',fontSize:10}} axisLine={{stroke:'var(--brd)'}}/><Tooltip contentStyle={{background:'var(--bg3)',border:'1px solid var(--brd)',borderRadius:8,fontSize:11}}/><Bar dataKey="count" fill="var(--acc)" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer>
    </div></div>
  </>);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §N — PAGE: BOOK APPOINTMENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const SPEC_EMOJI={"Cardiology":"❤️","General Medicine":"🩺","Neurology":"🧠","Dermatology":"✨","Orthopedics":"🦴","Endocrinology":"🔬","Nephrology":"💧","Pulmonology":"🫁"};
const SPEC_FEE={"General Medicine":1000,"Cardiology":2500,"Endocrinology":2000,"Orthopedics":1800,"Nephrology":2200,"Pulmonology":2000,"Dermatology":1500,"Neurology":2000};
const TIME_SLOTS=["09:00","09:30","10:00","10:30","11:00","11:30","12:00","14:00","14:30","15:00","15:30","16:00","16:30","17:00"];
const addMins=(t,m)=>{const[h,mn]=t.split(":").map(Number),tot=h*60+mn+m;return`${String(Math.floor(tot/60)).padStart(2,"0")}:${String(tot%60).padStart(2,"0")}`;};

// ── Razorpay: load SDK on demand ──────────────────────────────────────────────
// Set REACT_APP_RAZORPAY_KEY_ID in your .env file.
// Get your key at https://dashboard.razorpay.com → Settings → API Keys.
const RZP_KEY = process.env.REACT_APP_RAZORPAY_KEY_ID || "";

function loadRazorpayScript(){
  return new Promise(resolve=>{
    if(window.Razorpay){resolve(true);return;}
    const s=document.createElement("script");
    s.src="https://checkout.razorpay.com/v1/checkout.js";
    s.onload=()=>resolve(true);
    s.onerror=()=>resolve(false);
    document.body.appendChild(s);
  });
}

// ── Payment methods that go through Razorpay checkout ─────────────────────────
const RZP_METHODS=["UPI","Card"];

function PageBookAppointment({toast}){
  const drs=useSel(s=>s.doctors);
  const dis=useDis();
  const[step,setStep]=useState(1);
  const[selSpec,setSelSpec]=useState(null);
  const[selDoc,setSelDoc]=useState(null);
  const[form,setForm]=useState({patientName:"",patientPhone:"",date:"",time:"",type:"Consultation",reason:""});
  const[payMethod,setPayMethod]=useState("UPI");
  const[processing,setProcessing]=useState(false);
  const[bookingRef,setBookingRef]=useState(null);
  const[txnData,setTxnData]=useState(null);

  const specialties=[...new Set(drs.map(d=>d.specialty))];
  const filteredDocs=selSpec?drs.filter(d=>d.specialty===selSpec):drs;
  const fee=selDoc?SPEC_FEE[selDoc.specialty]||1500:0;
  const today=new Date().toISOString().split("T")[0];

  // ── Shared: save appointment to store after booking ────────────────────────
  const saveAppointment=(apData)=>{
    dis(actions.appointments.addAppointment(apData));
    dis(actions.auditLog.addAudit({id:`AU${Date.now()}`,timestamp:new Date().toISOString(),user:form.patientName,action:"Booked Appointment",target:`${apData.id} — ${selDoc.name}`,ip:"—"}));
  };

  // ── Razorpay checkout handler ──────────────────────────────────────────────
  const openRazorpay=(appointment)=>{
    if(!RZP_KEY){
      toast("Razorpay key not configured. Add REACT_APP_RAZORPAY_KEY_ID to .env","error");
      setProcessing(false);
      return;
    }
    loadRazorpayScript().then(loaded=>{
      if(!loaded){toast("Failed to load payment gateway. Check your connection.","error");setProcessing(false);return;}
      const options={
        key:RZP_KEY,
        amount:fee*100,         // Razorpay expects amount in paise
        currency:"INR",
        name:"MedVault Pro",
        description:`${form.type} — ${selDoc.name}`,
        // order_id: "order_xxx",  // add this when you have a backend that creates Razorpay orders
        prefill:{name:form.patientName,contact:form.patientPhone},
        notes:{appointmentId:appointment.id,doctorName:selDoc.name,specialty:selDoc.specialty},
        theme:{color:"#00e5ff"},
        modal:{
          ondismiss:()=>{toast("Payment cancelled.","info");setProcessing(false);}
        },
        handler:(response)=>{
          // response.razorpay_payment_id  — always present
          // response.razorpay_order_id    — present if you create an order on your backend
          // response.razorpay_signature   — verify this on your backend for production
          setTxnData({
            txnId:response.razorpay_payment_id,
            amount:fee,
            method:payMethod,
            patientName:form.patientName,
            status:"success",
            timestamp:new Date().toISOString(),
          });
          setBookingRef(appointment.id);
          setStep(6);
          toast("Payment successful! Appointment confirmed.","success");
          setProcessing(false);
        },
      };
      const rzp=new window.Razorpay(options);
      rzp.on("payment.failed",(r)=>{
        toast(`Payment failed: ${r.error.description}`,"error");
        setProcessing(false);
      });
      rzp.open();
    });
  };

  // ── Cash / Insurance: simulated offline flow ───────────────────────────────
  const handleOfflinePayment=(appointment)=>{
    API.payments.process({appointmentId:appointment.id,amount:fee,method:payMethod,patientName:form.patientName})
      .then(payment=>{
        setTxnData(payment);
        setBookingRef(appointment.id);
        setStep(6);
        toast("Appointment confirmed!","success");
        setProcessing(false);
      })
      .catch(err=>{
        toast(err.message||"Booking failed.","error");
        setProcessing(false);
      });
  };

  // ── Main handler: book appointment first, then route to payment ────────────
  const handleBook=()=>{
    if(processing)return;
    setProcessing(true);
    const apData={
      id:`AP${String(Date.now()).slice(-6)}`,
      patientId:"GUEST",
      patientName:form.patientName,
      patientPhone:form.patientPhone,
      doctorId:selDoc.id,
      doctorName:selDoc.name,
      date:form.date,
      time:form.time,
      endTime:addMins(form.time,30),
      type:form.type,
      notes:form.reason,
      department:selDoc.specialty,
      room:"TBD",
      priority:"normal",
    };

    API.appointments.book(apData)
      .then(appointment=>{
        saveAppointment(appointment);
        if(RZP_METHODS.includes(payMethod)){
          openRazorpay(appointment);
        } else {
          handleOfflinePayment(appointment);
        }
      })
      .catch(err=>{
        toast(err.message||"Booking failed. Please try again.","error");
        setProcessing(false);
      });
  };

  const resetFlow=()=>{
    setStep(1);setSelSpec(null);setSelDoc(null);
    setForm({patientName:"",patientPhone:"",date:"",time:"",type:"Consultation",reason:""});
    setPayMethod("UPI");setBookingRef(null);setTxnData(null);
  };

  const STEP_LABELS=["Specialty","Doctor","Details","Review","Payment","Done"];

  return(
    <div>
      {/* ── Step progress bar ── */}
      {step<6&&(
        <div className="bk-steps">
          {STEP_LABELS.slice(0,5).map((l,i)=>(
            <div key={i} className={`bk-step ${step===i+1?"active":step>i+1?"done":""}`}>
              <div className="bk-dot">{step>i+1?"✓":i+1}</div>
              <span>{l}</span>
            </div>
          ))}
        </div>
      )}

      {/* ── Step 1: Select Specialty ── */}
      {step===1&&(
        <div className="pnl">
          <div className="pnl-h"><span className="pnl-t"><IC.Building sz={15} c="var(--acc)"/>Choose a Specialty</span></div>
          <div className="pnl-b">
            <div className="bk-grid">
              {specialties.map(sp=>{
                const avail=drs.filter(d=>d.specialty===sp&&d.available).length;
                return(
                  <div key={sp} className="bk-card" onClick={()=>{setSelSpec(sp);setSelDoc(null);setStep(2);}}>
                    <div style={{fontSize:28,marginBottom:10}}>{SPEC_EMOJI[sp]||"🏥"}</div>
                    <div style={{fontWeight:700,fontSize:13,marginBottom:5}}>{sp}</div>
                    <div style={{fontSize:11,color:"var(--t4)",marginBottom:6}}>
                      {avail} doctor{avail!==1?"s":""} available
                    </div>
                    <div style={{fontSize:12,color:"var(--grn)",fontFamily:"var(--fm)",fontWeight:700}}>
                      ₹{(SPEC_FEE[sp]||1500).toLocaleString("en-IN")}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── Step 2: Select Doctor ── */}
      {step===2&&(
        <div>
          <button className="btn btn-g" onClick={()=>setStep(1)} style={{marginBottom:16}}>← Back</button>
          <div className="pnl">
            <div className="pnl-h">
              <span className="pnl-t"><IC.Doctors sz={15} c="var(--acc)"/>Select Doctor — {selSpec}</span>
            </div>
            <div className="pnl-b" style={{padding:16,display:"flex",flexDirection:"column",gap:10}}>
              {filteredDocs.map(d=>(
                <div key={d.id} className={`bk-doc-card ${!d.available?"unavail":""}`} onClick={()=>{if(!d.available)return;setSelDoc(d);setStep(3);}}>
                  <div className="av av-md" style={{background:"linear-gradient(135deg,var(--acc),var(--pur))",borderRadius:12,flexShrink:0}}>{d.avatar}</div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
                      <span style={{fontWeight:700,fontSize:14}}>{d.name}</span>
                      {d.available
                        ?<span style={{fontSize:10,background:"var(--grn-d)",color:"var(--grn)",padding:"2px 7px",borderRadius:4,fontWeight:600}}>Available</span>
                        :<span style={{fontSize:10,background:"var(--red-d)",color:"var(--red)",padding:"2px 7px",borderRadius:4,fontWeight:600}}>Unavailable</span>}
                    </div>
                    <div style={{fontSize:12,color:"var(--t3)",marginBottom:2}}>{d.specialty} · {d.qualifications}</div>
                    <div style={{fontSize:11,color:"var(--t4)"}}>{d.experience} yrs experience · {d.patients} patients</div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <div style={{fontSize:13,color:"var(--ylw)",fontWeight:700}}>★ {d.rating}</div>
                    <div style={{fontSize:12,color:"var(--grn)",marginTop:5,fontFamily:"var(--fm)",fontWeight:700}}>
                      ₹{(SPEC_FEE[d.specialty]||1500).toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Step 3: Booking Details ── */}
      {step===3&&selDoc&&(
        <div>
          <button className="btn btn-g" onClick={()=>setStep(2)} style={{marginBottom:16}}>← Back</button>
          <div className="bk-form-grid">
            <div className="pnl">
              <div className="pnl-h"><span className="pnl-t"><IC.Clipboard sz={15} c="var(--acc)"/>Appointment Details</span></div>
              <div className="pnl-b" style={{padding:22}}>
                <div className="fr">
                  <div className="fg">
                    <label className="fl">Patient Name *</label>
                    <input className="fi" placeholder="Full name" value={form.patientName} onChange={e=>setForm(f=>({...f,patientName:e.target.value}))}/>
                  </div>
                  <div className="fg">
                    <label className="fl">Phone Number *</label>
                    <input className="fi" placeholder="+91 XXXXX XXXXX" value={form.patientPhone} onChange={e=>setForm(f=>({...f,patientPhone:e.target.value}))}/>
                  </div>
                </div>
                <div className="fr">
                  <div className="fg">
                    <label className="fl">Preferred Date *</label>
                    <input className="fi" type="date" min={today} value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value,time:""}))}/>
                  </div>
                  <div className="fg">
                    <label className="fl">Appointment Type</label>
                    <select className="fsel" value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
                      {["Consultation","Follow-up","Check-up","Emergency"].map(t=><option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div className="fg">
                  <label className="fl">Reason for Visit</label>
                  <textarea className="fta" placeholder="Briefly describe your symptoms or reason..." value={form.reason} onChange={e=>setForm(f=>({...f,reason:e.target.value}))}/>
                </div>
                <div className="fg">
                  <label className="fl">Select Time Slot *</label>
                  <div className="bk-slots">
                    {TIME_SLOTS.map(t=>(
                      <button key={t} className={`bk-slot ${form.time===t?"sel":""}`} onClick={()=>setForm(f=>({...f,time:t}))}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Summary sidebar */}
            <div className="pnl">
              <div className="pnl-h"><span className="pnl-t">Summary</span></div>
              <div style={{padding:18}}>
                <div style={{textAlign:"center",marginBottom:16}}>
                  <div className="av av-md" style={{background:"linear-gradient(135deg,var(--acc),var(--pur))",borderRadius:12,margin:"0 auto 10px"}}>{selDoc.avatar}</div>
                  <div style={{fontWeight:700,fontSize:14}}>{selDoc.name}</div>
                  <div style={{fontSize:12,color:"var(--t3)"}}>{selDoc.specialty}</div>
                  <div style={{fontSize:12,color:"var(--ylw)",marginTop:2}}>★ {selDoc.rating}</div>
                </div>
                <div style={{borderTop:"1px solid var(--brd)",paddingTop:12}}>
                  {form.date&&<div className="bk-sum-row"><span>Date</span><span>{form.date}</span></div>}
                  {form.time&&<div className="bk-sum-row"><span>Time</span><span style={{color:"var(--acc)",fontFamily:"var(--fm)"}}>{form.time}</span></div>}
                  <div className="bk-sum-row"><span>Type</span><span>{form.type}</span></div>
                  <div className="bk-sum-row" style={{borderTop:"1px solid var(--brd)",paddingTop:10,marginTop:6}}>
                    <span style={{fontWeight:700}}>Fee</span>
                    <span style={{color:"var(--grn)",fontWeight:800,fontFamily:"var(--fm)"}}>₹{fee.toLocaleString("en-IN")}</span>
                  </div>
                </div>
                <button
                  className="btn btn-p"
                  style={{width:"100%",marginTop:16,justifyContent:"center"}}
                  disabled={!form.patientName||!form.patientPhone||!form.date||!form.time}
                  onClick={()=>setStep(4)}
                >Review →</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Step 4: Confirmation ── */}
      {step===4&&selDoc&&(
        <div>
          <button className="btn btn-g" onClick={()=>setStep(3)} style={{marginBottom:16}}>← Back</button>
          <div className="pnl" style={{maxWidth:620,margin:"0 auto"}}>
            <div className="pnl-h"><span className="pnl-t"><IC.Check sz={15} c="var(--acc)"/>Confirm Your Appointment</span></div>
            <div style={{padding:24}}>
              <div style={{background:"var(--bg3)",borderRadius:12,padding:20,marginBottom:20}}>
                <div style={{display:"flex",gap:14,alignItems:"center",paddingBottom:14,marginBottom:14,borderBottom:"1px solid var(--brd)"}}>
                  <div className="av av-md" style={{background:"linear-gradient(135deg,var(--acc),var(--pur))",borderRadius:12}}>{selDoc.avatar}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:15}}>{selDoc.name}</div>
                    <div style={{fontSize:12,color:"var(--t3)"}}>{selDoc.specialty} · {selDoc.qualifications}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:13,color:"var(--ylw)"}}>★ {selDoc.rating}</div>
                    <div style={{fontSize:11,color:"var(--t4)"}}>{selDoc.experience} yrs exp</div>
                  </div>
                </div>
                {[
                  {l:"Patient",v:form.patientName},
                  {l:"Phone",v:form.patientPhone},
                  {l:"Date",v:form.date},
                  {l:"Time",v:`${form.time} – ${addMins(form.time,30)}`},
                  {l:"Type",v:form.type},
                  form.reason?{l:"Reason",v:form.reason}:null,
                ].filter(Boolean).map((r,i)=>(
                  <div key={i} className="bk-sum-row">
                    <span style={{color:"var(--t3)"}}>{r.l}</span>
                    <span style={{fontWeight:500}}>{r.v}</span>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"var(--grn-d)",border:"1px solid rgba(0,230,118,.2)",borderRadius:10,padding:"14px 18px",marginBottom:20}}>
                <span style={{fontWeight:600}}>Consultation Fee</span>
                <span style={{fontWeight:800,fontSize:20,color:"var(--grn)",fontFamily:"var(--fm)"}}>₹{fee.toLocaleString("en-IN")}</span>
              </div>
              <button className="btn btn-p" style={{width:"100%",justifyContent:"center",fontSize:14,padding:"12px 0"}} onClick={()=>setStep(5)}>
                Proceed to Payment →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Step 5: Payment ── */}
      {step===5&&(
        <div>
          <button className="btn btn-g" onClick={()=>setStep(4)} style={{marginBottom:16}}>← Back</button>
          <div className="pnl" style={{maxWidth:520,margin:"0 auto"}}>
            <div className="pnl-h"><span className="pnl-t"><IC.Dollar sz={15} c="var(--grn)"/>Secure Payment</span></div>
            <div style={{padding:24}}>
              <div style={{marginBottom:20}}>
                <label className="fl" style={{marginBottom:10}}>Payment Method</label>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {[
                    {id:"UPI",label:"UPI Payment",sub:"Google Pay · PhonePe · Paytm",icon:"📱"},
                    {id:"Card",label:"Credit / Debit Card",sub:"Visa · Mastercard · RuPay",icon:"💳"},
                    {id:"Cash",label:"Pay at Counter",sub:"Pay cash when you arrive",icon:"💵"},
                    {id:"Insurance",label:"Insurance Claim",sub:"Direct billing to insurer",icon:"🏥"},
                  ].map(m=>(
                    <div key={m.id} className={`pay-method ${payMethod===m.id?"sel":""}`} onClick={()=>setPayMethod(m.id)}>
                      <span style={{fontSize:22}}>{m.icon}</span>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:600,fontSize:13}}>{m.label}</div>
                        <div style={{fontSize:11,color:"var(--t4)"}}>{m.sub}</div>
                      </div>
                      <div className={`pay-radio ${payMethod===m.id?"sel":""}`}/>
                    </div>
                  ))}
                </div>
              </div>

              {payMethod==="UPI"&&(
                <div className="fg">
                  <label className="fl">UPI ID</label>
                  <input className="fi" placeholder="yourname@upi"/>
                </div>
              )}
              {payMethod==="Card"&&(
                <div>
                  <div className="fg"><label className="fl">Card Number</label><input className="fi" placeholder="1234 5678 9012 3456" maxLength={19}/></div>
                  <div className="fr">
                    <div className="fg"><label className="fl">Expiry</label><input className="fi" placeholder="MM / YY"/></div>
                    <div className="fg"><label className="fl">CVV</label><input className="fi" type="password" placeholder="•••" maxLength={3}/></div>
                  </div>
                </div>
              )}
              {payMethod==="Insurance"&&(
                <div className="fg"><label className="fl">Policy / Member ID</label><input className="fi" placeholder="Policy number"/></div>
              )}

              <div style={{background:"var(--bg3)",borderRadius:10,padding:16,marginBottom:20}}>
                <div className="bk-sum-row"><span>Doctor</span><span>{selDoc?.name}</span></div>
                <div className="bk-sum-row"><span>Date & Time</span><span>{form.date} at {form.time}</span></div>
                <div className="bk-sum-row"><span>Payment via</span><span>{payMethod}</span></div>
                <div className="bk-sum-row" style={{borderTop:"1px solid var(--brd)",paddingTop:10,marginTop:6}}>
                  <span style={{fontWeight:700,fontSize:14}}>Total</span>
                  <span style={{fontWeight:800,fontSize:16,color:"var(--grn)",fontFamily:"var(--fm)"}}>₹{fee.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button
                className="btn btn-p"
                style={{width:"100%",justifyContent:"center",fontSize:14,padding:"12px 0"}}
                disabled={processing}
                onClick={handleBook}
              >
                {processing
                  ?<><span className="spin" style={{width:14,height:14,marginRight:6}}/>Processing...</>
                  :RZP_METHODS.includes(payMethod)
                    ?<>Pay ₹{fee.toLocaleString("en-IN")} via Razorpay</>
                    :<>Confirm Appointment</>}
              </button>
              {RZP_METHODS.includes(payMethod)&&(
                <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,marginTop:10}}>
                  <span style={{fontSize:11,color:"var(--t4)"}}>🔒 Secured by</span>
                  <span style={{fontSize:11,fontWeight:700,color:"#528FF0",letterSpacing:.5}}>Razorpay</span>
                </div>
              )}
              {!RZP_METHODS.includes(payMethod)&&(
                <p style={{textAlign:"center",fontSize:11,color:"var(--t4)",marginTop:10}}>
                  {payMethod==="Cash"?"Pay at the counter on your appointment day.":"Our billing team will contact your insurer directly."}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Step 6: Checkout / Success ── */}
      {step===6&&txnData&&(
        <div style={{maxWidth:580,margin:"0 auto"}}>
          <div className="pnl">
            <div style={{padding:40,textAlign:"center"}}>
              <div className="bk-success-icon">
                <IC.Check sz={34} c="var(--grn)"/>
              </div>
              <h2 style={{fontSize:22,fontWeight:800,color:"var(--grn)",marginBottom:8}}>Appointment Confirmed!</h2>
              <p style={{color:"var(--t3)",fontSize:13,marginBottom:28}}>
                Your booking is confirmed and payment has been processed successfully.
              </p>

              <div style={{background:"var(--bg3)",borderRadius:14,padding:22,textAlign:"left",marginBottom:22}}>
                <div style={{textAlign:"center",paddingBottom:16,marginBottom:16,borderBottom:"1px solid var(--brd)"}}>
                  <div style={{fontSize:11,color:"var(--t4)",letterSpacing:2,textTransform:"uppercase",marginBottom:6}}>Booking Reference</div>
                  <div style={{fontFamily:"var(--fm)",fontSize:22,fontWeight:800,color:"var(--acc)",letterSpacing:3}}>{bookingRef}</div>
                </div>
                {[
                  {l:"Patient",v:form.patientName},
                  {l:"Doctor",v:selDoc?.name},
                  {l:"Specialty",v:selDoc?.specialty},
                  {l:"Date & Time",v:`${form.date} at ${form.time} – ${addMins(form.time,30)}`},
                  {l:"Type",v:form.type},
                  {l:"Payment Method",v:payMethod},
                  {l:"Transaction ID",v:txnData.txnId},
                  {l:"Amount Paid",v:`₹${fee.toLocaleString("en-IN")}`},
                  {l:"Status",v:"Confirmed ✓"},
                ].map((r,i)=>(
                  <div key={i} className="bk-sum-row">
                    <span style={{color:"var(--t3)"}}>{r.l}</span>
                    <span style={{
                      fontWeight:600,
                      color:r.l==="Status"?"var(--grn)":r.l==="Amount Paid"?"var(--grn)":r.l==="Transaction ID"?"var(--acc)":"var(--t1)",
                      fontFamily:r.l==="Transaction ID"||r.l==="Amount Paid"?"var(--fm)":"inherit"
                    }}>{r.v}</span>
                  </div>
                ))}
              </div>

              <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                <button className="btn btn-s" onClick={resetFlow}>Book Another</button>
                <button className="btn btn-p" onClick={()=>toast("Preparing receipt for download...","info")}>
                  <IC.Download sz={14}/>Download Receipt
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §H1 — PAGE: HEALTH NEWS
// Sources: The Guardian Open Platform API (test key) + GNews (optional key)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Keys from .env — "test" Guardian key works out-of-the-box for development
const GUARDIAN_KEY = process.env.REACT_APP_GUARDIAN_KEY || 'test';
const GNEWS_KEY    = process.env.REACT_APP_GNEWS_KEY    || '';

// ── News topic tabs ────────────────────────────────────────────────────────────
const NEWS_TOPICS = [
  { label: 'Top Health',   guardian: 'health',          gnews: 'health',    icon: '🏥' },
  { label: 'Medicine',     guardian: 'medicine',         gnews: 'medicine',  icon: '💊' },
  { label: 'Research',     guardian: 'medical+research', gnews: 'research',  icon: '🔬' },
  { label: 'Mental Health',guardian: 'mental+health',    gnews: 'psychology',icon: '🧠' },
  { label: 'Nutrition',    guardian: 'nutrition',        gnews: 'nutrition', icon: '🥗' },
];

// ── Normalise a Guardian article → common shape ────────────────────────────────
function normaliseGuardian(item) {
  return {
    title:   item.webTitle,
    desc:    item.fields?.trailText  || '',
    url:     item.webUrl,
    image:   item.fields?.thumbnail  || null,
    author:  item.fields?.byline     || 'The Guardian',
    date:    item.webPublicationDate,
    source:  'The Guardian',
    srcColor:'var(--acc)',
  };
}

// ── Normalise a GNews article → common shape ──────────────────────────────────
function normaliseGNews(item) {
  return {
    title:   item.title,
    desc:    item.description || '',
    url:     item.url,
    image:   item.image || null,
    author:  item.source?.name || 'GNews',
    date:    item.publishedAt,
    source:  item.source?.name || 'GNews',
    srcColor:'var(--grn)',
  };
}

// ── Fetch from The Guardian ────────────────────────────────────────────────────
function fetchGuardian(topic, page = 1) {
  const q = encodeURIComponent(topic.guardian);
  const fields = 'thumbnail,trailText,byline';
  const url =
    `https://content.guardianapis.com/search` +
    `?q=${q}&tag=tone/news&page-size=20&page=${page}` +
    `&order-by=newest&show-fields=${fields}` +
    `&api-key=${GUARDIAN_KEY}`;
  return fetch(url)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => (d.response?.results || []).map(normaliseGuardian));
}

// ── Fetch from GNews ───────────────────────────────────────────────────────────
function fetchGNews(topic) {
  if (!GNEWS_KEY) return Promise.resolve([]);
  const url =
    `https://gnews.io/api/v4/search` +
    `?q=${encodeURIComponent(topic.gnews)}` +
    `&lang=en&max=20&token=${GNEWS_KEY}`;
  return fetch(url)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => (d.articles || []).map(normaliseGNews));
}

// ── Deduplicate by title ───────────────────────────────────────────────────────
function dedup(articles) {
  const seen = new Set();
  return articles.filter(a => {
    const k = a.title?.slice(0, 60).toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// ── The news page component ────────────────────────────────────────────────────
function PageHealthNews({ toast }) {
  const [articles, setArticles] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [topicIdx, setTopicIdx] = useState(0);
  const [search,   setSearch]   = useState('');
  const [page,     setPage]     = useState(1);
  const [hasMore,  setHasMore]  = useState(true);
  const [tick,     setTick]     = useState(0);   // bump to force refresh

  const topic = NEWS_TOPICS[topicIdx];

  // fetch on topic change, page change, or manual refresh
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    if (page === 1) setArticles([]);

    Promise.allSettled([
      fetchGuardian(topic, page),
      fetchGNews(topic),
    ]).then(results => {
      if (cancelled) return;

      const guardianOk = results[0].status === 'fulfilled';
      const gnewsOk    = results[1].status === 'fulfilled';

      const combined = dedup([
        ...(guardianOk ? results[0].value : []),
        ...(gnewsOk    ? results[1].value : []),
      ]);

      if (!guardianOk && !gnewsOk) {
        toast('Failed to load news. Check your connection.', 'error');
      } else if (!guardianOk) {
        toast('Guardian feed unavailable — showing GNews only', 'warn');
      }

      setArticles(prev => page === 1 ? combined : dedup([...prev, ...combined]));
      setHasMore(combined.length >= 10);
      setLoading(false);
    });

    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicIdx, page, tick]);

  const changeTopic = (i) => { setTopicIdx(i); setPage(1); setSearch(''); };
  const refresh     = ()  => { setPage(1); setTick(t => t + 1); };
  const loadMore    = ()  => setPage(p => p + 1);

  const fmtDate = (iso) => {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch { return ''; }
  };

  const filtered = search
    ? articles.filter(a =>
        a.title?.toLowerCase().includes(search.toLowerCase()) ||
        a.desc?.toLowerCase().includes(search.toLowerCase()))
    : articles;

  return (
    <>
      {/* ── Header bar ── */}
      <div style={{ display:'flex', gap:10, marginBottom:16, flexWrap:'wrap', alignItems:'center' }}>
        <div className="srch" style={{ flex:1, minWidth:180 }}>
          <IC.Search sz={14}/>
          <input placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)}/>
        </div>
        <button className="btn btn-g btn-sm" onClick={refresh} title="Refresh" disabled={loading}>
          <IC.Refresh sz={14}/>{loading ? 'Loading…' : 'Refresh'}
        </button>
      </div>

      {/* ── Topic tabs ── */}
      <div className="pnl" style={{ marginBottom:20 }}>
        <div className="tabs" style={{ padding:'0 12px' }}>
          {NEWS_TOPICS.map((t, i) => (
            <button key={i} className={`tab ${topicIdx === i ? 'on' : ''}`} onClick={() => changeTopic(i)}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
        <div style={{ padding:'10px 18px 6px', display:'flex', gap:10, alignItems:'center', borderTop:'1px solid var(--brd)' }}>
          <span style={{ fontSize:11, color:'var(--t4)' }}>
            Sources:&nbsp;
            <span style={{ color:'var(--acc)', fontWeight:600 }}>The Guardian</span>
            {GNEWS_KEY && <><span style={{ color:'var(--t4)' }}>&nbsp;+&nbsp;</span><span style={{ color:'var(--grn)', fontWeight:600 }}>GNews</span></>}
          </span>
          {!loading && <span style={{ fontSize:11, color:'var(--t4)', marginLeft:'auto' }}>{filtered.length} article{filtered.length !== 1 ? 's' : ''}</span>}
        </div>
      </div>

      {/* ── Skeleton while loading first page ── */}
      {loading && page === 1 && (
        <div className="news-grid">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="pnl" style={{ overflow:'hidden' }}>
              <Skel h={160} style={{ borderRadius:0 }}/>
              <div style={{ padding:14 }}>
                <Skel h={9}  w="45%" style={{ marginBottom:8 }}/>
                <Skel h={14} style={{ marginBottom:5 }}/>
                <Skel h={14} w="85%" style={{ marginBottom:5 }}/>
                <Skel h={11} w="55%" style={{ marginBottom:8 }}/>
                <Skel h={10} w="40%"/>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── No results ── */}
      {!loading && filtered.length === 0 && (
        <Empty icon={IC.Newspaper} msg={search ? `No articles matching "${search}"` : 'No articles found. Try refreshing.'}/>
      )}

      {/* ── Article grid ── */}
      {filtered.length > 0 && (
        <div className="news-grid">
          {filtered.map((item, i) => (
            <a key={i} className="news-card" href={item.url} target="_blank" rel="noreferrer"
              onClick={e => { e.preventDefault(); window.open(item.url, '_blank'); }}>
              {item.image ? (
                <img
                  className="news-img"
                  src={item.image}
                  alt=""
                  onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
                />
              ) : null}
              <div className="news-img-ph" style={{ display: item.image ? 'none' : 'flex' }}>
                <IC.Newspaper sz={34} c="var(--t4)"/>
              </div>
              <div className="news-body">
                <div className="news-src" style={{ color: item.srcColor }}>{item.source}</div>
                <div className="news-title">{item.title}</div>
                {item.desc && (
                  <div className="news-desc">{item.desc.replace(/<[^>]*>/g, '')}</div>
                )}
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'auto', paddingTop:8 }}>
                  <div className="news-date">{fmtDate(item.date)}</div>
                  {item.author && <div style={{ fontSize:10, color:'var(--t4)', textAlign:'right', maxWidth:140, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.author}</div>}
                </div>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* ── Load more ── */}
      {!loading && hasMore && !search && filtered.length > 0 && (
        <div style={{ textAlign:'center', marginTop:24 }}>
          <button className="btn btn-s" onClick={loadMore}>Load more articles</button>
        </div>
      )}
      {loading && page > 1 && (
        <div className="ldg"><span className="spin"/>Loading more…</div>
      )}
    </>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §H2 — PAGE: DRUG SEARCH (OpenFDA API)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function PageDrugSearch({toast}){
  const[query,setQuery]=useState('');
  const[results,setResults]=useState([]);
  const[loading,setLoading]=useState(false);
  const[selected,setSelected]=useState(null);
  const[searched,setSearched]=useState(false);

  const doSearch=(q)=>{
    const term=q.trim();if(!term)return;
    setLoading(true);setResults([]);setSelected(null);setSearched(true);
    const url=`https://api.fda.gov/drug/label.json?search=(openfda.brand_name:"${encodeURIComponent(term)}"+openfda.generic_name:"${encodeURIComponent(term)}")&limit=15`;
    fetch(url)
      .then(r=>r.json())
      .then(data=>{
        if(data.results){setResults(data.results);setLoading(false);}
        else{setLoading(false);toast('No results found in FDA database','info');}
      })
      .catch(()=>{
        setLoading(false);
        toast('FDA Drug API unavailable. Try again.','error');
      });
  };

  const getNames=(r)=>{
    const brand=(r.openfda?.brand_name||[])[0]||'';
    const generic=(r.openfda?.generic_name||[])[0]||'';
    return{brand,generic};
  };

  return(<>
    <div className="pnl" style={{marginBottom:20}}>
      <div className="pnl-h"><span className="pnl-t"><IC.Pill sz={15} c="var(--grn)"/>FDA Drug Database</span><span style={{fontSize:11,color:'var(--t4)'}}>Powered by OpenFDA</span></div>
      <div style={{padding:20}}>
        <div style={{display:'flex',gap:10}}>
          <div className="srch" style={{flex:1}}><IC.Search sz={14}/><input placeholder="Search by brand or generic name (e.g. Aspirin, Metformin, Amoxicillin)..." value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==='Enter'&&doSearch(query)}/></div>
          <button className="btn btn-p" onClick={()=>doSearch(query)} disabled={loading}>{loading?<><span className="spin" style={{width:12,height:12}}/>Searching...</>:<><IC.Search sz={13}/>Search</>}</button>
        </div>
        <div style={{marginTop:12,display:'flex',gap:6,flexWrap:'wrap'}}>
          {['Aspirin','Metformin','Paracetamol','Amlodipine','Atorvastatin','Omeprazole','Losartan','Ibuprofen'].map(s=><button key={s} className="btn btn-g btn-sm" style={{border:'1px solid var(--brd)'}} onClick={()=>{setQuery(s);doSearch(s);}}>{s}</button>)}
        </div>
      </div>
    </div>

    {loading&&<div className="rg-2">{Array(6).fill(0).map((_,i)=><div key={i} className="pnl" style={{padding:18}}><Skel h={18} w="60%" style={{marginBottom:10}}/><Skel h={12} w="80%" style={{marginBottom:8}}/><Skel h={12} w="50%"/></div>)}</div>}

    {searched&&!loading&&results.length===0&&<Empty icon={IC.Pill} msg="No FDA records found. Try a different name."/>}

    {!loading&&results.length>0&&<div style={{display:'flex',gap:20,flexWrap:'wrap',alignItems:'flex-start'}}>
      <div style={{flex:'1 1 260px',minWidth:260}}>
        <div style={{fontSize:11,color:'var(--t4)',marginBottom:10}}>{results.length} result{results.length>1?'s':''} found</div>
        {results.map((r,i)=>{const{brand,generic}=getNames(r);return<div key={i} className={`drug-result ${selected===i?'sel':''}`} onClick={()=>setSelected(selected===i?null:i)}>
          <div style={{fontWeight:700,fontSize:14,marginBottom:2}}>{brand||generic||'Unknown Drug'}</div>
          {brand&&generic&&brand!==generic&&<div style={{fontSize:12,color:'var(--t3)',marginBottom:6}}>Generic: {generic.toLowerCase()}</div>}
          <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>
            {(r.openfda?.route||[]).slice(0,2).map((rt,j)=><span key={j} className="drug-tag">{rt}</span>)}
            {(r.openfda?.dosage_form||[]).slice(0,1).map((df,j)=><span key={j} className="drug-tag" style={{background:'var(--pur-d)',color:'var(--pur)',borderColor:'rgba(179,136,255,.2)'}}>{df}</span>)}
          </div>
        </div>;})}
      </div>

      {selected!==null&&results[selected]&&(()=>{const r=results[selected];const{brand,generic}=getNames(r);return(
        <div style={{flex:'2 1 400px',minWidth:300}}>
          <div className="drug-detail">
            <div style={{marginBottom:18,paddingBottom:16,borderBottom:'1px solid var(--brd)'}}>
              <h3 style={{fontSize:20,fontWeight:800,marginBottom:4}}>{brand||generic}</h3>
              {brand&&generic&&<p style={{fontSize:13,color:'var(--t3)'}}>Generic: <strong>{generic.toLowerCase()}</strong></p>}
              <div style={{display:'flex',gap:6,flexWrap:'wrap',marginTop:10}}>
                {(r.openfda?.manufacturer_name||[]).slice(0,1).map((mn,i)=><span key={i} className="drug-tag">{mn}</span>)}
                {(r.openfda?.route||[]).map((rt,i)=><span key={i} className="drug-tag">{rt}</span>)}
                {(r.openfda?.dosage_form||[]).slice(0,2).map((df,i)=><span key={i} className="drug-tag" style={{background:'var(--pur-d)',color:'var(--pur)',borderColor:'rgba(179,136,255,.2)'}}>{df}</span>)}
              </div>
            </div>
            {r.indications_and_usage&&<div className="drug-section"><h4>Indications & Usage</h4><p>{r.indications_and_usage[0]?.slice(0,600)}{r.indications_and_usage[0]?.length>600?'...':''}</p></div>}
            {r.dosage_and_administration&&<div className="drug-section"><h4>Dosage & Administration</h4><p>{r.dosage_and_administration[0]?.slice(0,500)}{r.dosage_and_administration[0]?.length>500?'...':''}</p></div>}
            {r.warnings&&<div className="drug-section"><h4 style={{color:'var(--red)'}}>Warnings</h4><p style={{color:'var(--t2)'}}>{r.warnings[0]?.slice(0,400)}{r.warnings[0]?.length>400?'...':''}</p></div>}
            {r.contraindications&&<div className="drug-section"><h4 style={{color:'var(--ylw)'}}>Contraindications</h4><p>{r.contraindications[0]?.slice(0,400)}{r.contraindications[0]?.length>400?'...':''}</p></div>}
            {r.adverse_reactions&&<div className="drug-section"><h4>Adverse Reactions</h4><p>{r.adverse_reactions[0]?.slice(0,400)}{r.adverse_reactions[0]?.length>400?'...':''}</p></div>}
          </div>
        </div>
      );})()}
    </div>}
  </>);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §H3 — PAGE: GLOBAL HEALTH STATS (disease.sh API)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function PageGlobalStats({toast}){
  const[global,setGlobal]=useState(null);
  const[countries,setCountries]=useState([]);
  const[loading,setLoading]=useState(true);
  const[tab,setTab]=useState('overview');
  const[sortBy,setSortBy]=useState('cases');
  const[search,setSearch]=useState('');

  const load=useCallback(()=>{
    setLoading(true);
    Promise.all([
      fetch('https://disease.sh/v3/covid-19/all').then(r=>r.json()),
      fetch('https://disease.sh/v3/covid-19/countries?sort=cases').then(r=>r.json()),
    ]).then(([g,c])=>{
      setGlobal(g);
      setCountries(Array.isArray(c)?c:[]);
      setLoading(false);
    }).catch(()=>{
      toast('Failed to load health statistics. Retrying...','error');
      setLoading(false);
    });
  },[toast]);

  useEffect(()=>{load();},[load]);

  const fmtBig=(n)=>n>=1e9?`${(n/1e9).toFixed(2)}B`:n>=1e6?`${(n/1e6).toFixed(1)}M`:n>=1e3?`${(n/1e3).toFixed(0)}K`:n?.toLocaleString()||'—';

  const filtered=countries
    .filter(c=>!search||c.country.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b)=>b[sortBy]-a[sortBy])
    .slice(0,50);

  const maxCases=filtered[0]?.[sortBy]||1;

  return(<>
    <div className="pnl" style={{marginBottom:20,background:'linear-gradient(135deg,var(--bg2),var(--bg3))'}}>
      <div className="pnl-h">
        <span className="pnl-t"><IC.Globe sz={15} c="var(--acc)"/>Global Health Dashboard</span>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          {global&&<span style={{fontSize:11,color:'var(--t4)'}}>Updated {new Date(global.updated).toLocaleTimeString()}</span>}
          <button className="btn btn-g btn-sm" onClick={load}><IC.Refresh sz={13}/>Refresh</button>
        </div>
      </div>
      {loading&&<div style={{padding:32,display:'flex',justifyContent:'center',gap:8,color:'var(--t4)'}}><span className="spin"/>Loading global statistics...</div>}
      {!loading&&global&&<div className="stats" style={{padding:16,margin:0,borderBottom:'1px solid var(--brd)',gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))'}}>
        {[
          {l:'Total Cases',v:fmtBig(global.cases),c:'var(--ylw)',ic:IC.Virus},
          {l:'Active Cases',v:fmtBig(global.active),c:'var(--acc)',ic:IC.Activity},
          {l:'Recovered',v:fmtBig(global.recovered),c:'var(--grn)',ic:IC.Check},
          {l:'Deaths',v:fmtBig(global.deaths),c:'var(--red)',ic:IC.Alert},
          {l:'Critical',v:fmtBig(global.critical),c:'var(--pnk)',ic:IC.Heart},
          {l:'Countries',v:global.affectedCountries,c:'var(--pur)',ic:IC.Globe},
        ].map((s,i)=><div key={i} className="scard"><div className="scard-h"><div className="scard-ic" style={{background:`${s.c}22`,color:s.c}}><s.ic sz={18}/></div></div><div className="gs-num" style={{color:s.c}}>{s.v}</div><div className="slab">{s.l}</div></div>)}
      </div>}
    </div>

    <div className="pnl">
      <div className="pnl-h">
        <div className="tabs" style={{padding:0,borderBottom:'none'}}>
          {['overview','table'].map(t=><button key={t} className={`tab ${tab===t?'on':''}`} onClick={()=>setTab(t)}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>)}
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <div className="srch" style={{}}><IC.Search sz={13}/><input placeholder="Filter country..." value={search} onChange={e=>setSearch(e.target.value)} style={{width:140}}/></div>
          <select className="fsel" style={{width:110,padding:'5px 8px',fontSize:11}} value={sortBy} onChange={e=>setSortBy(e.target.value)}>
            <option value="cases">Cases</option><option value="deaths">Deaths</option><option value="recovered">Recovered</option><option value="active">Active</option>
          </select>
        </div>
      </div>
      {loading&&<div style={{padding:20}}>{Array(8).fill(0).map((_,i)=><Skel key={i} h={44} style={{marginBottom:6}}/>)}</div>}
      {!loading&&tab==='overview'&&<div style={{padding:0}}>{filtered.slice(0,20).map((c,i)=><div key={c.countryInfo?._id||i} className="gs-ctry" style={{padding:'10px 18px'}}>
        <div className="gs-rank">{i+1}</div>
        <div className="gs-flag">{c.countryInfo?.flag?<img src={c.countryInfo.flag} alt={c.country} style={{width:24,height:16,objectFit:'cover',borderRadius:2}}/>:c.country.slice(0,2)}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontWeight:600,fontSize:12,marginBottom:2,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.country}</div>
          <div className="gs-bar-wrap"><div className="gs-bar" style={{width:`${Math.round((c[sortBy]||0)/maxCases*100)}%`,background:sortBy==='deaths'?'var(--red)':sortBy==='recovered'?'var(--grn)':sortBy==='active'?'var(--acc)':'var(--ylw)'}}/></div>
        </div>
        <div style={{textAlign:'right',flexShrink:0}}>
          <div style={{fontFamily:'var(--fm)',fontWeight:700,fontSize:12}}>{fmtBig(c[sortBy]||0)}</div>
          <div style={{fontSize:10,color:'var(--t4)'}}>{sortBy}</div>
        </div>
      </div>)}</div>}
      {!loading&&tab==='table'&&<div className="dtbl-wrap"><table className="dtbl"><thead><tr><th>#</th><th>Country</th><th>Cases</th><th>Active</th><th>Recovered</th><th>Deaths</th><th>Critical</th><th>Per 1M</th></tr></thead><tbody>
        {filtered.map((c,i)=><tr key={c.countryInfo?._id||i}>
          <td style={{color:'var(--t4)',fontFamily:'var(--fm)',fontSize:11}}>{i+1}</td>
          <td><div style={{display:'flex',alignItems:'center',gap:8}}>{c.countryInfo?.flag&&<img src={c.countryInfo.flag} alt="" style={{width:20,height:13,objectFit:'cover',borderRadius:2}}/>}<span style={{fontWeight:600}}>{c.country}</span></div></td>
          <td style={{fontFamily:'var(--fm)',color:'var(--ylw)',fontWeight:600}}>{fmtBig(c.cases)}</td>
          <td style={{fontFamily:'var(--fm)',color:'var(--acc)'}}>{fmtBig(c.active)}</td>
          <td style={{fontFamily:'var(--fm)',color:'var(--grn)'}}>{fmtBig(c.recovered)}</td>
          <td style={{fontFamily:'var(--fm)',color:'var(--red)',fontWeight:600}}>{fmtBig(c.deaths)}</td>
          <td style={{fontFamily:'var(--fm)',color:'var(--pnk)'}}>{fmtBig(c.critical)}</td>
          <td style={{fontFamily:'var(--fm)',fontSize:11,color:'var(--t3)'}}>{fmtBig(c.casesPerOneMillion)}</td>
        </tr>)}
      </tbody></table></div>}
    </div>
  </>);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §H4 — PAGE: HOSPITAL LOCATOR & MAPS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const GMAPS_KEY = process.env.REACT_APP_GOOGLE_MAPS_KEY || '';
const HOSPITAL_COORDS = { lat: 12.9716, lng: 77.5946 }; // MG Road, Bengaluru
const HOSPITAL_ADDRESS = '12 MG Road, Bengaluru, Karnataka 560001';

const MAP_DARK_STYLE = [
  {elementType:'geometry',stylers:[{color:'#0c1322'}]},
  {elementType:'labels.text.stroke',stylers:[{color:'#0c1322'}]},
  {elementType:'labels.text.fill',stylers:[{color:'#9aa8c4'}]},
  {featureType:'administrative.locality',elementType:'labels.text.fill',stylers:[{color:'#9aa8c4'}]},
  {featureType:'poi',elementType:'labels.text.fill',stylers:[{color:'#9aa8c4'}]},
  {featureType:'poi.park',elementType:'geometry',stylers:[{color:'#1a2e1a'}]},
  {featureType:'poi.park',elementType:'labels.text.fill',stylers:[{color:'#6b9a76'}]},
  {featureType:'poi.medical',elementType:'geometry',stylers:[{color:'#1a2540'}]},
  {featureType:'road',elementType:'geometry',stylers:[{color:'#1e2d4a'}]},
  {featureType:'road',elementType:'geometry.stroke',stylers:[{color:'#131c30'}]},
  {featureType:'road',elementType:'labels.text.fill',stylers:[{color:'#6b7a9a'}]},
  {featureType:'road.highway',elementType:'geometry',stylers:[{color:'#283a5e'}]},
  {featureType:'road.highway',elementType:'geometry.stroke',stylers:[{color:'#0c1322'}]},
  {featureType:'road.highway',elementType:'labels.text.fill',stylers:[{color:'#9aa8c4'}]},
  {featureType:'transit',elementType:'geometry',stylers:[{color:'#1a2540'}]},
  {featureType:'transit.station',elementType:'labels.text.fill',stylers:[{color:'#9aa8c4'}]},
  {featureType:'water',elementType:'geometry',stylers:[{color:'#060b18'}]},
  {featureType:'water',elementType:'labels.text.fill',stylers:[{color:'#4a5875'}]},
  {featureType:'water',elementType:'labels.text.stroke',stylers:[{color:'#060b18'}]},
];

function useGoogleMaps(apiKey) {
  const [loaded, setLoaded] = useState(() => !!(window.google && window.google.maps));
  const [error, setError]   = useState(false);
  useEffect(() => {
    if (!apiKey) return;
    if (window.google && window.google.maps) { setLoaded(true); return; }
    if (document.querySelector('#gmaps-sdk')) return;
    const s = document.createElement('script');
    s.id = 'gmaps-sdk';
    s.async = true;
    window.__gmapsReady = () => { setLoaded(true); delete window.__gmapsReady; };
    s.onerror = () => setError(true);
    s.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,geometry&callback=__gmapsReady`;
    document.head.appendChild(s);
  }, [apiKey]);
  return { loaded, error };
}

function PageHospitalMap({ toast }) {
  const pts = useSel(s => s.patients);
  const mapRef          = useRef(null);
  const mapObj          = useRef(null);
  const dirRenderer     = useRef(null);
  const placeSvc        = useRef(null);
  const userMarkerRef   = useRef(null);
  const placeMarkersRef = useRef([]);

  const [userLoc,       setUserLoc]       = useState(null);
  const [nearbyPlaces,  setNearbyPlaces]  = useState([]);
  const [activeTab,     setActiveTab]     = useState('hospitals');
  const [routeInfo,     setRouteInfo]     = useState(null);
  const [routeSteps,    setRouteSteps]    = useState([]);
  const [selectedDest,  setSelectedDest]  = useState(null);
  const [loadingLoc,    setLoadingLoc]    = useState(false);
  const [loadingRoute,  setLoadingRoute]  = useState(false);
  const [loadingPlaces, setLoadingPlaces] = useState(false);
  const [travelMode,    setTravelMode]    = useState('DRIVING');
  const [showSteps,     setShowSteps]     = useState(false);

  const { loaded: mapsLoaded, error: mapsError } = useGoogleMaps(GMAPS_KEY);

  const clearPlaceMarkers = useCallback(() => {
    placeMarkersRef.current.forEach(m => m.setMap(null));
    placeMarkersRef.current = [];
  }, []);

  const searchNearby = useCallback((type, mapInstance) => {
    const mp = mapInstance || mapObj.current;
    if (!mp) return;
    const svc = placeSvc.current || new window.google.maps.places.PlacesService(mp);
    setLoadingPlaces(true);
    clearPlaceMarkers();
    svc.nearbySearch({ location: HOSPITAL_COORDS, radius: 5000, type }, (results, status) => {
      setLoadingPlaces(false);
      const OK = window.google.maps.places.PlacesServiceStatus.OK;
      if (status === OK && results) {
        const places = results.slice(0, 12).map(p => ({
          id:          p.place_id,
          name:        p.name,
          address:     p.vicinity || '',
          rating:      p.rating,
          ratingCount: p.user_ratings_total,
          open:        p.opening_hours?.open_now,
          lat:         p.geometry.location.lat(),
          lng:         p.geometry.location.lng(),
        }));
        setNearbyPlaces(places);
        const colors = { hospital: '#ff5252', pharmacy: '#00e676', doctor: '#ffab00' };
        const markerColor = colors[type] || '#448aff';
        places.forEach(pl => {
          const m = new window.google.maps.Marker({
            position: { lat: pl.lat, lng: pl.lng },
            map: mp,
            title: pl.name,
            icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: markerColor,
              fillOpacity: 0.85,
              strokeColor: '#fff',
              strokeWeight: 2,
            },
          });
          placeMarkersRef.current.push(m);
        });
      } else {
        setNearbyPlaces([]);
        if (status !== window.google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
          toast('Could not load nearby places. Verify your Maps API key has Places API enabled.', 'error');
        }
      }
    });
  }, [clearPlaceMarkers, toast]);

  // Initialise map once SDK loads
  useEffect(() => {
    if (!mapsLoaded || !mapRef.current || mapObj.current) return;
    const map = new window.google.maps.Map(mapRef.current, {
      center: HOSPITAL_COORDS,
      zoom: 14,
      styles: MAP_DARK_STYLE,
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: true,
      fullscreenControl: true,
      gestureHandling: 'cooperative',
    });
    mapObj.current = map;

    // Hospital pin (custom cross/plus icon)
    const svgPin = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="44" viewBox="0 0 36 44">
      <ellipse cx="18" cy="41" rx="7" ry="3" fill="rgba(0,0,0,0.4)"/>
      <path d="M18 2C9.7 2 3 8.7 3 17c0 12.5 15 25 15 25S33 29.5 33 17C33 8.7 26.3 2 18 2z" fill="#00e5ff" stroke="#fff" stroke-width="1.5"/>
      <rect x="14" y="10" width="8" height="14" rx="1" fill="white"/>
      <rect x="11" y="14" width="14" height="6" rx="1" fill="white"/>
      <rect x="15" y="11" width="6" height="12" rx="0.5" fill="#00b8d4"/>
      <rect x="12" y="15" width="12" height="4" rx="0.5" fill="#00b8d4"/>
    </svg>`;
    new window.google.maps.Marker({
      position: HOSPITAL_COORDS,
      map,
      title: 'MedVault Pro Hospital',
      icon: {
        url: 'data:image/svg+xml,' + encodeURIComponent(svgPin),
        scaledSize: new window.google.maps.Size(36, 44),
        anchor: new window.google.maps.Point(18, 44),
      },
      zIndex: 1000,
    });

    // Directions renderer with cyan route line
    const dr = new window.google.maps.DirectionsRenderer({
      suppressMarkers: false,
      polylineOptions: { strokeColor: '#00e5ff', strokeWeight: 5, strokeOpacity: 0.85 },
    });
    dr.setMap(map);
    dirRenderer.current = dr;

    placeSvc.current = new window.google.maps.places.PlacesService(map);
    searchNearby('hospital', map);
  }, [mapsLoaded, searchNearby]);

  const getMyLocation = () => {
    if (!navigator.geolocation) { toast('Geolocation is not supported by your browser.', 'error'); return; }
    setLoadingLoc(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLoc(loc);
        if (userMarkerRef.current) userMarkerRef.current.setMap(null);
        userMarkerRef.current = new window.google.maps.Marker({
          position: loc,
          map: mapObj.current,
          title: 'Your Location',
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 11,
            fillColor: '#00e676',
            fillOpacity: 0.9,
            strokeColor: '#fff',
            strokeWeight: 2.5,
          },
          zIndex: 999,
        });
        mapObj.current.panTo(loc);
        setLoadingLoc(false);
        toast('Location detected! You can now get directions.', 'success');
      },
      err => {
        setLoadingLoc(false);
        toast(err.code === 1 ? 'Location permission denied. Please allow access in browser settings.' : 'Could not detect your location.', 'error');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const getDirectionsTo = useCallback((destination, destName) => {
    if (!userLoc) { toast('Get your location first using "My Location".', 'warn'); return; }
    setLoadingRoute(true);
    setSelectedDest(destName);
    setRouteInfo(null);
    setRouteSteps([]);
    const ds = new window.google.maps.DirectionsService();
    ds.route(
      { origin: userLoc, destination, travelMode: window.google.maps.TravelMode[travelMode] },
      (result, status) => {
        setLoadingRoute(false);
        if (status === 'OK') {
          dirRenderer.current.setDirections(result);
          const leg = result.routes[0].legs[0];
          setRouteInfo({ distance: leg.distance.text, duration: leg.duration.text });
          setRouteSteps(leg.steps.map(s => ({
            instruction: s.instructions.replace(/<[^>]+>/g, ''),
            distance:    s.distance.text,
          })));
          toast(`Route found: ${leg.distance.text} · ~${leg.duration.text}`, 'success');
        } else {
          setSelectedDest(null);
          toast('Could not find a route. Try a different travel mode.', 'error');
        }
      }
    );
  }, [userLoc, travelMode, toast]);

  const openInGoogleMaps = (lat, lng, name) => {
    const base = 'https://www.google.com/maps/dir/';
    const url  = userLoc
      ? `${base}${userLoc.lat},${userLoc.lng}/${lat},${lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleTabChange = tab => {
    setActiveTab(tab);
    setNearbyPlaces([]);
    setRouteInfo(null); setRouteSteps([]); setSelectedDest(null); setShowSteps(false);
    if (dirRenderer.current) dirRenderer.current.setDirections({ routes: [] });
    searchNearby({ hospitals: 'hospital', pharmacies: 'pharmacy', emergency: 'hospital', clinics: 'doctor' }[tab]);
  };

  const clearRoute = () => {
    setRouteInfo(null); setRouteSteps([]); setSelectedDest(null); setShowSteps(false);
    if (dirRenderer.current) dirRenderer.current.setDirections({ routes: [] });
  };

  // ── No API key: show setup card + feature preview ──────────────────────────
  if (!GMAPS_KEY) return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="pnl map-no-key">
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--acc-d)', border: '2px solid rgba(0,229,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <IC.Map sz={32} c="var(--acc)" />
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>Hospital Locator &amp; Route Navigation</h2>
        <p style={{ color: 'var(--t3)', fontSize: 14, maxWidth: 520, margin: '0 auto 24px', lineHeight: 1.6 }}>
          Add a Google Maps API key to enable the live interactive map with GPS routing, nearby hospitals, pharmacies and step-by-step directions.
        </p>
        <div className="map-key-hint">
          <div style={{ fontSize: 10, color: 'var(--t4)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>Add to your .env file</div>
          <code style={{ fontFamily: 'var(--fm)', color: 'var(--acc)', fontSize: 13 }}>REACT_APP_GOOGLE_MAPS_KEY=AIzaSy…</code>
        </div>
        <div style={{ fontSize: 12, color: 'var(--t4)', marginTop: 8 }}>
          Get a free key at <strong style={{ color: 'var(--t2)' }}>console.cloud.google.com</strong>
          &nbsp;→ Enable <em>Maps JavaScript API</em>, <em>Places API</em> &amp; <em>Directions API</em>
        </div>
      </div>
      <div className="stats" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
        {[
          { label: 'Live Dark Map',    desc: 'Custom dark-themed interactive map',  icon: IC.Map,       c: 'cy' },
          { label: 'GPS Location',     desc: 'One-click current location detection', icon: IC.Activity,  c: 'gn' },
          { label: 'Turn-by-Turn Nav', desc: 'Driving · Walking · Transit · Cycling',icon: IC.ChevRight, c: 'yl' },
          { label: 'Nearby Places',    desc: 'Hospitals, pharmacies, clinics, ERs',  icon: IC.Building,  c: 'pr' },
        ].map((f, i) => (
          <div key={i} className="scard">
            <div className="scard-h"><div className={`scard-ic ${f.c}`}><f.icon sz={18} /></div></div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{f.label}</div>
            <div className="slab">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );

  if (mapsError) return (
    <div className="pnl" style={{ padding: 40, textAlign: 'center' }}>
      <IC.Alert sz={40} c="var(--red)" />
      <h3 style={{ marginTop: 12, color: 'var(--red)' }}>Maps API failed to load</h3>
      <p style={{ color: 'var(--t4)', fontSize: 13, marginTop: 6 }}>Check your API key and ensure Maps JavaScript + Places + Directions APIs are enabled.</p>
    </div>
  );

  const TABS = [
    { id: 'hospitals',  label: 'Hospitals',  dot: 'var(--red)' },
    { id: 'pharmacies', label: 'Pharmacies', dot: 'var(--grn)' },
    { id: 'emergency',  label: 'Emergency',  dot: 'var(--ylw)' },
    { id: 'clinics',    label: 'Clinics',    dot: 'var(--acc)' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Stats bar ───────────────────────────────────────────────────────── */}
      <div className="stats" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: 0 }}>
        <div className="scard">
          <div className="scard-h"><div className="scard-ic cy"><IC.Map sz={18} /></div></div>
          <div className="sval" style={{ fontSize: 20 }}>BLR</div>
          <div className="slab">Hospital Campus · Bengaluru</div>
        </div>
        <div className="scard">
          <div className="scard-h"><div className="scard-ic gn"><IC.Building sz={18} /></div></div>
          <div className="sval">{nearbyPlaces.length || '—'}</div>
          <div className="slab">Nearby Places Loaded</div>
        </div>
        <div className="scard">
          <div className="scard-h"><div className="scard-ic yl"><IC.Clock sz={18} /></div></div>
          <div className="sval" style={{ fontSize: routeInfo ? 20 : 26 }}>{routeInfo ? routeInfo.duration : '—'}</div>
          <div className="slab">{routeInfo ? 'Est. Travel Time' : 'Route duration'}</div>
        </div>
        <div className="scard">
          <div className="scard-h"><div className="scard-ic pr"><IC.TrendUp sz={18} /></div></div>
          <div className="sval" style={{ fontSize: routeInfo ? 20 : 26 }}>{routeInfo ? routeInfo.distance : '—'}</div>
          <div className="slab">{routeInfo ? `Distance · ${travelMode.charAt(0) + travelMode.slice(1).toLowerCase()}` : 'Route distance'}</div>
        </div>
      </div>

      {/* ── Main grid: map + sidebar ─────────────────────────────────────────── */}
      <div className="map-layout">

        {/* MAP PANEL */}
        <div className="pnl" style={{ overflow: 'hidden' }}>
          {/* Toolbar */}
          <div className="pnl-h" style={{ flexWrap: 'wrap', gap: 8 }}>
            <span className="pnl-t"><IC.Map sz={15} c="var(--acc)" />Hospital Locator &amp; Route Navigation</span>
            <div style={{ display: 'flex', gap: 8, marginLeft: 'auto', flexWrap: 'wrap' }}>
              <select
                className="fsel"
                style={{ width: 130, padding: '5px 8px', fontSize: 11 }}
                value={travelMode}
                onChange={e => setTravelMode(e.target.value)}
              >
                <option value="DRIVING">🚗 Driving</option>
                <option value="WALKING">🚶 Walking</option>
                <option value="TRANSIT">🚌 Transit</option>
                <option value="BICYCLING">🚲 Cycling</option>
              </select>
              <button
                className="btn btn-s btn-sm"
                onClick={getMyLocation}
                disabled={loadingLoc || !mapsLoaded}
                title="Detect your GPS location"
              >
                {loadingLoc
                  ? <><span className="spin" style={{ width: 11, height: 11 }} />Locating…</>
                  : <><IC.Activity sz={13} />My Location</>}
              </button>
              <button
                className="btn btn-p btn-sm"
                onClick={() => getDirectionsTo(HOSPITAL_COORDS, 'MedVault Pro Hospital')}
                disabled={loadingRoute || !userLoc}
                title={!userLoc ? 'Detect your location first' : 'Get route to hospital'}
              >
                {loadingRoute
                  ? <><span className="spin" style={{ width: 11, height: 11 }} />Routing…</>
                  : <><IC.Map sz={13} />Route to Hospital</>}
              </button>
              {routeInfo && (
                <button className="btn btn-d btn-sm" onClick={clearRoute}>
                  <IC.Close sz={13} />Clear
                </button>
              )}
            </div>
          </div>

          {/* Loading state */}
          {!mapsLoaded && (
            <div className="ldg" style={{ height: 460 }}>
              <span className="spin" />Loading Google Maps…
            </div>
          )}
          {/* Map canvas */}
          <div ref={mapRef} className="map-container" style={{ display: mapsLoaded ? 'block' : 'none' }} />

          {/* Route info bar */}
          {routeInfo && (
            <div className="map-route-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: 'var(--t4)', marginBottom: 4 }}>
                    Route to <strong style={{ color: 'var(--t1)' }}>{selectedDest}</strong>
                  </div>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--fm)', fontWeight: 700, color: 'var(--acc)', fontSize: 17 }}>{routeInfo.distance}</span>
                    <span style={{ fontFamily: 'var(--fm)', color: 'var(--grn)', fontSize: 17 }}>{routeInfo.duration}</span>
                    <span style={{ fontSize: 11, color: 'var(--t4)' }}>
                      {travelMode === 'DRIVING' ? '🚗' : travelMode === 'WALKING' ? '🚶' : travelMode === 'TRANSIT' ? '🚌' : '🚲'}
                      &nbsp;{travelMode.charAt(0) + travelMode.slice(1).toLowerCase()}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-s btn-sm" onClick={() => setShowSteps(s => !s)}>
                    <IC.Clipboard sz={12} />{showSteps ? 'Hide' : 'Steps'} ({routeSteps.length})
                  </button>
                  <button
                    className="btn btn-g btn-sm"
                    onClick={() => openInGoogleMaps(HOSPITAL_COORDS.lat, HOSPITAL_COORDS.lng, 'MedVault Pro Hospital')}
                  >
                    <IC.Globe sz={12} />Open in Maps
                  </button>
                </div>
              </div>

              {showSteps && routeSteps.length > 0 && (
                <div className="map-route-steps">
                  {routeSteps.map((step, i) => (
                    <div key={i} className="map-step">
                      <span className="map-step-num">{i + 1}</span>
                      <span className="map-step-text">{step.instruction}</span>
                      <span className="map-step-dist">{step.distance}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="map-sidebar">
          {/* Hospital info card */}
          <div className="map-hospital-card">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--acc-d)', border: '1px solid rgba(0,229,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <IC.Building sz={20} c="var(--acc)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>MedVault Pro Hospital</div>
                <div style={{ fontSize: 11, color: 'var(--grn)', marginTop: 2 }}>● Open · 24 × 7 Emergency</div>
              </div>
            </div>
            <div style={{ fontSize: 11, color: 'var(--t4)', marginBottom: 12, lineHeight: 1.6, display: 'flex', gap: 5 }}>
              <IC.Map sz={11} c="var(--t4)" style={{ flexShrink: 0, marginTop: 2 }} />
              {HOSPITAL_ADDRESS}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn btn-p btn-sm"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => getDirectionsTo(HOSPITAL_COORDS, 'MedVault Pro Hospital')}
                disabled={!userLoc || loadingRoute}
              >
                <IC.Activity sz={12} />Get Directions
              </button>
              <button
                className="btn btn-s btn-sm"
                onClick={() => openInGoogleMaps(HOSPITAL_COORDS.lat, HOSPITAL_COORDS.lng, 'MedVault Pro Hospital')}
              >
                <IC.Globe sz={12} />Maps
              </button>
            </div>
          </div>

          {/* Category tabs */}
          <div className="tabs" style={{ padding: '0 4px', borderBottom: '1px solid var(--brd)' }}>
            {TABS.map(t => (
              <button
                key={t.id}
                className={`tab ${activeTab === t.id ? 'on' : ''}`}
                style={{ fontSize: 11, padding: '9px 10px' }}
                onClick={() => handleTabChange(t.id)}
              >
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.dot, display: 'inline-block', marginRight: 5, verticalAlign: 'middle' }} />
                {t.label}
              </button>
            ))}
          </div>

          {/* Place list */}
          <div className="map-place-list">
            {loadingPlaces && <div className="ldg"><span className="spin" />Finding places…</div>}
            {!loadingPlaces && nearbyPlaces.length === 0 && (
              <div style={{ padding: 28, textAlign: 'center', color: 'var(--t4)', fontSize: 12 }}>
                <IC.Map sz={28} c="var(--brd)" style={{ display: 'block', margin: '0 auto 8px' }} />
                No places found in this category
              </div>
            )}
            {nearbyPlaces.map((place, i) => (
              <div key={place.id || i} className="map-place-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 3 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, flex: 1, paddingRight: 8, lineHeight: 1.3 }}>{place.name}</div>
                  {place.open !== undefined && (
                    <span style={{ fontSize: 10, color: place.open ? 'var(--grn)' : 'var(--red)', fontWeight: 700, whiteSpace: 'nowrap', marginTop: 1 }}>
                      {place.open ? '● Open' : '○ Closed'}
                    </span>
                  )}
                </div>
                {place.address && (
                  <div style={{ fontSize: 11, color: 'var(--t4)', marginBottom: 5, lineHeight: 1.4 }}>{place.address}</div>
                )}
                {place.rating && (
                  <div style={{ fontSize: 11, color: 'var(--ylw)', marginBottom: 8 }}>
                    {'★'.repeat(Math.round(place.rating))}{'☆'.repeat(5 - Math.round(place.rating))}
                    <span style={{ color: 'var(--t4)', marginLeft: 4 }}>
                      {place.rating.toFixed(1)}{place.ratingCount ? ` (${place.ratingCount})` : ''}
                    </span>
                  </div>
                )}
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    className="btn btn-p btn-sm"
                    style={{ flex: 1, justifyContent: 'center', fontSize: 10 }}
                    onClick={() => getDirectionsTo({ lat: place.lat, lng: place.lng }, place.name)}
                    disabled={!userLoc || loadingRoute}
                    title={!userLoc ? 'Detect your location first' : `Route to ${place.name}`}
                  >
                    <IC.Activity sz={11} />Directions
                  </button>
                  <button
                    className="btn btn-s btn-sm"
                    style={{ fontSize: 10 }}
                    onClick={() => openInGoogleMaps(place.lat, place.lng, place.name)}
                  >
                    <IC.Globe sz={11} />Maps
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Patient addresses */}
          <div style={{ borderTop: '1px solid var(--brd)', padding: '12px 16px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--t4)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 5 }}>
              <IC.Patients sz={11} />Patient Home Addresses
            </div>
            <div className="map-pat-addr">
              {pts.slice(0, 8).map(p => (
                <div key={p.id} className="map-pat-row">
                  <div style={{ fontSize: 11, flex: 1, color: 'var(--t3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <span style={{ color: 'var(--t1)', fontWeight: 600 }}>{p.name.split(' ')[0]}</span>
                    <span style={{ color: 'var(--t4)' }}> · {p.address}</span>
                  </div>
                  <button
                    className="btn btn-g btn-sm"
                    style={{ padding: '3px 7px', fontSize: 10, flexShrink: 0 }}
                    onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`, '_blank', 'noopener,noreferrer')}
                    title={`View ${p.name}'s address on Maps`}
                  >
                    <IC.Map sz={10} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ━━━ ROOT EXPORT ━━━
export default function Healthcare(){
  return<Shell/>;
}
