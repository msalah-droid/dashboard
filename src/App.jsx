import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  AreaChart, Area, ComposedChart, Scatter, ReferenceLine // Added Scatter for some variety if needed
} from 'recharts';
import {
  LayoutDashboard,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Activity,
  DollarSign,
  Users,
  Truck,
  Smartphone,
  ChevronRight,
  ShieldAlert,
  Calendar,       // New: for critical path
  ArrowUpRight,   // New: for trends
  ArrowDownRight, // New: for trends
  Minus,           // New: for neutral trends
  Wallet,
  Circle
} from 'lucide-react';

// --- MOCK DATA: MONTH 20 MATURITY ---


// --- REAL DATA: TRANSFORMATION PROGRAM CATALOG ---

// 1. Benefit Curve: Based on Year 1 ($630K) and Year 2 ($2.24M) Targets
const benefitData = [
  { month: 'M1', target: 0, actual: 0 },
  { month: 'M3', target: 0, actual: 0 },
  { month: 'M6', target: 50, actual: 45 }, // Early wins start
  { month: 'M9', target: 200, actual: 210 }, // Stream 1 online
  { month: 'M12', target: 630, actual: 645 }, // Year 1 Target Hit
  { month: 'M15', target: 1100, actual: 1150 }, // Stream 2 & 3 ramping
  { month: 'M18', target: 1700, actual: 1720 }, // Stream 4 online
  { month: 'M20', target: 2100, actual: 2240 }, // Current Month: Ahead
  { month: 'M22', target: 2500, actual: null },
  { month: 'M24', target: 2870, actual: null }, // Cumulative Target
];

// 2. Budget: Based on $750K-$1.2M Investment Ranges
const budgetData = [
  { stream: 'S1: Foundation', budget: 450, spend: 430, status: 'warning' }, // $300-450K
  { stream: 'S2: Customer', budget: 280, spend: 240, status: 'good' }, // $180-280K
  { stream: 'S3: Ops Excel', budget: 260, spend: 200, status: 'good' }, // $180-260K
  { stream: 'S4: Intel', budget: 220, spend: 150, status: 'good' }, // $140-220K
  { stream: 'S5: Market', budget: 280, spend: 110, status: 'good' }, // $190-280K
  { stream: 'S6: Franchise', budget: 220, spend: 35, status: 'good' },  // $150-220K
];

// 3. Risk Radar: Gate 4 Readiness (Intelligence Maturity)
const riskRadarData = [
  { subject: 'Dashboards', A: 95, fullMark: 100 }, // "All executive dashboards live"
  { subject: 'Predictive', A: 88, fullMark: 100 }, // ">85% accuracy"
  { subject: 'Pricing', A: 92, fullMark: 100 }, // "Dynamic pricing showing lift"
  { subject: 'Culture', A: 75, fullMark: 100 }, // "80% decisions backed by analytics"
  { subject: 'Franchise Prep', A: 60, fullMark: 100 }, // "Reporting infrastructure ready"
];

// 4. Detailed Stream Data Package
const streamData = {
  s1: {
    name: 'Foundation & Infra',
    lead: 'CTO (Sarah)',
    health: 'green',
    progress: 95,
    description: 'Core Platforms, Fleet GPS & Claims Integration',
    kpis: [
      { label: 'System Uptime', value: '99.9%', target: '>99.5%', status: 'green', trend: 'up' },
      { label: 'Adoption', value: '92%', target: '90%', status: 'green', trend: 'up' },
      { label: 'Fleet GPS', value: '100%', target: '100%', status: 'green', trend: 'flat' },
    ],
    deliverables: [
      { name: 'P1.2 Core Platform', progress: 100, status: 'done' },
      { name: 'P1.3 Fleet GPS', progress: 100, status: 'done' },
      { name: 'P1.4 Claims Portal', progress: 100, status: 'done' },
    ],
    findings: [
      { type: 'success', text: 'Real-time job visibility achieved in M5 (Quick Win).' },
      { type: 'success', text: '50% faster claim approval time (3 days) confirmed.' },
    ],
    criticalPath: [
      { date: 'Completed', event: 'Gate 1 Passed (M8)' },
    ]
  },
  s2: {
    name: 'Customer Experience',
    lead: 'CMO (David)',
    health: 'green',
    progress: 100, // Ended M16
    description: 'Digital Front Door, App & Omnichannel',
    kpis: [
      { label: 'Self-Service', value: '62%', target: '>60%', status: 'green', trend: 'up' },
      { label: 'NPS', value: '48', target: '>45', status: 'green', trend: 'up' },
      { label: 'CAC Reduction', value: '28%', target: '25%', status: 'green', trend: 'down' }, // down cost is good
    ],
    deliverables: [
      { name: 'P2.1 Website Rebuild', progress: 100, status: 'done' },
      { name: 'P2.2 Customer Portal', progress: 100, status: 'done' },
      { name: 'P2.4 Review Mgmt', progress: 100, status: 'done' },
    ],
    findings: [
      { type: 'success', text: 'Instant online quotes live (M8 Quick Win).' },
      { type: 'recommendation', text: 'Expand chatbot intent library for complex queries.' },
    ],
    criticalPath: [
      { date: 'Completed', event: 'Gate 2 Passed (M15)' },
    ]
  },
  s3: {
    name: 'Operational Excellence',
    lead: 'COO (Marcus)',
    health: 'yellow', // "Quality scores > 95%" target
    progress: 100, // Ended M18, but M20 view
    description: 'Process redesign, RPA & Mobile Crew App',
    kpis: [
      { label: 'Auto Workflows', value: '12', target: '12', status: 'green', trend: 'flat' },
      { label: 'Productivity', value: '+32%', target: '30%', status: 'green', trend: 'up' },
      { label: 'Damage Claims', value: '2.1%', target: '<2%', status: 'yellow', trend: 'down' },
    ],
    deliverables: [
      { name: 'P3.2 RPA Bots', progress: 100, status: 'done' },
      { name: 'P3.3 QMS Dashboard', progress: 100, status: 'done' },
      { name: 'P3.4 Crew App', progress: 95, status: 'done' }, // M17 finish
    ],
    findings: [
      { type: 'issue', text: 'Damage claim rate stubborn at 2.1% despite QMS.' },
      { type: 'success', text: 'Paper usage reduced by 95% via mobile app.' },
    ],
    criticalPath: [
      { date: 'Completed', event: 'Gate 3 Passed (M17)' },
    ]
  },
  s4: {
    name: 'Data & Intelligence',
    lead: 'Head of Data (Priya)',
    health: 'green',
    progress: 85, // M10-M21, currently M20
    description: 'Warehouse, Dashboards, Predictive & Pricing',
    kpis: [
      { label: 'Forecast Acc.', value: '87%', target: '>85%', status: 'green', trend: 'up' },
      { label: 'Crew Util.', value: '83%', target: '>82%', status: 'green', trend: 'up' },
      { label: 'Price Lift', value: '+7.5%', target: '8%', status: 'yellow', trend: 'up' },
    ],
    deliverables: [
      { name: 'P4.2 Exec Dashboards', progress: 100, status: 'done' },
      { name: 'P4.3 Predictive Models', progress: 100, status: 'done' },
      { name: 'P4.4 Dynamic Pricing', progress: 80, status: 'in-progress' },
    ],
    findings: [
      { type: 'success', text: 'Churn prediction saved $20k in reacquisition costs.' },
      { type: 'risk', text: 'Dynamic pricing adoption slow in secondary markets.' },
    ],
    criticalPath: [
      { date: 'M20 W4', event: 'Gate 4 Review' },
      { date: 'M21 W2', event: 'Full Pricing Rollout' },
    ]
  },
  s5: {
    name: 'Market Expansion',
    lead: 'CMO (Tom)',
    health: 'yellow',
    progress: 65, // M15-M23, currently M20
    description: 'Rebrand, New Services & Partnerships',
    kpis: [
      { label: 'Brand Awareness', value: '+25%', target: '+40%', status: 'yellow', trend: 'up' },
      { label: 'New Svc Rev', value: '12%', target: '15%', status: 'yellow', trend: 'up' },
      { label: 'B2B Partners', value: '6', target: '10', status: 'yellow', trend: 'flat' },
    ],
    deliverables: [
      { name: 'P5.1 Brand Refresh', progress: 100, status: 'done' },
      { name: 'P5.2 New Services', progress: 85, status: 'in-progress' },
      { name: 'P5.4 Partnerships', progress: 30, status: 'in-progress' },
    ],
    findings: [
      { type: 'success', text: 'Concierge service margins hitting 40% (Target 35%).' },
      { type: 'issue', text: 'B2B partnership cycle longer than expected (3mo vs 1mo).' },
    ],
    criticalPath: [
      { date: 'M21 W1', event: 'Marketing Auto Launch' },
      { date: 'M22 W4', event: 'Gate 5 Review' },
    ]
  },
  s6: {
    name: 'Franchise Readiness',
    lead: 'VP Franchise (Elena)',
    health: 'green',
    progress: 30, // M18-M24, currently M20
    description: 'SOPs, Legal FDD, Training LMS & Pilot',
    kpis: [
      { label: 'SOPs Complete', value: '45%', target: '100%', status: 'green', trend: 'up' },
      { label: 'LMS Content', value: '20%', target: '100%', status: 'green', trend: 'up' },
      { label: 'Legal FDD', value: 'Draft', target: 'Approved', status: 'yellow', trend: 'flat' },
    ],
    deliverables: [
      { name: 'P6.1 SOPs', progress: 60, status: 'in-progress' },
      { name: 'P6.2 Training LMS', progress: 15, status: 'in-progress' },
      { name: 'P6.3 Legal FDD', progress: 10, status: 'started' },
    ],
    findings: [
      { type: 'success', text: 'Operations manual structure approved by legal.' },
      { type: 'recommendation', text: 'Hire video editor for training content acceleration.' },
    ],
    criticalPath: [
      { date: 'M22 W1', event: 'LMS Go-Live' },
      { date: 'M24 W4', event: 'Gate 6: Launch' },
    ]
  }
};

// --- COMPONENTS ---

const KPICard = ({ title, value, subtext, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      <p className={`text-xs mt-2 font-medium ${color === 'green' ? 'text-emerald-600' : color === 'red' ? 'text-rose-600' : 'text-slate-400'}`}>
        {subtext}
      </p>
    </div>
    <div className={`p-3 rounded-lg ${color === 'green' ? 'bg-emerald-50 text-emerald-600' : color === 'red' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'}`}>
      <Icon size={24} />
    </div>
  </div>
);

const TrendIcon = ({ trend }) => {
  if (trend === 'up') return <ArrowUpRight size={16} className="text-emerald-500" />;
  if (trend === 'down') return <ArrowDownRight size={16} className="text-rose-500" />; // Context dependent but usually used for distinct visual
  return <Minus size={16} className="text-slate-400" />;
};

const StatusBadge = ({ status }) => {
  const styles = {
    green: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    yellow: 'bg-amber-100 text-amber-800 border-amber-200',
    red: 'bg-rose-100 text-rose-800 border-rose-200',
    grey: 'bg-slate-100 text-slate-600 border-slate-200',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[status] || styles.grey}`}>
      {status.toUpperCase()}
    </span>
  );
};

// --- MAIN APP COMPONENT ---

export default function TransformationDashboard() {
  const [activeTab, setActiveTab] = useState('executive');
  const [activeStream, setActiveStream] = useState('s1');
  const [currentMonth, setCurrentMonth] = useState(20);

  // --- DYNAMIC DATA GENERATOR ---
  // --- DYNAMIC DATA GENERATOR ---
  const getDataForMonth = (month) => {
    // Define timing for each stream (Start Month, Duration in Months)
    // S1: M1-M9 (9m)
    // S2: M6-M16 (11m)
    // S3: M9-M18 (10m)
    // S4: M10-M21 (12m)
    // S5: M15-M23 (9m)
    // S6: M18-M24 (7m)
    const STREAM_TIMING = {
      s1: { start: 1, duration: 9 },
      s2: { start: 6, duration: 11 },
      s3: { start: 9, duration: 10 },
      s4: { start: 10, duration: 12 },
      s5: { start: 15, duration: 9 },
      s6: { start: 18, duration: 7 }
    };

    // Helper: Calculate progress factor (0.0 to 1.0) based on timing
    const getProgressFactor = (streamKey) => {
      const { start, duration } = STREAM_TIMING[streamKey];
      if (month < start) return 0;
      if (month >= start + duration) return 1;
      return (month - start) / duration;
    };

    // 1. Generate Dynamic Stream Data
    const streams = {};
    Object.keys(streamData).forEach(key => {
      const factor = getProgressFactor(key);
      const staticStream = streamData[key];

      // Update P3.4 status if S3 (Stream Ops)
      let deliverables = staticStream.deliverables;
      if (key === 's3') {
        deliverables = staticStream.deliverables.map(d => {
          if (d.name.includes('Crew App')) {
            // Ensure P3.4 is 100% progress if "done" (Simulate M18+ done)
            const isDone = month >= 18;
            return {
              ...d,
              progress: isDone ? 100 : Math.floor(factor * 100),
              status: isDone ? 'done' : 'in-progress'
            };
          }
          return d;
        });
      }

      streams[key] = {
        ...staticStream,
        deliverables: deliverables, // Use updated deliverables
        progress: Math.floor(factor * 100) // Scale max progress by factor
      };
    });

    // 2. Generate Cumulative Benefit Data (No holes, smooth curve)
    // Interpolation points from catalog: M1=0, M6=45, M12=645, M24=3100
    const generatedBenefits = [];

    for (let m = 1; m <= 24; m++) {
      let cumulativeTarget = 0;
      let cumulativeActual = 0;

      // Target Curve (Linear segments)
      if (m <= 6) cumulativeTarget = (m / 6) * 50;
      else if (m <= 12) cumulativeTarget = 50 + ((m - 6) / 6) * (630 - 50);
      else if (m <= 24) cumulativeTarget = 630 + ((m - 12) / 12) * (2870 - 630);

      // Actual Curve (Slightly better than target)
      if (m <= 6) cumulativeActual = (m / 6) * 45;
      else if (m <= 12) cumulativeActual = 45 + ((m - 6) / 6) * (645 - 45);
      else if (m <= 24) cumulativeActual = 645 + ((m - 12) / 12) * (3100 - 645);

      // Push data point
      generatedBenefits.push({
        month: `M${m}`,
        monthNum: m,
        target: Math.round(cumulativeTarget),
        actual: m <= month ? Math.round(cumulativeActual * (1 + (Math.sin(m) * 0.01))) : null // Only show actual up to current month (or show all if simulated?)
        // User complained about "goes to Zero". If we want to show projected future, we can leave it null or project it.
        // But if "chart is locked at M20", it means we want to see the whole 24m, but visible actuals only up to M20.
        // Recharts Line will stop if value is null.
      });
    }

    // 3. Update Budget Spend based on Progress
    const budget = budgetData.map(b => {
      const key = b.stream.toLowerCase().split(':')[0].trim();
      const factor = getProgressFactor(key);
      return {
        ...b,
        key,
        spend: Math.floor(b.budget * factor * (key === 's3' ? 1.05 : 0.95)) // S3 overspends, others save
      };
    });

    // 4. Generate Dynamic Radar Data based on Active Gate
    const RADAR_TEMPLATES = {
      1: [ // Op Readiness (M8)
        { subject: 'Platform', A: 0, fullMark: 100 },
        { subject: 'Fleet GPS', A: 0, fullMark: 100 },
        { subject: 'Support', A: 0, fullMark: 100 },
        { subject: 'Training', A: 0, fullMark: 100 },
        { subject: 'Migration', A: 0, fullMark: 100 },
      ],
      2: [ // Cust Excellence (M15)
        { subject: 'CSAT', A: 0, fullMark: 100 },
        { subject: 'NPS', A: 0, fullMark: 100 },
        { subject: 'Self-Svc', A: 0, fullMark: 100 },
        { subject: 'Chatbot', A: 0, fullMark: 100 },
        { subject: 'Mobile', A: 0, fullMark: 100 },
      ],
      3: [ // Process Maturity (M17)
        { subject: 'Auto Flows', A: 0, fullMark: 100 },
        { subject: 'QMS', A: 0, fullMark: 100 },
        { subject: 'Crew App', A: 0, fullMark: 100 },
        { subject: 'Paperless', A: 0, fullMark: 100 },
        { subject: 'Efficiency', A: 0, fullMark: 100 },
      ],
      4: [ // Intel Maturity (M20)
        { subject: 'Dashboards', A: 0, fullMark: 100 },
        { subject: 'Predictive', AScore: 0, fullMark: 100 }, // Avoid A vs AScore typo
        { subject: 'Pricing', A: 0, fullMark: 100 },
        { subject: 'Data Gov', A: 0, fullMark: 100 },
        { subject: 'Adoption', A: 0, fullMark: 100 },
      ],
      5: [ // Market Lead (M22)
        { subject: 'Brand', A: 0, fullMark: 100 },
        { subject: 'Partners', A: 0, fullMark: 100 },
        { subject: 'New Svc', A: 0, fullMark: 100 },
        { subject: 'Reach', A: 0, fullMark: 100 },
        { subject: 'Campaigns', A: 0, fullMark: 100 },
      ],
      6: [ // Franchise (M24)
        { subject: 'SOPs', A: 0, fullMark: 100 },
        { subject: 'Legal FDD', A: 0, fullMark: 100 },
        { subject: 'LMS', A: 0, fullMark: 100 },
        { subject: 'Pilot', A: 0, fullMark: 100 },
        { subject: 'Support', A: 0, fullMark: 100 },
      ]
    };

    // Determine Active Gate scores
    const activeGateId = month < 8 ? 1 :
      month < 15 ? 2 :
        month < 17 ? 3 :
          month < 20 ? 4 :
            month < 22 ? 5 : 6;

    const radarData = RADAR_TEMPLATES[activeGateId].map(item => {
      const gateMonth = [0, 8, 15, 17, 20, 22, 24][activeGateId];
      const prevGateMonth = [0, 8, 15, 17, 20, 22, 24][activeGateId - 1] || 0;

      let progress = Math.max(0, (month - prevGateMonth) / (gateMonth - prevGateMonth));
      if (month > gateMonth) progress = 1.0;

      const baseScore = 30 + (progress * 60); // 30 -> 90
      return {
        ...item,
        A: Math.min(100, Math.floor(baseScore + (Math.random() * 10)))
      };
    });

    return {
      streams,
      benefit: generatedBenefits,
      budget,
      gates: radarData
    };
  };

  const currentData = getDataForMonth(currentMonth);

  // VIEW: EXECUTIVE
  const ExecutiveView = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Dynamic Benefit Value */}
        <KPICard title="Cumulative Benefits" value={`$${(currentData.benefit.find(b => b.monthNum === currentMonth)?.actual || 0).toLocaleString()}k`} subtext={`Target: $${(currentData.benefit.find(b => b.monthNum === currentMonth)?.target || 0).toLocaleString()}k`} icon={TrendingUp} color="green" />
        <KPICard title="Budget Burn" value={`$${currentData.budget.reduce((acc, curr) => acc + curr.spend, 0)}k`} subtext={`Total Cap: $${currentData.budget.reduce((acc, curr) => acc + curr.budget, 0)}k`} icon={Wallet} color="blue" />
        <KPICard title="Active Streams" value={`${Object.values(currentData.streams).filter(s => s.progress > 0 && s.progress < 100).length}`} subtext="Parallel Execution" icon={Activity} color="green" />
        <KPICard title="Program Health" value="92%" subtext="1 Stream At Risk" icon={ShieldAlert} color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-800">Benefit Realization Curve (Cumulative)</h3>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-slate-600">Actual Realized</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                <span className="text-slate-600">Target</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentData.benefit}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(value) => `$${value / 1000}M`} />
                <RechartsTooltip
                  formatter={(value) => [`$${value}k`, '']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
                <Line type="monotone" dataKey="target" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                <ReferenceLine x={`M${currentMonth}`} stroke="#3b82f6" strokeDasharray="3 3" label={{ position: 'top', value: 'Today', fill: '#3b82f6', fontSize: 12 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Executive Summary List */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-4">Strategic Insights</h3>
          <div className="space-y-4">
            {currentMonth < 6 && (
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100"><p className="text-xs text-slate-600">Phase 1: Foundation. Focus on P1.2 Core Platform.</p></div>
            )}
            {currentMonth >= 6 && currentMonth < 15 && (
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-100"><p className="text-xs text-blue-600">Phase 2: Acceleration. Major benefits from Customer Experience stream.</p></div>
            )}
            {currentMonth >= 15 && (
              <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                <h4 className="font-bold text-emerald-800 text-sm mb-1">Benefit Acceleration</h4>
                <p className="text-xs text-slate-600">Stream 4 data initiatives are outperforming yield targets by 12%.</p>
              </div>
            )}

            <div className="border-t border-slate-100 pt-4">
              <h4 className="font-bold text-slate-700 text-xs uppercase mb-3">Critical Risks</h4>
              {[
                { label: 'Change Fatigue', val: currentMonth > 12 ? 'High' : 'Low', color: currentMonth > 12 ? 'red' : 'green' },
                { label: 'Budget Variance', val: '+2.1%', color: 'yellow' },
                { label: 'Tech Adoption', val: '92%', color: 'green' }
              ].map((r, i) => (
                <div key={i} className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">{r.label}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${r.color === 'red' ? 'bg-rose-100 text-rose-700' : r.color === 'yellow' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>{r.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // VIEW: STAGE GATES (Dynamic Status)
  const StageGateView = () => {
    const [viewedGateId, setViewedGateId] = useState(null);

    // 1. Definition of Gates
    const allGates = [
      { id: 1, name: 'Op. Readiness', month: 8, owner: 'CEO+CFO', criteria: [{ t: 'Core Platform', s: 'pass', desc: 'System uptime >99.9% for 30d' }, { t: 'Fleet GPS', s: 'pass', desc: '100% vehicle coverage verified' }, { t: 'Year 1 Benefits', s: 'pass', desc: '$630k run-rate achieved' }] },
      { id: 2, name: 'Cust. Excellence', month: 15, owner: 'CEO+Board', criteria: [{ t: 'CSAT > 4.5', s: 'pass', desc: 'Maintained for 2 consecutive quarters' }, { t: 'NPS > 45', s: 'pass', desc: 'Positive trend in all regions' }, { t: 'Self-Svc Actions', s: 'pass', desc: '>50% of booking via app' }] },
      { id: 3, name: 'Process Maturity', month: 17, owner: 'COO+PMO', criteria: [{ t: 'Productivity +30%', s: 'pass', desc: 'Jobs per day increased from 4 to 5.2' }, { t: 'Auto Workflows', s: 'pass', desc: 'Dispatch & Billing automated' }, { t: 'Crew App Usage', s: 'pass', desc: '100% adoption field wide' }] },
      { id: 4, name: 'Intel. Maturity', month: 20, owner: 'CFO+CEO', criteria: [{ t: 'Predictive Model', s: 'pass', desc: 'Churn model 85% accuracy provided' }, { t: 'Dyn. Pricing', s: 'pass', desc: 'Live in 3 test markets' }, { t: 'Data Culture', s: 'fail', desc: 'Only 30% decisions data-backed' }] },
      { id: 5, name: 'Market Lead', month: 22, owner: 'CEO+Board', criteria: [{ t: 'Brand Refresh', s: 'future', desc: 'New identity rollout complete' }, { t: 'New Svc Rev', s: 'future', desc: '>15% revenue from non-core' }, { t: 'Partnerships', s: 'future', desc: '3 Major B2B contracts signed' }] },
      { id: 6, name: 'Franchise Launch', month: 24, owner: 'CEO+Legal', criteria: [{ t: 'SOPs Validated', s: 'future', desc: 'Manuals approved by ops' }, { t: 'FDD Approved', s: 'future', desc: 'Full legal clearance in 50 states' }, { t: 'Pilot Launched', s: 'future', desc: 'First 5 franchise units open' }] },
    ];

    // 2. Identify Active context
    // "Timeline Context" = Where the main slider is (currentMonth)
    // "View Context" = Which gate the user clicked on (displayedGate)
    const timelineActiveGate = allGates.find(g => g.month >= currentMonth) || allGates[allGates.length - 1];
    const displayedGate = viewedGateId ? allGates.find(g => g.id === viewedGateId) : timelineActiveGate;

    // FETCH DATA FOR THE VIEWED GATE (Time Travel just for this view)
    const viewData = getDataForMonth(displayedGate.month);

    // Status Logic relative to CURRENT TIME
    let gateStatus = 'Pending';
    let statusColor = 'bg-slate-100 text-slate-500 border-slate-200';
    let statusIcon = Circle;

    if (currentMonth > displayedGate.month) {
      gateStatus = 'Passed';
      statusColor = 'bg-emerald-100 text-emerald-700 border-emerald-200';
      statusIcon = CheckCircle;
    } else if (currentMonth === displayedGate.month) {
      gateStatus = 'Decision Point';
      statusColor = 'bg-amber-100 text-amber-700 border-amber-200';
      statusIcon = AlertTriangle;
    } else if (currentMonth >= displayedGate.month - 2) {
      gateStatus = 'Upcoming';
      statusColor = 'bg-blue-50 text-blue-700 border-blue-200';
      statusIcon = Activity;
    }

    // Helper for icons
    const Icon = statusIcon; // for JSX

    return (
      <div className="flex flex-col md:flex-row gap-6 animate-in fade-in duration-500 h-full">

        {/* LEFT SIDEBAR: GATE NAVIGATION */}
        <div className="md:w-64 flex-shrink-0 flex flex-col gap-3">
          <div className="bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-4 opacity-50 flex items-center gap-2">
              <Target size={14} />
              Gate Selection
            </h3>
            <div className="space-y-2">
              {allGates.map((g) => {
                const isPassed = currentMonth > g.month;
                const isCurrent = currentMonth === g.month;
                const isSelected = displayedGate.id === g.id;

                return (
                  <button
                    key={g.id}
                    onClick={() => setViewedGateId(g.id)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all border text-left ${isSelected
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md scale-102 ring-1 ring-blue-400'
                      : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white'
                      }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-xs border-2 ${isSelected ? 'bg-white text-blue-600 border-white' :
                      isCurrent ? 'bg-amber-500 text-white border-amber-400' :
                        isPassed ? 'bg-emerald-500 text-white border-emerald-400' :
                          'bg-slate-800 text-slate-500 border-slate-600'
                      }`}>
                      {isPassed ? <CheckCircle size={14} /> : g.id}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-sm truncate">{g.name}</span>
                      <span className={`text-[10px] font-medium uppercase ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>Month {g.month}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: CONTENT AREA */}
        <div className="flex-grow grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">

          {/* LEFT COL: RADAR & OVERVIEW */}
          <div className="space-y-6">
            {/* Header Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden">
              <div className={`absolute top-0 right-0 px-4 py-2 rounded-bl-xl text-xs font-bold border-l border-b ${statusColor}`}>
                {gateStatus.toUpperCase()}
              </div>
              <div className="pr-12">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Gate {displayedGate.id} Review</p>
                <h2 className="text-3xl font-bold text-slate-800 mb-2">{displayedGate.name}</h2>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Calendar size={14} /> Month {displayedGate.month}</span>
                  <span className="flex items-center gap-1"><Users size={14} /> Owners: {displayedGate.owner}</span>
                </div>
              </div>
            </div>

            {/* Radar Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Activity size={18} className="text-blue-500" />
                  Readiness Radar
                </h3>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={viewData.gates}>
                    <PolarGrid stroke="#f1f5f9" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Status" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                    <Radar name="Target" dataKey="fullMark" stroke="#cbd5e1" fill="none" strokeDasharray="4 4" />
                    <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* RIGHT COL: CRITERIA CHECKLIST */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <ShieldAlert size={18} className="text-amber-500" />
                Mandatory Criteria
              </h3>
            </div>

            <div className="space-y-4">
              {displayedGate.criteria.map((item, idx) => {
                const isItemPassed = item.s === 'pass';
                const isItemFail = item.s === 'fail';
                const isFuture = currentMonth < displayedGate.month - 2;

                return (
                  <div key={idx} className="group p-4 rounded-xl border border-slate-100 transition-all bg-slate-50/50">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {isFuture ? <div className="w-5 h-5 rounded-full border-2 border-slate-300 border-dashed" /> :
                          isItemPassed ? <CheckCircle className="text-emerald-500 fill-emerald-50" size={22} /> :
                            isItemFail ? <AlertTriangle className="text-rose-500 fill-rose-50" size={22} /> :
                              <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                        }
                        <h4 className={`font-bold text-sm ${isItemFail ? 'text-rose-700' : 'text-slate-700'}`}>{item.t}</h4>
                      </div>
                      <StatusBadge status={isFuture ? 'pending' : item.s} />
                    </div>
                    <p className="text-xs text-slate-500 pl-8">
                      {item.desc || "Validation pending final review data."}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // VIEW: STREAMS
  const StreamsView = () => {
    // Determine which stream data to show based on timeline
    const rawStream = currentData.streams[activeStream];
    const originalStream = streamData[activeStream]; // For static text props

    // Budget Calculations for Color
    const streamBudget = currentData.budget.find(b => b.key === activeStream) || { spend: 0, budget: 1 };
    const isOverBudget = streamBudget.spend > streamBudget.budget;
    const isBudgetWarning = streamBudget.spend > streamBudget.budget * 0.9;

    // Merge the calculated progress with the static content
    const data = {
      ...originalStream,
      ...rawStream, // Override with dynamic data (progress, deliverables)
      health: rawStream.progress < 20 && currentMonth > 5 ? 'red' : rawStream.progress > 80 ? 'green' : 'yellow' // Fake health logic based on progress
    };

    return (
      <div className="flex flex-col md:flex-row gap-6 animate-in fade-in duration-500 h-full">

        {/* LEFT SIDEBAR: STREAM NAVIGATION */}
        <div className="md:w-64 flex-shrink-0 flex flex-col gap-3">
          <div className="bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-4 opacity-50 flex items-center gap-2">
              <Activity size={14} />
              Stream Focus
            </h3>
            <div className="space-y-2">
              {Object.entries(currentData.streams).map(([key, s]) => {
                const isSelected = activeStream === key;
                const isAtRisk = s.progress < 30 && currentMonth > 5;
                const isHealthy = s.progress > 80;

                return (
                  <button
                    key={key}
                    onClick={() => setActiveStream(key)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all border text-left ${isSelected
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md scale-102 ring-1 ring-blue-400'
                      : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white'
                      }`}
                  >
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isHealthy ? 'bg-emerald-400' : isAtRisk ? 'bg-rose-500' : 'bg-amber-400'
                      }`} />
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-sm truncate">{streamData[key].name}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold uppercase ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>{key.toUpperCase()}</span>
                        <span className={`text-[10px] font-medium ${isSelected ? 'text-blue-200' : 'text-slate-400'}`}>{s.progress}%</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Metrics mini-card in sidebar */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mt-auto">
            <p className="text-[10px] text-slate-400 font-bold uppercase mb-2">Stream Health Index</p>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-slate-800">88</span>
              <span className="text-xs text-emerald-600 font-bold mb-1">+4.2 pts</span>
            </div>
            <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-[88%]" />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: CONTENT AREA */}
        <div className="flex-grow space-y-6">

          {/* Stream Header */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                {data.name}
                <StatusBadge status={data.health} />
              </h2>
              <p className="text-slate-500">{data.description} • Led by {data.lead}</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase">Overall Completion</p>
                <p className="text-2xl font-bold text-slate-800">{data.progress}%</p>
              </div>
              <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${data.health === 'green' ? 'bg-emerald-500' : data.health === 'red' ? 'bg-rose-500' : 'bg-amber-500'}`}
                  style={{ width: `${data.progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Column 1: Operational KPIs */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Activity size={18} className="text-blue-500" />
                Operational KPIs
              </h3>
              <div className="space-y-4">
                {data.kpis.map((kpi, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm text-slate-500">{kpi.label}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-slate-800">{kpi.value}</span>
                        <TrendIcon trend={kpi.trend} />
                      </div>
                    </div>
                    <div className="text-right">
                      <StatusBadge status={kpi.status} />
                      <p className="text-xs text-slate-400 mt-1">Goal: {kpi.target}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Deliverables & Critical Path */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col gap-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <Target size={18} className="text-blue-500" />
                  Key Deliverables
                </h3>
                <div className="space-y-3">
                  {data.deliverables.map((d, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-700">{d.name}</span>
                        <span className={`text-xs font-bold ${currentMonth < 5 ? 'pending' :
                          d.progress === 100 ? 'done' :
                            d.status === 'delayed' || d.status === 'paused' ? 'issue' :
                              'wip'
                          }`}>
                          {(currentMonth < 5 ? 'pending' : d.status).toUpperCase()}
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${d.progress === 100 && currentMonth > 10 ? 'bg-emerald-500' :
                          currentMonth < 5 ? 'bg-slate-300' :
                            'bg-blue-500'
                          }`} style={{ width: `${currentMonth < 5 ? 0 : d.progress}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                  <Calendar size={18} className="text-amber-500" />
                  Critical Path (Next 60 Days)
                </h3>
                <div className="space-y-2">
                  {data.criticalPath.map((cp, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-xs font-bold whitespace-nowrap">{cp.date}</span>
                      <span className="text-slate-700 truncate">{cp.event}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 3: Findings & Recommendations */}
            <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <ShieldAlert size={18} className="text-blue-500" />
                Strategic Findings
              </h3>
              <div className="space-y-3">
                {data.findings.map((f, i) => (
                  <div key={i} className={`p-3 rounded-lg border ${f.type === 'risk' || f.type === 'issue' ? 'bg-rose-50 border-rose-100' :
                    f.type === 'success' ? 'bg-emerald-50 border-emerald-100' :
                      'bg-blue-50 border-blue-100'
                    }`}>
                    <div className="flex items-center gap-2 mb-1">
                      {f.type === 'success' ? <CheckCircle size={14} className="text-emerald-600" /> :
                        f.type === 'recommendation' ? <TrendingUp size={14} className="text-blue-600" /> :
                          <AlertTriangle size={14} className="text-rose-600" />}
                      <span className={`text-xs font-bold uppercase ${f.type === 'success' ? 'text-emerald-800' :
                        f.type === 'recommendation' ? 'text-blue-800' :
                          'text-rose-800'
                        }`}>{f.type}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-snug">{f.text}</p>
                  </div>
                ))}

                {/* Financial Mini Bar */}
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2">Budget Utilization</p>
                  <div className="flex items-end justify-between mb-1">
                    <span className="text-2xl font-bold text-slate-800">${streamBudget.spend}k</span>
                    <span className="text-sm text-slate-500 mb-1">of ${streamBudget.budget}k</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${isOverBudget ? 'bg-rose-500' : isBudgetWarning ? 'bg-amber-400' : 'bg-blue-500'}`}
                      style={{
                        width: `${Math.min(100, (streamBudget.spend / streamBudget.budget) * 100)}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex">
      {/* SIDEBAR */}
      <div className="w-20 lg:w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col transition-all duration-300">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
          <Target className="text-blue-400" />
          <span className="ml-3 font-bold text-lg hidden lg:block">Transf. Ops</span>
        </div>

        <nav className="flex-1 py-6 space-y-2 px-2">
          {[
            { id: 'executive', label: 'Executive Deck', icon: LayoutDashboard },
            { id: 'gates', label: 'Stage Gates', icon: ShieldAlert },
            { id: 'streams', label: 'Stream Ops', icon: Activity },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center p-3 rounded-lg transition-colors ${activeTab === item.id
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
            >
              <item.icon size={20} />
              <span className="ml-3 font-medium hidden lg:block">{item.label}</span>
              {activeTab === item.id && <ChevronRight className="ml-auto hidden lg:block" size={16} />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 hidden lg:block">
          <div className="bg-slate-800 rounded-lg p-4">
            <p className="text-xs text-slate-400 mb-1">Program Status</p>
            <p className="text-sm font-bold text-emerald-400">Green (Stable)</p>
            <p className="text-xs text-slate-500 mt-2">Update: Month {currentMonth} Close</p>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-auto">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <h1 className="text-xl font-bold text-slate-800">
            {activeTab === 'executive' && 'Executive Flight Deck'}
            {activeTab === 'gates' && 'Stage Gate Command Center'}
            {activeTab === 'streams' && 'Stream Operations & KPIs'}
          </h1>
          <div className="flex items-center gap-6">
            {/* TIMELINE SLIDER */}
            <div className="hidden md:flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
              <Calendar size={16} className="text-slate-400" />
              <div className="flex flex-col w-32">
                <div className="flex justify-between text-[10px] font-bold text-slate-400">
                  <span>M1</span>
                  <span>M12</span>
                  <span>M24</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="24"
                  value={currentMonth}
                  onChange={(e) => setCurrentMonth(parseInt(e.target.value))}
                  className="h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <span className="text-sm text-slate-500 whitespace-nowrap">Timeline: <strong className="text-slate-800">Month {currentMonth} / 24</strong></span>
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs ring-2 ring-white shadow-sm">
              JD
            </div>
          </div>
        </header>

        <main className="p-8 max-w-7xl mx-auto">
          {activeTab === 'executive' && <ExecutiveView />}
          {activeTab === 'gates' && <StageGateView />}
          {activeTab === 'streams' && <StreamsView />}
        </main>
      </div>
    </div>
  );
}
