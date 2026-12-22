import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FolderKanban, Plus, Search, Calendar, Users, CheckCircle2,
  Clock, AlertTriangle, PauseCircle, ChevronRight, X, FileText,
  MessageSquare, Paperclip, Send, Target, Truck, StickyNote,
  ArrowLeft, TrendingUp, Edit2, Trash2
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';

type ProjectStatus = 'Active' | 'Completed' | 'On Hold' | 'Delayed';

interface Milestone {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
}

interface Delivery {
  id: string;
  title: string;
  dueDate: string;
  status: 'Pending' | 'In Progress' | 'Delivered' | 'Delayed';
  assignee: string;
}

interface Note {
  id: string;
  content: string;
  author: string;
  date: string;
  avatar: string;
}

interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  progress: number;
  startDate: string;
  endDate: string;
  team: string[];
  budget: string;
  spent: string;
  description: string;
  milestones: Milestone[];
  deliveries: Delivery[];
  notes: Note[];
}

const mockProjects: Project[] = [
  {
    id: 'PRJ001', name: 'ERP System Integration', client: 'TechCorp Ltd.', status: 'Active', progress: 68,
    startDate: '01 Mar 2026', endDate: '30 Sep 2026', team: ['RG', 'AK', 'PS', 'VM'], budget: '₹12,00,000', spent: '₹8,16,000',
    description: 'Full ERP integration with existing HR, Finance and Inventory modules.',
    milestones: [
      { id: 'm1', title: 'Requirements gathering', dueDate: '15 Mar 2026', completed: true },
      { id: 'm2', title: 'System design & architecture', dueDate: '31 Mar 2026', completed: true },
      { id: 'm3', title: 'HR module integration', dueDate: '30 Apr 2026', completed: true },
      { id: 'm4', title: 'Finance module integration', dueDate: '31 May 2026', completed: false },
      { id: 'm5', title: 'Inventory module integration', dueDate: '30 Jun 2026', completed: false },
      { id: 'm6', title: 'Testing & QA', dueDate: '31 Aug 2026', completed: false },
      { id: 'm7', title: 'Go-live & deployment', dueDate: '30 Sep 2026', completed: false },
    ],
    deliveries: [
      { id: 'd1', title: 'HR Module Documentation', dueDate: '30 Apr 2026', status: 'Delivered', assignee: 'Rohit Gupta' },
      { id: 'd2', title: 'Finance Integration Build', dueDate: '31 May 2026', status: 'In Progress', assignee: 'Anil Kumar' },
      { id: 'd3', title: 'Test Report Q1', dueDate: '15 Jun 2026', status: 'Delayed', assignee: 'Priya Sharma' },
      { id: 'd4', title: 'User Training Manual', dueDate: '31 Aug 2026', status: 'Pending', assignee: 'Vikram M.' },
    ],
    notes: [
      { id: 'n1', content: 'Client requested additional dashboard for CFO reporting. Adding to scope.', author: 'Rohit Gupta', date: '15 Jun 2026', avatar: 'RG' },
      { id: 'n2', content: 'Finance module API keys received. Can start integration this week.', author: 'Anil Kumar', date: '18 Jun 2026', avatar: 'AK' },
    ],
  },
  {
    id: 'PRJ002', name: 'Mobile App Redesign', client: 'Nexus Retail', status: 'Active', progress: 42,
    startDate: '15 Apr 2026', endDate: '15 Aug 2026', team: ['NK', 'AM', 'SK'], budget: '₹5,50,000', spent: '₹2,31,000',
    description: 'Complete redesign of mobile app UI/UX with new brand guidelines.',
    milestones: [
      { id: 'm1', title: 'UX Research & Audit', dueDate: '30 Apr 2026', completed: true },
      { id: 'm2', title: 'Wireframes approval', dueDate: '15 May 2026', completed: true },
      { id: 'm3', title: 'UI Design system', dueDate: '15 Jun 2026', completed: false },
      { id: 'm4', title: 'Development handoff', dueDate: '31 Jul 2026', completed: false },
    ],
    deliveries: [
      { id: 'd1', title: 'UX Audit Report', dueDate: '30 Apr 2026', status: 'Delivered', assignee: 'Neha Kumari' },
      { id: 'd2', title: 'Figma Prototype v2', dueDate: '15 Jun 2026', status: 'In Progress', assignee: 'Arun Mehta' },
    ],
    notes: [
      { id: 'n1', content: 'Client approved color palette. Moving forward with full design system.', author: 'Neha Kumari', date: '19 Jun 2026', avatar: 'NK' },
    ],
  },
  {
    id: 'PRJ003', name: 'Data Analytics Platform', client: 'FinServ Group', status: 'Delayed', progress: 25,
    startDate: '01 Jan 2026', endDate: '30 Jun 2026', team: ['PP', 'KJ', 'MS'], budget: '₹8,00,000', spent: '₹2,00,000',
    description: 'Business intelligence and analytics dashboard for financial data.',
    milestones: [
      { id: 'm1', title: 'Data source mapping', dueDate: '31 Jan 2026', completed: true },
      { id: 'm2', title: 'ETL pipeline setup', dueDate: '28 Feb 2026', completed: false },
    ],
    deliveries: [
      { id: 'd1', title: 'Data Architecture Doc', dueDate: '31 Jan 2026', status: 'Delivered', assignee: 'Prem Prakash' },
      { id: 'd2', title: 'ETL Module v1', dueDate: '28 Feb 2026', status: 'Delayed', assignee: 'Kiran Joshi' },
    ],
    notes: [
      { id: 'n1', content: 'Resource crunch caused 2 week delay. Escalating to management.', author: 'Prem Prakash', date: '10 Jun 2026', avatar: 'PP' },
    ],
  },
  {
    id: 'PRJ004', name: 'HR Portal v2.0', client: 'Internal', status: 'Completed', progress: 100,
    startDate: '01 Oct 2025', endDate: '28 Feb 2026', team: ['RG', 'AM', 'MS'], budget: '₹3,00,000', spent: '₹2,87,000',
    description: 'Internal HR portal upgrade with self-service capabilities.',
    milestones: [
      { id: 'm1', title: 'Phase 1 - Core Features', dueDate: '30 Nov 2025', completed: true },
      { id: 'm2', title: 'Phase 2 - Self Service', dueDate: '31 Jan 2026', completed: true },
      { id: 'm3', title: 'Go-live', dueDate: '28 Feb 2026', completed: true },
    ],
    deliveries: [
      { id: 'd1', title: 'Production Deployment', dueDate: '28 Feb 2026', status: 'Delivered', assignee: 'Rohit Gupta' },
    ],
    notes: [],
  },
  {
    id: 'PRJ005', name: 'Cloud Migration', client: 'TechCorp Ltd.', status: 'On Hold', progress: 15,
    startDate: '01 May 2026', endDate: '31 Dec 2026', team: ['VR', 'AK'], budget: '₹15,00,000', spent: '₹2,25,000',
    description: 'Migration of on-premise infrastructure to AWS cloud environment.',
    milestones: [
      { id: 'm1', title: 'Cloud assessment', dueDate: '31 May 2026', completed: true },
      { id: 'm2', title: 'Architecture design', dueDate: '30 Jun 2026', completed: false },
    ],
    deliveries: [
      { id: 'd1', title: 'Assessment Report', dueDate: '31 May 2026', status: 'Delivered', assignee: 'Vikram Rao' },
    ],
    notes: [
      { id: 'n1', content: 'Project on hold pending budget approval from board.', author: 'Admin', date: '01 Jun 2026', avatar: 'AD' },
    ],
  },
];

const statusConfig: Record<ProjectStatus, { color: string; bg: string; icon: React.ReactNode; dot: string }> = {
  Active: { color: 'text-teal-700', bg: 'bg-teal-50 border-teal-200', icon: <TrendingUp className="w-3 h-3" />, dot: 'bg-teal-500' },
  Completed: { color: 'text-violet-700', bg: 'bg-violet-50 border-violet-200', icon: <CheckCircle2 className="w-3 h-3" />, dot: 'bg-violet-500' },
  'On Hold': { color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: <PauseCircle className="w-3 h-3" />, dot: 'bg-amber-500' },
  Delayed: { color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200', icon: <AlertTriangle className="w-3 h-3" />, dot: 'bg-rose-500' },
};

const deliveryStatus: Record<string, { color: string; bg: string }> = {
  Pending: { color: 'text-slate-600', bg: 'bg-slate-100' },
  'In Progress': { color: 'text-blue-700', bg: 'bg-blue-50' },
  Delivered: { color: 'text-teal-700', bg: 'bg-teal-50' },
  Delayed: { color: 'text-rose-700', bg: 'bg-rose-50' },
};

const avatarColors = ['from-violet-500 to-purple-600', 'from-teal-500 to-cyan-600', 'from-indigo-500 to-blue-600', 'from-amber-500 to-orange-500', 'from-rose-500 to-pink-600'];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'timeline' | 'deliveries' | 'notes'>('timeline');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');
  const [newNote, setNewNote] = useState('');
  const [projects, setProjects] = useState(mockProjects);
  const [showNewModal, setShowNewModal] = useState(false);
  const [newProject, setNewProject] = useState({ name: '', client: '', description: '', startDate: '', endDate: '', budget: '' });

  const filtered = projects.filter(p =>
    (statusFilter === 'all' || p.status === statusFilter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addNote = () => {
    if (!newNote.trim() || !selectedProject) return;
    const note: Note = { id: `n${Date.now()}`, content: newNote.trim(), author: 'Admin User', date: '19 Jun 2026', avatar: 'AD' };
    setProjects(prev => prev.map(p => p.id === selectedProject.id ? { ...p, notes: [...p.notes, note] } : p));
    setSelectedProject(prev => prev ? { ...prev, notes: [...prev.notes, note] } : null);
    setNewNote('');
  };

  const toggleMilestone = (milestoneId: string) => {
    if (!selectedProject) return;
    setProjects(prev => prev.map(p =>
      p.id === selectedProject.id
        ? { ...p, milestones: p.milestones.map(m => m.id === milestoneId ? { ...m, completed: !m.completed } : m) }
        : p
    ));
    setSelectedProject(prev => prev ? {
      ...prev,
      milestones: prev.milestones.map(m => m.id === milestoneId ? { ...m, completed: !m.completed } : m)
    } : null);
  };

  if (selectedProject) {
    const cfg = statusConfig[selectedProject.status];
    const completedMilestones = selectedProject.milestones.filter(m => m.completed).length;

    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-6 space-y-5">
        {/* Back + Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setSelectedProject(null)} className="gap-2 text-slate-600 hover:text-slate-800 rounded-xl">
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </Button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center text-white">
                  <FolderKanban className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">{selectedProject.name}</h1>
                  <p className="text-sm text-slate-500">{selectedProject.client}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-2 max-w-xl">{selectedProject.description}</p>
            </div>
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${cfg.bg} ${cfg.color}`}>
              {cfg.icon} {selectedProject.status}
            </span>
          </div>

          {/* Meta */}
          <div className="grid grid-cols-4 gap-4 mt-5 pt-5 border-t border-slate-100">
            {[
              { label: 'Start Date', value: selectedProject.startDate, icon: <Calendar className="w-4 h-4 text-teal-500" /> },
              { label: 'End Date', value: selectedProject.endDate, icon: <Calendar className="w-4 h-4 text-violet-500" /> },
              { label: 'Budget', value: selectedProject.budget, icon: <Target className="w-4 h-4 text-amber-500" /> },
              { label: 'Spent', value: selectedProject.spent, icon: <TrendingUp className="w-4 h-4 text-rose-500" /> },
            ].map(m => (
              <div key={m.label} className="bg-slate-50 rounded-xl p-3">
                <div className="flex items-center gap-2 mb-1">{m.icon}<span className="text-xs text-slate-500">{m.label}</span></div>
                <div className="font-semibold text-slate-800">{m.value}</div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-700">Overall Progress</span>
              <span className="text-sm font-bold text-violet-600">{selectedProject.progress}%</span>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${selectedProject.progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-violet-500 to-purple-600 rounded-full"
              />
            </div>
          </div>

          {/* Team */}
          <div className="mt-4 flex items-center gap-3">
            <span className="text-sm text-slate-500">Team:</span>
            <div className="flex -space-x-2">
              {selectedProject.team.map((t, i) => (
                <div key={i} className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} text-white text-xs font-bold flex items-center justify-center ring-2 ring-white`}>{t}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-100">
            {(['timeline', 'deliveries', 'notes'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`relative flex items-center gap-2 px-6 py-4 text-sm font-medium capitalize transition-colors ${
                  activeTab === tab ? 'text-violet-600' : 'text-slate-500 hover:text-slate-700'
                }`}>
                {tab === 'timeline' && <Clock className="w-4 h-4" />}
                {tab === 'deliveries' && <Truck className="w-4 h-4" />}
                {tab === 'notes' && <StickyNote className="w-4 h-4" />}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === 'timeline' && <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md">{completedMilestones}/{selectedProject.milestones.length}</span>}
                {tab === 'notes' && <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md">{selectedProject.notes.length}</span>}
                {activeTab === tab && <motion.div layoutId="tabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-500" />}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'timeline' && (
                <motion.div key="timeline" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-3">
                  {selectedProject.milestones.map((m, i) => (
                    <div key={m.id} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${m.completed ? 'bg-teal-50/50 border-teal-200' : 'bg-slate-50 border-slate-200'}`}>
                      <button onClick={() => toggleMilestone(m.id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${m.completed ? 'bg-teal-500 border-teal-500' : 'border-slate-300 hover:border-teal-400'}`}>
                        {m.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </button>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${m.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>{m.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1"><Calendar className="w-3 h-3" />{m.dueDate}</p>
                      </div>
                      <div className={`text-xs font-medium px-2.5 py-1 rounded-lg ${m.completed ? 'bg-teal-100 text-teal-700' : 'bg-slate-200 text-slate-600'}`}>
                        {m.completed ? 'Done' : 'Pending'}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'deliveries' && (
                <motion.div key="deliveries" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-3">
                  {selectedProject.deliveries.map(d => {
                    const ds = deliveryStatus[d.status];
                    return (
                      <div key={d.id} className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-colors">
                        <div className="w-9 h-9 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-xl flex items-center justify-center">
                          <Truck className="w-4 h-4 text-indigo-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-slate-800">{d.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5">Assigned to {d.assignee} · Due {d.dueDate}</p>
                        </div>
                        <span className={`text-xs font-medium px-3 py-1.5 rounded-lg ${ds.bg} ${ds.color}`}>{d.status}</span>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === 'notes' && (
                <motion.div key="notes" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                  {selectedProject.notes.length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                      <StickyNote className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      <p className="text-sm">No notes yet. Add the first one below.</p>
                    </div>
                  )}
                  {selectedProject.notes.map(n => (
                    <div key={n.id} className="bg-amber-50/60 border border-amber-200/60 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-7 h-7 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">{n.avatar}</div>
                        <div>
                          <p className="text-sm font-medium text-slate-800">{n.author}</p>
                          <p className="text-xs text-slate-400">{n.date}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{n.content}</p>
                    </div>
                  ))}
                  <div className="flex gap-3 mt-4">
                    <Input
                      value={newNote}
                      onChange={e => setNewNote(e.target.value)}
                      placeholder="Add a note..."
                      className="flex-1 rounded-xl border-slate-200 focus:border-amber-400 focus:ring-amber-400/20"
                      onKeyDown={e => e.key === 'Enter' && addNote()}
                    />
                    <Button onClick={addNote} disabled={!newNote.trim()} className="rounded-xl bg-amber-500 hover:bg-amber-600 text-white gap-2">
                      <Send className="w-4 h-4" /> Add
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Projects</h1>
          <p className="text-slate-500 text-sm mt-0.5">{projects.length} total projects · timeline, delivery & notes</p>
        </div>
        <Button onClick={() => setShowNewModal(true)} className="bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700 shadow-md gap-2 rounded-xl">
          <Plus className="w-4 h-4" /> New Project
        </Button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-4 gap-4">
        {((['Active', 'Completed', 'On Hold', 'Delayed'] as const).slice(0).map(s => s as ProjectStatus)).map(s => {
          const count = projects.filter(p => p.status === s).length;
          const cfg = statusConfig[s];
          return (
            <motion.button
              key={s}
              whileHover={{ y: -2 }}
              onClick={() => setStatusFilter(s === statusFilter ? 'all' : s)}
              className={`p-4 rounded-2xl border text-left transition-all ${statusFilter === s ? `${cfg.bg} ${cfg.color} shadow-md` : 'bg-white border-slate-200 hover:border-slate-300'}`}
            >
              <div className="text-2xl font-bold">{count}</div>
              <div className="text-sm font-medium mt-0.5 flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                {s}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..." className="pl-9 rounded-xl border-slate-200" />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((project, i) => {
          const cfg = statusConfig[project.status];
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4, boxShadow: '0 16px 40px -8px rgba(0,0,0,0.12)' }}
              onClick={() => { setSelectedProject(project); setActiveTab('timeline'); }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 cursor-pointer group transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl flex items-center justify-center">
                  <FolderKanban className="w-5 h-5 text-violet-600" />
                </div>
                <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg border ${cfg.bg} ${cfg.color}`}>
                  {cfg.icon} {project.status}
                </span>
              </div>

              <h3 className="font-semibold text-slate-800 group-hover:text-violet-700 transition-colors">{project.name}</h3>
              <p className="text-sm text-slate-500 mt-0.5">{project.client}</p>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed line-clamp-2">{project.description}</p>

              <div className="mt-4">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs text-slate-500">Progress</span>
                  <span className="text-xs font-bold text-violet-600">{project.progress}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-500 to-purple-600 rounded-full" style={{ width: `${project.progress}%` }} />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{project.endDate}</span>
                </div>
                <div className="flex -space-x-1.5">
                  {project.team.slice(0, 3).map((t, j) => (
                    <div key={j} className={`w-6 h-6 rounded-full bg-gradient-to-br ${avatarColors[j % avatarColors.length]} text-white text-xs font-bold flex items-center justify-center ring-2 ring-white`}>{t}</div>
                  ))}
                  {project.team.length > 3 && <div className="w-6 h-6 rounded-full bg-slate-200 text-xs font-bold flex items-center justify-center ring-2 ring-white text-slate-600">+{project.team.length - 3}</div>}
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-violet-500 transition-colors" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* New Project Modal */}
      <AnimatePresence>
        {showNewModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 z-40" onClick={() => setShowNewModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-bold text-slate-800 text-lg">New Project</h2>
                  <p className="text-sm text-slate-500 mt-0.5">Fill in the project details to get started</p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowNewModal(false)} className="w-8 h-8 p-0 rounded-lg"><X className="w-4 h-4" /></Button>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Project Name', key: 'name', placeholder: 'e.g. ERP System Integration' },
                  { label: 'Client', key: 'client', placeholder: 'e.g. TechCorp Ltd.' },
                  { label: 'Description', key: 'description', placeholder: 'Brief project description...' },
                  { label: 'Budget', key: 'budget', placeholder: 'e.g. ₹10,00,000' },
                ].map(f => (
                  <div key={f.key} className="space-y-1.5">
                    <Label className="text-sm font-medium text-slate-700">{f.label}</Label>
                    <Input value={newProject[f.key as keyof typeof newProject]} onChange={e => setNewProject(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} className="rounded-xl border-slate-200 focus:border-violet-400 focus:ring-violet-400/20" />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium text-slate-700">Start Date</Label>
                    <Input type="date" value={newProject.startDate} onChange={e => setNewProject(p => ({ ...p, startDate: e.target.value }))} className="rounded-xl border-slate-200" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium text-slate-700">End Date</Label>
                    <Input type="date" value={newProject.endDate} onChange={e => setNewProject(p => ({ ...p, endDate: e.target.value }))} className="rounded-xl border-slate-200" />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowNewModal(false)} className="flex-1 rounded-xl border-slate-200">Cancel</Button>
                <Button
                  onClick={() => {
                    if (!newProject.name || !newProject.client) return;
                    const proj: Project = {
                      id: `PRJ${Date.now()}`, name: newProject.name, client: newProject.client,
                      status: 'Active', progress: 0, startDate: newProject.startDate || '19 Jun 2026',
                      endDate: newProject.endDate || 'TBD', team: ['AD'], budget: newProject.budget || 'TBD', spent: '₹0',
                      description: newProject.description, milestones: [], deliveries: [], notes: [],
                    };
                    setProjects(prev => [proj, ...prev]);
                    setNewProject({ name: '', client: '', description: '', startDate: '', endDate: '', budget: '' });
                    setShowNewModal(false);
                  }}
                  disabled={!newProject.name || !newProject.client}
                  className="flex-1 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:from-violet-600 hover:to-purple-700">
                  Create Project
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
