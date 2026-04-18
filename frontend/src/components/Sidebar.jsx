import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, History, MessageSquare, Pill, UserRound, PlusSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  const links = [
    { name: 'Dashboard', path: '/patient/dashboard', icon: LayoutDashboard },
    { name: 'History', path: '/history', icon: History },
    { name: 'Chatbox', path: '/chatbox', icon: MessageSquare },
    { name: 'Remedies', path: '/remedies', icon: Pill },
    { name: 'Account Details', path: '/account', icon: UserRound },
  ];

  return (
    <aside
      className="fixed left-0 top-0 h-screen w-1/5 min-w-[250px] text-slate-100 flex flex-col shadow-2xl border-r border-white/30 backdrop-blur-md bg-gradient-to-b from-white/25 to-[#dbeafe]/15"
      aria-label="Primary navigation sidebar"
    >
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-medical-primary to-medical-accent bg-clip-text text-transparent flex items-center gap-2">
          <PlusSquare className="h-6 w-6 text-medical-primary" strokeWidth={1.5} />
          HealthConnect
        </h1>
      </div>
      <motion.nav
        className="flex-1 px-4 space-y-2 mt-4"
        aria-label="Main sections"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.08,
              delayChildren: 0.12,
            },
          },
        }}
      >
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <motion.div
              key={link.name}
              variants={{
                hidden: { opacity: 0, x: -14 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
              }}
            >
              <NavLink
                to={link.path}
                aria-label={`${link.name} page`}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group",
                    isActive
                      ? "bg-medical-primary/20 text-medical-primary border border-medical-primary/30 shadow-[0_0_16px_rgba(13,148,136,0.35)]"
                      : "text-slate-600 hover:bg-white/40 hover:text-slate-900"
                  )
                }
              >
                <Icon className={cn("h-5 w-5 transition-transform group-hover:scale-110")} strokeWidth={1.5} />
                <span className="font-medium text-sm">{link.name}</span>
              </NavLink>
            </motion.div>
          );
        })}
      </motion.nav>
      <div className="p-4 border-t border-white/20">
        <div className="bg-white/30 rounded-lg p-4 flex flex-col gap-2 relative overflow-hidden group border border-white/35">
          <div className="absolute inset-0 bg-gradient-to-br from-medical-primary/10 to-medical-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-sm font-semibold text-slate-800 z-10">AI Health Assistant</h3>
          <p className="text-xs text-slate-600 z-10">Coming soon in the next update.</p>
        </div>
      </div>
    </aside>
  );
}
