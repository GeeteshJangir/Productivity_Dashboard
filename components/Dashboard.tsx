'use client';

import React, { useState } from 'react';
import { 
  BookOpen, 
  FileText, 
  CheckSquare, 
  MessageCircle, 
  Briefcase, 
  Clock, 
  TrendingUp, 
  IndianRupee, 
  Zap,
  Heart,
  BrainCircuit,
  Users
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'motion/react';

// Constants & Types
type TaskCategory = 'lessonPlanning' | 'contentCreation' | 'assessment' | 'feedback' | 'admin';

interface TaskData {
  id: TaskCategory;
  name: string;
  icon: React.ReactNode;
  traditionalHours: number;
  aiMultiplier: number; // e.g., 0.3 means AI takes 30% of the time
  color: string;
}

const INITIAL_TASKS: TaskData[] = [
  { id: 'lessonPlanning', name: 'Lesson Planning', icon: <BookOpen className="w-5 h-5" />, traditionalHours: 1.5, aiMultiplier: 0.33, color: '#3b82f6' },
  { id: 'contentCreation', name: 'Content Creation', icon: <FileText className="w-5 h-5" />, traditionalHours: 2.0, aiMultiplier: 0.25, color: '#8b5cf6' },
  { id: 'assessment', name: 'Assessment & Grading', icon: <CheckSquare className="w-5 h-5" />, traditionalHours: 2.0, aiMultiplier: 0.25, color: '#10b981' },
  { id: 'feedback', name: 'Student Feedback', icon: <MessageCircle className="w-5 h-5" />, traditionalHours: 1.0, aiMultiplier: 0.30, color: '#f59e0b' },
  { id: 'admin', name: 'Administrative Tasks', icon: <Briefcase className="w-5 h-5" />, traditionalHours: 1.5, aiMultiplier: 0.33, color: '#ef4444' },
];

const WORK_DAYS_PER_MONTH = 22;
const WORK_MONTHS_PER_YEAR = 10;

export default function Dashboard() {
  // State for inputs
  const [tasks, setTasks] = useState<TaskData[]>(INITIAL_TASKS);
  const [teacherSalary, setTeacherSalary] = useState<number>(40000);
  const [aiToolCost, setAiToolCost] = useState<number>(4000);
  const [classesPerDay, setClassesPerDay] = useState<number>(4);
  const [studentsPerClass, setStudentsPerClass] = useState<number>(40);

  // Calculations
  const totalTraditionalDaily = tasks.reduce((acc, task) => acc + task.traditionalHours, 0);
  const totalAiDaily = tasks.reduce((acc, task) => acc + (task.traditionalHours * task.aiMultiplier), 0);
  const dailyHoursSaved = totalTraditionalDaily - totalAiDaily;
  
  const monthlyHoursSaved = dailyHoursSaved * WORK_DAYS_PER_MONTH;
  const annualHoursSaved = monthlyHoursSaved * WORK_MONTHS_PER_YEAR;
  
  const productivityGain = ((dailyHoursSaved / totalTraditionalDaily) * 100).toFixed(0);
  
  const hourlyRate = teacherSalary / (WORK_DAYS_PER_MONTH * 8); // Assuming 8 hour standard workday
  const annualTimeValue = annualHoursSaved * hourlyRate;
  const costPerHourSaved = aiToolCost / monthlyHoursSaved;

  // Chart Data
  const comparisonChartData = tasks.map(task => ({
    name: task.name,
    Traditional: task.traditionalHours,
    'AI-Enabled': Number((task.traditionalHours * task.aiMultiplier).toFixed(2)),
  }));

  const timeDistributionData = [
    { name: 'Time Saved', value: dailyHoursSaved, color: '#10b981' },
    { name: 'Remaining Work', value: totalAiDaily, color: '#3b82f6' },
  ];

  const handleTaskChange = (id: TaskCategory, value: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, traditionalHours: value } : t));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-4 md:p-8 font-sans selection:bg-blue-500/30">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              AI EdTech ROI Dashboard
            </h1>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Compare traditional teaching workflows with AI-enabled methods to justify investment and demonstrate productivity gains.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-800">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium">Interactive Presentation Mode</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar: Inputs */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 backdrop-blur-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-400" />
                Daily Hours Spent
              </h2>
              <div className="space-y-4">
                {tasks.map(task => (
                  <div key={task.id} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <label className="text-slate-300 flex items-center gap-2">
                        {task.icon}
                        {task.name}
                      </label>
                      <span className="font-mono text-blue-400">{task.traditionalHours}h</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" max="5" step="0.5" 
                      value={task.traditionalHours}
                      onChange={(e) => handleTaskChange(task.id, parseFloat(e.target.value))}
                      className="w-full accent-blue-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 backdrop-blur-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-emerald-400" />
                Financial Parameters
              </h2>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <label className="text-slate-300">Avg. Teacher Salary / mo</label>
                    <span className="font-mono text-emerald-400">₹{teacherSalary.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="20000" max="100000" step="5000" 
                    value={teacherSalary}
                    onChange={(e) => setTeacherSalary(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <label className="text-slate-300">AI Tool Cost / mo</label>
                    <span className="font-mono text-emerald-400">₹{aiToolCost.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" max="10000" step="500" 
                    value={aiToolCost}
                    onChange={(e) => setAiToolCost(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-8">
            
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard 
                title="Daily Hours Saved" 
                value={`${dailyHoursSaved.toFixed(1)}h`} 
                subtitle={`Reduced from ${totalTraditionalDaily.toFixed(1)}h to ${totalAiDaily.toFixed(1)}h`}
                icon={<Clock className="w-6 h-6 text-blue-400" />}
                trend="+ positive"
              />
              <MetricCard 
                title="Productivity Gain" 
                value={`${productivityGain}%`} 
                subtitle="More time for active teaching"
                icon={<TrendingUp className="w-6 h-6 text-emerald-400" />}
                trend="+ positive"
              />
              <MetricCard 
                title="Cost per Hour Saved" 
                value={`₹${costPerHourSaved.toFixed(0)}`} 
                subtitle="Highly cost-effective"
                icon={<IndianRupee className="w-6 h-6 text-amber-400" />}
                trend="- negative"
              />
              <MetricCard 
                title="Annual Time Value" 
                value={`₹${(annualTimeValue / 100000).toFixed(1)}L`} 
                subtitle="Value generated per teacher"
                icon={<Briefcase className="w-6 h-6 text-purple-400" />}
                trend="+ positive"
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-6">Effort Reduction by Task</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparisonChartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tick={{fill: '#94a3b8'}} tickLine={false} axisLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={12} tick={{fill: '#94a3b8'}} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                        itemStyle={{ color: '#f8fafc' }}
                        cursor={{fill: '#1e293b', opacity: 0.4}}
                      />
                      <Legend wrapperStyle={{ paddingTop: '20px' }} />
                      <Bar dataKey="Traditional" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Traditional (hrs)" />
                      <Bar dataKey="AI-Enabled" fill="#10b981" radius={[4, 4, 0, 0]} name="AI-Enabled (hrs)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-6">Daily Prep Time Distribution</h3>
                <div className="h-72 flex items-center justify-center relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={timeDistributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={110}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {timeDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '8px' }}
                        itemStyle={{ color: '#f8fafc' }}
                        formatter={(value: any) => [`${Number(value).toFixed(1)} hours`, '']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-3xl font-bold text-emerald-400">{productivityGain}%</span>
                    <span className="text-sm text-slate-400">Time Saved</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-6 border-b border-slate-800">
                <h3 className="text-lg font-semibold">Detailed Task Comparison</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-900/80 text-slate-400 uppercase text-xs tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-medium">Task</th>
                      <th className="px-6 py-4 font-medium">Traditional Approach</th>
                      <th className="px-6 py-4 font-medium text-right">Time</th>
                      <th className="px-6 py-4 font-medium">AI-Enabled Approach</th>
                      <th className="px-6 py-4 font-medium text-right">Time</th>
                      <th className="px-6 py-4 font-medium text-right text-emerald-400">Time Saved</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {tasks.map((task) => {
                      const aiTime = task.traditionalHours * task.aiMultiplier;
                      const saved = task.traditionalHours - aiTime;
                      return (
                        <tr key={task.id} className="hover:bg-slate-800/20 transition-colors">
                          <td className="px-6 py-4 font-medium flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-slate-800/50 text-slate-300">
                              {task.icon}
                            </div>
                            {task.name}
                          </td>
                          <td className="px-6 py-4 text-slate-400">{getTraditionalDesc(task.id)}</td>
                          <td className="px-6 py-4 text-right font-mono">{task.traditionalHours.toFixed(1)}h</td>
                          <td className="px-6 py-4 text-slate-300">{getAiDesc(task.id)}</td>
                          <td className="px-6 py-4 text-right font-mono text-blue-400">{aiTime.toFixed(1)}h</td>
                          <td className="px-6 py-4 text-right font-mono text-emerald-400 font-medium">
                            {saved.toFixed(1)}h
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-slate-900/80 font-semibold border-t border-slate-800">
                    <tr>
                      <td colSpan={2} className="px-6 py-4">Total Daily Prep & Admin Time</td>
                      <td className="px-6 py-4 text-right font-mono">{totalTraditionalDaily.toFixed(1)}h</td>
                      <td className="px-6 py-4"></td>
                      <td className="px-6 py-4 text-right font-mono text-blue-400">{totalAiDaily.toFixed(1)}h</td>
                      <td className="px-6 py-4 text-right font-mono text-emerald-400">{dailyHoursSaved.toFixed(1)}h</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Day in the Life */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-8 flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" />
                Day in the Life of a Teacher
              </h3>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-slate-800 hidden md:block"></div>
                
                <div className="space-y-8">
                  <TimelineItem 
                    time="3:00 PM - 5:00 PM"
                    traditionalTitle="Manual Grading & Feedback"
                    traditionalDesc="Reading through 40 essays, writing individual comments, calculating scores manually."
                    aiTitle="AI-Assisted Grading"
                    aiDesc="AI highlights grammar issues, suggests rubric scores, and drafts personalized feedback. Teacher reviews and approves."
                    saved="1.5 hours saved"
                  />
                  <TimelineItem 
                    time="5:00 PM - 7:00 PM"
                    traditionalTitle="Creating Tomorrow's Lesson"
                    traditionalDesc="Searching for resources, building PPTs from scratch, writing worksheets."
                    aiTitle="AI Content Generation"
                    aiDesc="Prompting AI for a lesson outline, generating a presentation draft, and auto-creating a quiz based on the topic."
                    saved="1.5 hours saved"
                  />
                  <TimelineItem 
                    time="7:00 PM - 8:30 PM"
                    traditionalTitle="Admin & Parent Comms"
                    traditionalDesc="Drafting emails to parents, filling out daily logs, organizing files."
                    aiTitle="Automated Communications"
                    aiDesc="Using AI to draft professional emails from bullet points, auto-summarizing daily logs."
                    saved="1.0 hour saved"
                  />
                </div>
              </div>
            </div>

            {/* Qualitative Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <BenefitCard 
                icon={<Heart className="w-8 h-8 text-rose-400" />}
                title="Reduced Burnout"
                desc="Teachers reclaim their evenings and weekends, leading to higher job satisfaction and lower turnover rates."
              />
              <BenefitCard 
                icon={<BrainCircuit className="w-8 h-8 text-blue-400" />}
                title="Personalized Learning"
                desc="With extra time, teachers can focus on 1-on-1 interventions and tailor approaches to individual student needs."
              />
              <BenefitCard 
                icon={<Users className="w-8 h-8 text-amber-400" />}
                title="Improved Quality"
                desc="AI acts as a brainstorming partner, bringing fresh, creative, and diverse ideas into the classroom."
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Components

function MetricCard({ title, value, subtitle, icon, trend }: { title: string, value: string, subtitle: string, icon: React.ReactNode, trend: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 relative overflow-hidden group hover:border-slate-700 transition-colors"
    >
      <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity transform group-hover:scale-110 duration-300">
        {icon}
      </div>
      <h4 className="text-slate-400 text-sm font-medium mb-2">{title}</h4>
      <div className="text-3xl font-bold text-slate-50 mb-1">{value}</div>
      <p className="text-xs text-slate-500">{subtitle}</p>
    </motion.div>
  );
}

function TimelineItem({ time, traditionalTitle, traditionalDesc, aiTitle, aiDesc, saved }: any) {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center relative">
      {/* Traditional Side */}
      <div className="w-full md:w-1/2 bg-slate-900/40 border border-slate-800 p-5 rounded-xl md:text-right">
        <div className="text-xs font-mono text-slate-500 mb-2">{time}</div>
        <h4 className="font-semibold text-slate-300 mb-2">{traditionalTitle}</h4>
        <p className="text-sm text-slate-400">{traditionalDesc}</p>
      </div>
      
      {/* Center Node */}
      <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-slate-950 border-2 border-slate-800 items-center justify-center z-10">
        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
      </div>

      {/* AI Side */}
      <div className="w-full md:w-1/2 bg-blue-950/20 border border-blue-900/50 p-5 rounded-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-emerald-500/20 text-emerald-400 text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-bl-lg">
          {saved}
        </div>
        <div className="text-xs font-mono text-blue-400 mb-2">AI-Enabled</div>
        <h4 className="font-semibold text-blue-100 mb-2">{aiTitle}</h4>
        <p className="text-sm text-blue-200/70">{aiDesc}</p>
      </div>
    </div>
  );
}

function BenefitCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 text-center hover:bg-slate-800/40 transition-colors">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-800/50 mb-4">
        {icon}
      </div>
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}

// Helper functions for table descriptions
function getTraditionalDesc(id: TaskCategory): string {
  const descs = {
    lessonPlanning: "Manual research, writing objectives, structuring activities from scratch.",
    contentCreation: "Designing PPTs, typing out notes, manually creating worksheets.",
    assessment: "Writing quiz questions manually, grading papers one by one.",
    feedback: "Writing individual comments for every student's assignment.",
    admin: "Drafting emails, formatting reports, data entry."
  };
  return descs[id];
}

function getAiDesc(id: TaskCategory): string {
  const descs = {
    lessonPlanning: "AI generates structured lesson plans, objectives, and activity ideas instantly.",
    contentCreation: "AI drafts PPT outlines, generates reading materials and customized worksheets.",
    assessment: "AI generates varied question banks and assists in auto-grading or rubric matching.",
    feedback: "AI drafts personalized, constructive feedback based on student performance data.",
    admin: "AI drafts professional emails, summarizes meetings, and formats data."
  };
  return descs[id];
}
