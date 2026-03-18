"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Map,
  TrendingUp,
  FileSearch,
  Eye,
  Search,
  AlertTriangle,
  Building2,
  IndianRupee,
  Users,
  ChevronRight,
  X,
  Command,
  Shield,
  Activity,
  BarChart3,
  Clock,
  AlertCircle,
  CheckCircle2,
  Menu,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

// Types
interface Hotspot {
  id: string;
  name: string;
  state: string;
  x: number;
  y: number;
  riskLevel: "critical" | "high" | "medium";
  cases: number;
}

interface Politician {
  id: string;
  name: string;
  position: string;
  party: string;
  state: string;
  avatar: string;
  riskScore: number;
  officialSalary: number;
  declaredAssets: number;
  pendingCases: number;
  trend: "up" | "down" | "stable";
}

interface Tender {
  id: string;
  agency: string;
  contractValue: number;
  bidderCount: number;
  redFlag: string;
  redFlagSeverity: "critical" | "high" | "medium" | "low";
  date: string;
  location: string;
}

// Mock Data
const hotspots: Hotspot[] = [
  { id: "1", name: "Delhi NCR", state: "Delhi", x: 48, y: 28, riskLevel: "critical", cases: 127 },
  { id: "2", name: "Mumbai Metro", state: "Maharashtra", x: 35, y: 55, riskLevel: "high", cases: 89 },
  { id: "3", name: "Bengaluru Tech", state: "Karnataka", x: 42, y: 72, riskLevel: "high", cases: 67 },
  { id: "4", name: "Chennai Port", state: "Tamil Nadu", x: 55, y: 78, riskLevel: "medium", cases: 45 },
  { id: "5", name: "Kolkata Industrial", state: "West Bengal", x: 72, y: 42, riskLevel: "high", cases: 78 },
  { id: "6", name: "Hyderabad Infra", state: "Telangana", x: 45, y: 62, riskLevel: "critical", cases: 112 },
  { id: "7", name: "Gujarat Corridor", state: "Gujarat", x: 25, y: 38, riskLevel: "medium", cases: 34 },
];

const politicians: Politician[] = [
  {
    id: "1",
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
    id: "2",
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
    id: "3",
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
    id: "4",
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

const tenders: Tender[] = [
  {
    id: "1",
    agency: "National Highways Authority",
    contractValue: 2850000000,
    bidderCount: 1,
    redFlag: "Single Bid Submission",
    redFlagSeverity: "critical",
    date: "2024-01-15",
    location: "Maharashtra",
  },
  {
    id: "2",
    agency: "Delhi Development Authority",
    contractValue: 1450000000,
    bidderCount: 2,
    redFlag: "Price Manipulation Pattern",
    redFlagSeverity: "critical",
    date: "2024-01-14",
    location: "Delhi",
  },
  {
    id: "3",
    agency: "Indian Railways - Eastern Zone",
    contractValue: 890000000,
    bidderCount: 3,
    redFlag: "Bidder Cartel Suspected",
    redFlagSeverity: "high",
    date: "2024-01-13",
    location: "West Bengal",
  },
  {
    id: "4",
    agency: "Mumbai Metropolitan Region",
    contractValue: 2100000000,
    bidderCount: 4,
    redFlag: "Unusual Timeline Deviation",
    redFlagSeverity: "medium",
    date: "2024-01-12",
    location: "Maharashtra",
  },
  {
    id: "5",
    agency: "Karnataka State Infrastructure",
    contractValue: 560000000,
    bidderCount: 1,
    redFlag: "Emergency Clause Misuse",
    redFlagSeverity: "critical",
    date: "2024-01-11",
    location: "Karnataka",
  },
  {
    id: "6",
    agency: "Tamil Nadu Power Corporation",
    contractValue: 1200000000,
    bidderCount: 5,
    redFlag: "Technical Specification Bias",
    redFlagSeverity: "high",
    date: "2024-01-10",
    location: "Tamil Nadu",
  },
];

// Utility Functions
const formatCurrency = (value: number): string => {
  if (value >= 100000000) {
    return `₹${(value / 100000000).toFixed(1)}Cr`;
  } else if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)}L`;
  }
  return `₹${value.toLocaleString("en-IN")}`;
};

const getRiskColor = (score: number): string => {
  if (score >= 80) return "text-red-500";
  if (score >= 60) return "text-orange-500";
  if (score >= 40) return "text-yellow-500";
  return "text-green-500";
};

const getRiskGradient = (score: number): string => {
  if (score >= 80) return "risk-gradient-critical";
  if (score >= 60) return "risk-gradient-high";
  if (score >= 40) return "risk-gradient-medium";
  return "risk-gradient-low";
};

const getSeverityColor = (severity: string): string => {
  switch (severity) {
    case "critical":
      return "bg-red-500/20 text-red-400 border-red-500/30";
    case "high":
      return "bg-orange-500/20 text-orange-400 border-orange-500/30";
    case "medium":
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    default:
      return "bg-green-500/20 text-green-400 border-green-500/30";
  }
};

// Sidebar Component
interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

function Sidebar({ activeView, setActiveView, isCollapsed, setIsCollapsed }: SidebarProps) {
  const navItems = [
    { id: "map", label: "Map View", icon: Map },
    { id: "financial", label: "Financial Discrepancies", icon: TrendingUp },
    { id: "tenders", label: "Tender Scrutiny", icon: FileSearch },
    { id: "watchlist", label: "My Watchlist", icon: Eye },
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 72 : 240 }}
      className="hidden md:flex flex-col h-screen sticky top-0 bg-sidebar border-r border-sidebar-border z-40"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 border-b border-sidebar-border">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden"
            >
              <h1 className="font-display text-lg font-bold text-gradient-gold whitespace-nowrap">
                CID
              </h1>
              <p className="text-xs text-muted-foreground whitespace-nowrap">
                Corruption Intelligence
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
              "hover:bg-sidebar-accent group relative",
              activeView === item.id
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon
              className={cn(
                "w-5 h-5 flex-shrink-0 transition-colors",
                activeView === item.id ? "text-primary" : "group-hover:text-primary"
              )}
            />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="text-sm font-medium whitespace-nowrap overflow-hidden"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            {activeView === item.id && (
              <ChevronRight className="w-4 h-4 ml-auto text-primary" />
            )}
          </button>
        ))}
      </nav>

      {/* Collapse Button */}
      <div className="p-3 border-t border-sidebar-border">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors"
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight className="w-5 h-5" />
          </motion.div>
        </button>
      </div>
    </motion.aside>
  );
}

// Mobile Header
interface MobileHeaderProps {
  onMenuClick: () => void;
  onSearchClick: () => void;
}

function MobileHeader({ onMenuClick, onSearchClick }: MobileHeaderProps) {
  return (
    <header className="md:hidden sticky top-0 z-50 glass-strong border-b border-border">
      <div className="flex items-center justify-between p-3">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <Menu className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-gradient-gold">CID</span>
        </div>
        <button
          onClick={onSearchClick}
          className="p-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <Search className="w-5 h-5 text-foreground" />
        </button>
      </div>
    </header>
  );
}

// Mobile Navigation Sheet
interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

function MobileNav({ isOpen, onClose, activeView, setActiveView }: MobileNavProps) {
  const navItems = [
    { id: "map", label: "Map View", icon: Map },
    { id: "financial", label: "Financial Discrepancies", icon: TrendingUp },
    { id: "tenders", label: "Tender Scrutiny", icon: FileSearch },
    { id: "watchlist", label: "My Watchlist", icon: Eye },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-strong border-border sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-gradient-gold">
            Navigation
          </DialogTitle>
        </DialogHeader>
        <nav className="space-y-1 py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id);
                onClose();
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                activeView === item.id
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </DialogContent>
    </Dialog>
  );
}

// Hero Section with India Map
function HeroSection({ hotspots }: { hotspots: Hotspot[] }) {
  return (
    <Card className="glow-border glass overflow-hidden col-span-full lg:col-span-2">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-display text-xl text-gradient-gold">
              Live Threat Map
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time corruption hotspots across India
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary">
            <Activity className="w-3 h-3 mr-1" />
            Live
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative w-full aspect-[4/3] md:aspect-[16/10] map-container rounded-lg overflow-hidden bg-charcoal-dark">
          {/* India Map SVG */}
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Simplified India outline */}
            <path
              d="M40 5 L55 8 L65 15 L75 20 L80 30 L78 40 L85 50 L80 60 L75 70 L65 78 L55 82 L45 80 L35 75 L30 65 L25 55 L20 45 L25 35 L30 25 L35 15 Z"
              fill="rgba(212, 175, 55, 0.05)"
              stroke="rgba(212, 175, 55, 0.2)"
              strokeWidth="0.5"
              className="transition-all duration-300"
            />
            
            {/* State borders approximation */}
            <path
              d="M40 5 L55 8 L65 15 L75 20 L80 30"
              fill="none"
              stroke="rgba(212, 175, 55, 0.1)"
              strokeWidth="0.2"
              strokeDasharray="1,1"
            />
            <path
              d="M35 35 L50 30 L60 35 L70 40"
              fill="none"
              stroke="rgba(212, 175, 55, 0.1)"
              strokeWidth="0.2"
              strokeDasharray="1,1"
            />
            <path
              d="M30 50 L45 55 L55 50 L65 55 L75 50"
              fill="none"
              stroke="rgba(212, 175, 55, 0.1)"
              strokeWidth="0.2"
              strokeDasharray="1,1"
            />
            
            {/* Hotspots */}
            {hotspots.map((hotspot) => (
              <g key={hotspot.id}>
                {/* Outer pulse ring */}
                <circle
                  cx={hotspot.x}
                  cy={hotspot.y}
                  r="4"
                  fill="none"
                  stroke={hotspot.riskLevel === "critical" ? "#DC2626" : hotspot.riskLevel === "high" ? "#F59E0B" : "#10B981"}
                  strokeWidth="0.3"
                  opacity="0.5"
                  className={cn(
                    hotspot.riskLevel === "critical" ? "animate-ping" : ""
                  )}
                  style={{ animationDuration: "2s" }}
                />
                {/* Inner hotspot */}
                <circle
                  cx={hotspot.x}
                  cy={hotspot.y}
                  r="2"
                  fill={hotspot.riskLevel === "critical" ? "#DC2626" : hotspot.riskLevel === "high" ? "#F59E0B" : "#10B981"}
                  className={cn(
                    hotspot.riskLevel === "critical" ? "pulse-danger" : "pulse-hotspot"
                  )}
                />
                {/* Label */}
                <text
                  x={hotspot.x}
                  y={hotspot.y + 6}
                  fontSize="2"
                  fill="#9CA3AF"
                  textAnchor="middle"
                  className="select-none"
                >
                  {hotspot.cases}
                </text>
              </g>
            ))}
          </svg>

          {/* Legend */}
          <div className="absolute bottom-3 left-3 flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-muted-foreground">Critical</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-muted-foreground">High</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-muted-foreground">Medium</span>
            </div>
          </div>

          {/* Stats Overlay */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <div className="glass rounded-lg px-3 py-2 text-center">
              <p className="text-2xl font-bold text-primary">552</p>
              <p className="text-xs text-muted-foreground">Active Cases</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Politician Profile Card
interface PoliticianCardProps {
  politician: Politician;
}

function PoliticianCard({ politician }: PoliticianCardProps) {
  const assetMultiplier = politician.declaredAssets / politician.officialSalary / 12; // Years of salary

  return (
    <Card className="glow-border glass hover-lift transition-all duration-300">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="w-12 h-12 border-2 border-primary/20">
            <AvatarImage src={politician.avatar} alt={politician.name} />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {politician.name.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground truncate">{politician.name}</h3>
              <div className="flex items-center gap-1">
                {politician.trend === "up" && (
                  <TrendingUp className="w-4 h-4 text-red-500" />
                )}
                {politician.trend === "down" && (
                  <TrendingUp className="w-4 h-4 text-green-500 rotate-180" />
                )}
              </div>
            </div>
            <p className="text-xs text-muted-foreground truncate">{politician.position}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs border-border">
                {politician.party.substring(0, 15)}...
              </Badge>
              <span className="text-xs text-muted-foreground">{politician.state}</span>
            </div>
          </div>
        </div>

        {/* Risk Score */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Corruption Risk Score</span>
            <span className={cn("font-bold text-lg", getRiskColor(politician.riskScore))}>
              {politician.riskScore}
            </span>
          </div>
          <div className="h-2 rounded-full bg-charcoal overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-500", getRiskGradient(politician.riskScore))}
              style={{ width: `${politician.riskScore}%` }}
            />
          </div>
        </div>

        {/* Assets vs Salary */}
        <div className="mt-4 p-3 rounded-lg bg-white/5 border border-border">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <IndianRupee className="w-3.5 h-3.5" />
              <span>Official Salary</span>
            </div>
            <span className="text-sm font-medium">{formatCurrency(politician.officialSalary)}/mo</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Building2 className="w-3.5 h-3.5" />
              <span>Declared Assets</span>
            </div>
            <span className="text-sm font-medium text-primary">{formatCurrency(politician.declaredAssets)}</span>
          </div>
          <Separator className="my-2 bg-border" />
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Asset Multiplier</span>
            <Badge
              variant="outline"
              className={cn(
                "text-xs",
                assetMultiplier > 100 ? "border-red-500/30 text-red-400 badge-glow-danger" :
                assetMultiplier > 50 ? "border-orange-500/30 text-orange-400" :
                "border-border text-muted-foreground"
              )}
            >
              {assetMultiplier.toFixed(0)}x Salary
            </Badge>
          </div>
        </div>

        {/* Pending Cases */}
        {politician.pendingCases > 0 && (
          <div className="mt-3 flex items-center gap-2 text-sm text-red-400">
            <AlertCircle className="w-4 h-4" />
            <span>{politician.pendingCases} pending case{politician.pendingCases > 1 ? "s" : ""}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Tender Row
interface TenderRowProps {
  tender: Tender;
}

function TenderRow({ tender }: TenderRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="group p-4 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] border border-transparent hover:border-border transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <h4 className="font-medium text-foreground truncate">{tender.agency}</h4>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{tender.location}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {tender.date}
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="font-semibold text-primary">{formatCurrency(tender.contractValue)}</p>
          <p className="text-xs text-muted-foreground">{tender.bidderCount} bidder{tender.bidderCount > 1 ? "s" : ""}</p>
        </div>
      </div>
      
      <div className="mt-3 flex items-center justify-between">
        <Badge
          variant="outline"
          className={cn("text-xs", getSeverityColor(tender.redFlagSeverity))}
        >
          <AlertTriangle className="w-3 h-3 mr-1" />
          {tender.redFlag}
        </Badge>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs text-muted-foreground hover:text-primary"
        >
          View Details
          <ChevronRight className="w-3 h-3 ml-1" />
        </Button>
      </div>
    </motion.div>
  );
}

// Command Search Dialog
interface CommandSearchProps {
  isOpen: boolean;
  onClose: () => void;
  politicians: Politician[];
  hotspots: Hotspot[];
}

function CommandSearch({ isOpen, onClose, politicians, hotspots }: CommandSearchProps) {
  const [search, setSearch] = useState("");

  const searchData = [
    ...politicians.map(p => ({ type: "politician" as const, ...p })),
    ...hotspots.map(h => ({ type: "hotspot" as const, ...h })),
  ].filter(item => 
    search.length > 0 && (
      ("name" in item && item.name.toLowerCase().includes(search.toLowerCase())) ||
      ("state" in item && item.state.toLowerCase().includes(search.toLowerCase()))
    )
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="command-palette sm:max-w-xl p-0 overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-border">
          <Search className="w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by MP, MLA, or District..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-foreground placeholder:text-muted-foreground"
            autoFocus
          />
          <kbd className="hidden sm:inline-flex h-6 items-center gap-1 rounded border border-border bg-white/5 px-2 text-xs text-muted-foreground">
            ESC
          </kbd>
        </div>
        <ScrollArea className="max-h-80">
          {search.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <Search className="w-8 h-8 mx-auto mb-3 opacity-50" />
              <p className="text-sm">Start typing to search politicians, districts, or hotspots</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-white/5">Delhi</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-white/5">Maharashtra</Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-white/5">Karnataka</Badge>
              </div>
            </div>
          ) : searchData.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              <AlertCircle className="w-8 h-8 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No results found for &quot;{search}&quot;</p>
            </div>
          ) : (
            <div className="p-2">
              {searchData.map((item, index) => (
                <button
                  key={`${item.type}-${index}`}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors text-left"
                  onClick={onClose}
                >
                  {item.type === "politician" ? (
                    <>
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={item.avatar} />
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {item.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.position} • {item.state}</p>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          "ml-auto text-xs",
                          item.riskScore >= 80 ? "border-red-500/30 text-red-400" :
                          item.riskScore >= 60 ? "border-orange-500/30 text-orange-400" :
                          "border-border text-muted-foreground"
                        )}
                      >
                        Risk: {item.riskScore}
                      </Badge>
                    </>
                  ) : (
                    <>
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                        <Map className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.state} • {item.cases} cases</p>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          "ml-auto text-xs",
                          item.riskLevel === "critical" ? "border-red-500/30 text-red-400" :
                          item.riskLevel === "high" ? "border-orange-500/30 text-orange-400" :
                          "border-green-500/30 text-green-400"
                        )}
                      >
                        {item.riskLevel}
                      </Badge>
                    </>
                  )}
                </button>
              ))}
            </div>
          )}
        </ScrollArea>
        <div className="border-t border-border p-3 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-border">↑</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-border">↓</kbd>
              to navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-border">↵</kbd>
              to select
            </span>
          </div>
          <span>{searchData.length} results</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Stats Cards
function StatsCards() {
  const stats = [
    {
      title: "Active Investigations",
      value: "1,247",
      change: "+12%",
      icon: Activity,
      trend: "up",
    },
    {
      title: "High-Risk Officials",
      value: "89",
      change: "+5",
      icon: AlertTriangle,
      trend: "up",
    },
    {
      title: "Cases Resolved",
      value: "342",
      change: "+28%",
      icon: CheckCircle2,
      trend: "up",
    },
    {
      title: "Assets Traced",
      value: "₹4.2Cr",
      change: "+15%",
      icon: BarChart3,
      trend: "up",
    },
  ];

  return (
    <>
      {stats.map((stat, index) => (
        <Card key={index} className="glow-border glass">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <Badge
                variant="outline"
                className="border-green-500/30 text-green-400"
              >
                {stat.change}
              </Badge>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

// Main Dashboard Component
export default function CorruptionIntelligenceDashboard() {
  const [activeView, setActiveView] = useState("map");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [politicians, setPoliticians] = useState<Politician[]>([]);
  const [tenders, setTenders] = useState<Tender[]>([]);

  useEffect(() => {
    fetch('/api/data').then(res => res.json()).then(data => {
      if (data.hotspots) setHotspots(data.hotspots);
      if (data.politicians) setPoliticians(data.politicians);
      if (data.tenders) setTenders(data.tenders);
    });
  }, []);

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setSearchOpen(true);
    }
    if (e.key === "Escape") {
      setSearchOpen(false);
      setMobileNavOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={setSidebarCollapsed}
      />

      {/* Mobile Header */}
      <MobileHeader
        onMenuClick={() => setMobileNavOpen(true)}
        onSearchClick={() => setSearchOpen(true)}
      />

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Command Search */}
      <CommandSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} politicians={politicians} hotspots={hotspots} />

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-x-hidden">
        {/* Desktop Search Bar */}
        <div className="hidden md:block sticky top-0 z-30 p-4 glass-strong border-b border-border">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div>
              <h1 className="font-display text-2xl font-bold text-gradient-gold">
                Corruption Intelligence Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Real-time monitoring & analytics
              </p>
            </div>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-3 px-4 py-2 rounded-lg bg-white/5 border border-border hover:border-primary/30 transition-colors"
            >
              <Search className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Search by MP, MLA, or District</span>
              <kbd className="flex items-center gap-1 px-2 py-1 rounded bg-white/5 border border-border text-xs text-muted-foreground">
                <Command className="w-3 h-3" />
                K
              </kbd>
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-4 md:p-6 max-w-7xl mx-auto">
          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {/* Hero Section - Spans 2 columns on large screens */}
            <HeroSection hotspots={hotspots} />

            {/* Stats Cards */}
            <StatsCards />

            {/* Politician Profile Cards Section */}
            <div className="col-span-full">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    High-Risk Profiles
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Officials under investigation
                  </p>
                </div>
                <Button variant="outline" size="sm" className="border-border hover:border-primary/30">
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {politicians.map((politician) => (
                  <PoliticianCard key={politician.id} politician={politician} />
                ))}
              </div>
            </div>

            {/* Suspect Tender Data Feed */}
            <div className="col-span-full lg:col-span-2">
              <Card className="glow-border glass h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="font-display text-lg text-gradient-gold">
                        Suspect Tender Feed
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        AI-flagged procurement irregularities
                      </p>
                    </div>
                    <Badge variant="outline" className="border-red-500/30 text-red-400">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      {tenders.length} Alerts
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <ScrollArea className="h-[400px] px-6 pb-6">
                    <div className="space-y-3">
                      {tenders.map((tender, index) => (
                        <TenderRow key={tender.id} tender={tender} />
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats Panel */}
            <div className="col-span-full lg:col-span-2">
              <Card className="glow-border glass h-full">
                <CardHeader>
                  <CardTitle className="font-display text-lg text-gradient-gold">
                    Risk Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { label: "Critical Risk", value: 12, color: "bg-red-500" },
                      { label: "High Risk", value: 34, color: "bg-orange-500" },
                      { label: "Medium Risk", value: 67, color: "bg-yellow-500" },
                      { label: "Low Risk", value: 156, color: "bg-green-500" },
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{item.label}</span>
                          <span className="font-medium text-foreground">{item.value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-charcoal overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(item.value / 156) * 100}%` }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={cn("h-full rounded-full", item.color)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-6 bg-border" />

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-white/5 border border-border">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">Under Watch</span>
                      </div>
                      <p className="text-2xl font-bold text-foreground">247</p>
                    </div>
                    <div className="p-4 rounded-lg bg-white/5 border border-border">
                      <div className="flex items-center gap-2 mb-2">
                        <Eye className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">My Watchlist</span>
                      </div>
                      <p className="text-2xl font-bold text-foreground">23</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-auto border-t border-border glass-strong">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>Corruption Intelligence Dashboard</span>
              </div>
              <div className="flex items-center gap-4">
                <span>Last Updated: {new Date().toLocaleString()}</span>
                <Badge variant="outline" className="border-green-500/30 text-green-400">
                  System Operational
                </Badge>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
