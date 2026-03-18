import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const hotspots = [
  { name: "Delhi NCR", state: "Delhi", x: 48, y: 28, riskLevel: "critical", cases: 127 },
  { name: "Mumbai Metro", state: "Maharashtra", x: 35, y: 55, riskLevel: "high", cases: 89 },
  { name: "Bengaluru Tech", state: "Karnataka", x: 42, y: 72, riskLevel: "high", cases: 67 },
  { name: "Chennai Port", state: "Tamil Nadu", x: 55, y: 78, riskLevel: "medium", cases: 45 },
  { name: "Kolkata Industrial", state: "West Bengal", x: 72, y: 42, riskLevel: "high", cases: 78 },
  { name: "Hyderabad Infra", state: "Telangana", x: 45, y: 62, riskLevel: "critical", cases: 112 },
  { name: "Gujarat Corridor", state: "Gujarat", x: 25, y: 38, riskLevel: "medium", cases: 34 },
];

const politicians = [
  {
    name: "Rajesh Kumar Singh",
    position: "Member of Parliament",
    party: "National Democratic Alliance",
    state: "Uttar Pradesh",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Rajesh",
    riskScore: 87,
    officialSalary: 200000,
    declaredAssets: 450000000,
    pendingCases: 3,
    trend: "up",
  },
  {
    name: "Priya Sharma",
    position: "State Minister",
    party: "Opposition Coalition",
    state: "Maharashtra",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Priya",
    riskScore: 62,
    officialSalary: 175000,
    declaredAssets: 89000000,
    pendingCases: 1,
    trend: "stable",
  },
  {
    name: "Amit Verma",
    position: "MLA",
    party: "Regional Party",
    state: "Karnataka",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Amit",
    riskScore: 94,
    officialSalary: 125000,
    declaredAssets: 780000000,
    pendingCases: 7,
    trend: "up",
  },
  {
    name: "Sunita Reddy",
    position: "Cabinet Minister",
    party: "National Democratic Alliance",
    state: "Telangana",
    avatar: "https://api.dicebear.com/7.x/personas/svg?seed=Sunita",
    riskScore: 45,
    officialSalary: 200000,
    declaredAssets: 35000000,
    pendingCases: 0,
    trend: "down",
  },
];

const tenders = [
  {
    agency: "National Highways Authority",
    contractValue: 2850000000,
    bidderCount: 1,
    redFlag: "Single Bid Submission",
    redFlagSeverity: "critical",
    date: "2024-01-15",
    location: "Maharashtra",
  },
  {
    agency: "Delhi Development Authority",
    contractValue: 1450000000,
    bidderCount: 2,
    redFlag: "Price Manipulation Pattern",
    redFlagSeverity: "critical",
    date: "2024-01-14",
    location: "Delhi",
  },
  {
    agency: "Indian Railways - Eastern Zone",
    contractValue: 890000000,
    bidderCount: 3,
    redFlag: "Bidder Cartel Suspected",
    redFlagSeverity: "high",
    date: "2024-01-13",
    location: "West Bengal",
  },
  {
    agency: "Mumbai Metropolitan Region",
    contractValue: 2100000000,
    bidderCount: 4,
    redFlag: "Unusual Timeline Deviation",
    redFlagSeverity: "medium",
    date: "2024-01-12",
    location: "Maharashtra",
  },
  {
    agency: "Karnataka State Infrastructure",
    contractValue: 560000000,
    bidderCount: 1,
    redFlag: "Emergency Clause Misuse",
    redFlagSeverity: "critical",
    date: "2024-01-11",
    location: "Karnataka",
  },
  {
    agency: "Tamil Nadu Power Corporation",
    contractValue: 1200000000,
    bidderCount: 5,
    redFlag: "Technical Specification Bias",
    redFlagSeverity: "high",
    date: "2024-01-10",
    location: "Tamil Nadu",
  },
];

export async function GET() {
  try {
    // Clean up existing data
    await prisma.hotspot.deleteMany({});
    await prisma.politician.deleteMany({});
    await prisma.tender.deleteMany({});

    // Seed data
    await prisma.hotspot.createMany({ data: hotspots });
    await prisma.politician.createMany({ data: politicians });
    await prisma.tender.createMany({ data: tenders });

    return NextResponse.json({ message: "Seed successful!" }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
