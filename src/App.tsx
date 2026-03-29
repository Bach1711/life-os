/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  CheckCircle2, 
  BarChart3, 
  User, 
  Settings, 
  Menu, 
  Bell, 
  Search, 
  Plus, 
  ArrowRight, 
  Clock, 
  Flag, 
  TrendingUp, 
  Timer, 
  Smile, 
  Meh, 
  Frown, 
  Calendar, 
  BookOpen, 
  Quote, 
  Droplets, 
  Laptop, 
  Moon,
  Sun,
  Wind,
  Info,
  Flame,
  Circle,
  MoreHorizontal,
  Archive,
  ArchiveRestore,
  Pencil,
  Trash2,
  Check,
  X,
  Trophy,
  Target,
  Shield,
  Lock,
  Mail,
  Globe,
  ChevronLeft,
  ChevronRight,
  Camera,
  Upload,
  Image as ImageIcon,
  LayoutGrid,
  Eye,
  EyeOff,
  Apple,
  Zap,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, Language } from './translations';

type Screen = 'login' | 'dashboard' | 'tasks' | 'goals' | 'stats' | 'profile' | 'settings';

const getVNTimeStr = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export default function App() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('lifeos_profile');
    if (saved) return JSON.parse(saved);
    return {
      name: 'Bách Yêu Khánh',
      nickname: 'Khánh',
      email: 'bachyeukhanh123@gmail.com',
      bio: 'Người dùng Life OS',
      avatar: 'https://picsum.photos/seed/user123/200/200'
    };
  });

  useEffect(() => {
    localStorage.setItem('lifeos_profile', JSON.stringify(profile));
  }, [profile]);

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('lifeos_notifications');
    if (saved) return JSON.parse(saved);
    return {
      push: true,
      email: false,
      reminders: true
    };
  });

  useEffect(() => {
    localStorage.setItem('lifeos_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const [productivitySettings, setProductivitySettings] = useState(() => {
    const saved = localStorage.getItem('lifeos_productivity');
    if (saved) return JSON.parse(saved);
    return {
      dailyGoalTarget: 80,
      focusMode: false
    };
  });

  useEffect(() => {
    localStorage.setItem('lifeos_productivity', JSON.stringify(productivitySettings));
  }, [productivitySettings]);

  const [privacySettings, setPrivacySettings] = useState(() => {
    const saved = localStorage.getItem('lifeos_privacy');
    if (saved) return JSON.parse(saved);
    return {
      twoFactor: false,
      publicProfile: true
    };
  });

  useEffect(() => {
    localStorage.setItem('lifeos_privacy', JSON.stringify(privacySettings));
  }, [privacySettings]);

  const [userPassword, setUserPassword] = useState(() => {
    const saved = localStorage.getItem('lifeos_password');
    return saved || 'Yennhu160506@';
  });

  useEffect(() => {
    localStorage.setItem('lifeos_password', userPassword);
  }, [userPassword]);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('lifeos_theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('lifeos_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('lifeos_language');
    return (saved as Language) || 'vi';
  });

  useEffect(() => {
    localStorage.setItem('lifeos_language', language);
  }, [language]);

  const t = translations[language];

  const [currentScreen, setCurrentScreen] = useState<Screen>(() => {
    const saved = localStorage.getItem('lifeos_logged_in');
    return saved === 'true' ? 'dashboard' : 'login';
  });

  const handleLogin = (email?: string, password?: string) => {
    // For this demo, we check against the requested credentials
    const validEmail = 'bachyeukhanh123@gmail.com';
    const validPassword = userPassword;

    if (email === validEmail && password === validPassword) {
      localStorage.setItem('lifeos_logged_in', 'true');
      setCurrentScreen('dashboard');
      return true;
    }
    return false;
  };

  const changePassword = (current: string, newPass: string) => {
    if (current === userPassword) {
      setUserPassword(newPass);
      return { success: true };
    }
    return { success: false, message: 'Mật khẩu hiện tại không chính xác' };
  };

  const handleLogout = () => {
    localStorage.removeItem('lifeos_logged_in');
    setCurrentScreen('login');
    setShowSidebar(false);
  };
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const getVNTime = () => {
    return new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Ho_Chi_Minh' }));
  };

  const [currentTime, setCurrentTime] = useState(getVNTime());

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('lifeos_tasks');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', title: "Review project proposal", priority: "High", startTime: "14:00", endTime: "15:30", completed: false },
      { id: '2', title: "Design system updates", priority: "Medium", startTime: "09:00", endTime: "10:00", completed: false },
      { id: '3', title: "Weekly sync meeting", priority: "Low", startTime: "10:30", endTime: "11:30", completed: true },
    ];
  });

  const [taskStreak, setTaskStreak] = useState(() => {
    return Number(localStorage.getItem('lifeos_streak') || '0');
  });

  useEffect(() => {
    localStorage.setItem('lifeos_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('lifeos_streak', taskStreak.toString());
  }, [taskStreak]);

  useEffect(() => {
    const timer = setInterval(() => {
      const newTime = getVNTime();
      
      // Check if date changed (cleanup old tasks)
      setCurrentTime(prevTime => {
        const prevDateStr = getVNTimeStr(prevTime);
        const newDateStr = getVNTimeStr(newTime);
        
        if (newDateStr !== prevDateStr) {
          // Date changed! Calculate streak
          const yesterdayTasks = tasks.filter(t => (t.date || prevDateStr) === prevDateStr);
          if (yesterdayTasks.length > 0) {
            const allDoneOnTime = yesterdayTasks.every(t => t.completed);
            if (allDoneOnTime) {
              setTaskStreak(s => s + 1);
            } else {
              setTaskStreak(0);
            }
          }

          // Perform cleanup
          setTasks(prevTasks => prevTasks.filter(task => {
            const taskDateStr = task.date || prevDateStr; // Assume today if no date
            
            // If task is from a previous day
            if (taskDateStr < newDateStr) {
              // Check if it's completed (archived) or missed
              const [eH, eM] = task.endTime.split(':').map(Number);
              const taskEndDate = new Date(taskDateStr);
              taskEndDate.setHours(eH, eM, 0, 0);
              const lockTime = new Date(taskEndDate.getTime() + 15 * 60 * 1000);
              
              const isMissed = !task.completed && newTime > lockTime;
              const isArchived = task.completed;
              
              // Remove if missed or archived
              if (isMissed || isArchived) return false;
            }
            return true;
          }));
        }
        return newTime;
      });
    }, 10000); 
    return () => clearInterval(timer);
  }, [tasks]);

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const updateTaskTitle = (id: string, newTitle: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, title: newTitle } : t));
  };

  const updateTaskDescription = (id: string, newDescription: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, description: newDescription } : t));
  };

  const updateTaskTime = (id: string, startTime: string, endTime: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, startTime, endTime } : t));
  };

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('lifeos_goals');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: '1',
        title: "Run a Marathon",
        date: "Dec 31, 2024",
        progress: 65,
        tag: "Endurance",
        image: "https://picsum.photos/seed/marathon/400/200",
        milestones: [
          { label: 'Complete 10k run', done: true },
          { label: 'Buy marathon gear', done: true },
          { label: '15-mile long run', done: false },
          { label: 'Full marathon day', done: false },
        ],
        status: 'Active'
      },
      {
        id: '2',
        title: "Emergency Fund ($10k)",
        date: "Oct 15, 2024",
        progress: 32,
        tag: "Savings",
        image: "https://picsum.photos/seed/savings/400/200",
        milestones: [
          { label: 'Save first $1,000', done: true },
          { label: 'Reach $5,000 milestone', done: false },
          { label: 'Invest surplus interest', done: false },
        ],
        status: 'Active'
      },
      {
        id: '3',
        title: "Learn React Native",
        date: "Aug 20, 2024",
        progress: 100,
        tag: "Skills",
        image: "https://picsum.photos/seed/react/400/200",
        milestones: [
          { label: 'Basic JS refresher', done: true },
          { label: 'React fundamentals', done: true },
          { label: 'Build first app', done: true },
        ],
        status: 'Completed'
      },
      {
        id: '4',
        title: "Read 12 Books",
        date: "Sep 01, 2024",
        progress: 100,
        tag: "Personal",
        image: "https://picsum.photos/seed/books/400/200",
        milestones: [
          { label: 'Read 1 book/month', done: true },
        ],
        status: 'Completed'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('lifeos_goals', JSON.stringify(goals));
  }, [goals]);

  const addGoal = (title: string, tag: string) => {
    const newGoal: Goal = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      tag,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      progress: 0,
      image: `https://picsum.photos/seed/${title}/400/300`,
      milestones: [],
      status: 'Active'
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const updateGoal = (updatedGoal: Goal) => {
    setGoals(prev => prev.map(g => g.id === updatedGoal.id ? updatedGoal : g));
  };

  const archiveGoal = (id: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, status: 'Archived' } : g));
  };

  const restoreGoal = (id: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, status: g.progress === 100 ? 'Completed' : 'Active' } : g));
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login': return <LoginScreen onLogin={handleLogin} t={t} />;
      case 'dashboard': return <DashboardScreen profile={profile} tasks={tasks} currentTime={currentTime} streak={taskStreak} onMenuClick={() => setShowSidebar(true)} onAvatarClick={() => setCurrentScreen('profile')} onNavigate={setCurrentScreen} language={language} t={t} />;
      case 'tasks': return (
        <TasksScreen 
          profile={profile}
          tasks={tasks} 
          setTasks={setTasks} 
          isAdding={isAddingTask} 
          setIsAdding={setIsAddingTask}
          newTaskTitle={newTaskTitle}
          setNewTaskTitle={setNewTaskTitle}
          onDeleteTask={deleteTask}
          onUpdateTaskTitle={updateTaskTitle}
          onUpdateTaskDescription={updateTaskDescription}
          onUpdateTaskTime={updateTaskTime}
          currentTime={currentTime}
          onMenuClick={() => setShowSidebar(true)}
          onAvatarClick={() => setCurrentScreen('profile')}
          t={t}
        />
      );
      case 'goals': return (
        <GoalsScreen 
          profile={profile}
          goals={goals} 
          updateGoal={updateGoal} 
          archiveGoal={archiveGoal} 
          restoreGoal={restoreGoal} 
          deleteGoal={deleteGoal} 
          addGoal={addGoal}
          isAdding={isAddingGoal}
          setIsAdding={setIsAddingGoal}
          onMenuClick={() => setShowSidebar(true)}
          onAvatarClick={() => setCurrentScreen('profile')}
          t={t}
        />
      );
      case 'stats': return <StatsScreen profile={profile} tasks={tasks} goals={goals} streak={taskStreak} currentTime={currentTime} onMenuClick={() => setShowSidebar(true)} onSettingsClick={() => setCurrentScreen('settings')} onAvatarClick={() => setCurrentScreen('profile')} language={language} t={t} />;
      case 'profile': return <ProfileScreen profile={profile} setProfile={setProfile} notifications={notifications} setNotifications={setNotifications} productivitySettings={productivitySettings} setProductivitySettings={setProductivitySettings} privacySettings={privacySettings} setPrivacySettings={setPrivacySettings} theme={theme} setTheme={setTheme} changePassword={changePassword} tasks={tasks} goals={goals} streak={taskStreak} onMenuClick={() => setShowSidebar(true)} onSettingsClick={() => setCurrentScreen('settings')} onLogout={handleLogout} language={language} t={t} />;
      case 'settings': return <SettingsScreen theme={theme} setTheme={setTheme} onBack={() => setCurrentScreen('profile')} onMenuClick={() => setShowSidebar(true)} onLogout={handleLogout} language={language} setLanguage={setLanguage} t={t} />;
      default: return <DashboardScreen profile={profile} tasks={tasks} currentTime={currentTime} streak={taskStreak} onMenuClick={() => setShowSidebar(true)} onAvatarClick={() => setCurrentScreen('profile')} onNavigate={setCurrentScreen} language={language} t={t} />;
    }
  };

  return (
    <div className={`flex flex-col min-h-screen bg-app-bg text-app-text font-sans transition-colors duration-300`}>
      <AnimatePresence>
        {showSidebar && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSidebar(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[280px] bg-app-card z-[70] shadow-2xl border-r border-app-border flex flex-col"
            >
              <div className="p-6 border-b border-app-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                    <LayoutDashboard className="text-white" size={24} />
                  </div>
                  <div>
                    <h2 className="font-bold text-lg">Life OS</h2>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Version 2.4.0</p>
                  </div>
                </div>
                <button 
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-app-bg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                >
                  {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
              </div>

              <div className="p-4 border-b border-app-border">
                <button 
                  onClick={() => { setCurrentScreen('profile'); setShowSidebar(false); }}
                  className="w-full bg-slate-100 dark:bg-app-bg rounded-xl p-3 flex items-center gap-3 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-left"
                >
                  <div className="size-10 rounded-full overflow-hidden border border-app-border">
                    <img src={profile.avatar} alt="User" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{profile.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">Pro Member</p>
                  </div>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                <SidebarItem 
                  active={currentScreen === 'dashboard'} 
                  onClick={() => { setCurrentScreen('dashboard'); setShowSidebar(false); }} 
                  icon={<LayoutDashboard size={20} />} 
                  label={t.dashboard} 
                />
                <SidebarItem 
                  active={currentScreen === 'tasks'} 
                  onClick={() => { setCurrentScreen('tasks'); setShowSidebar(false); }} 
                  icon={<CheckCircle2 size={20} />} 
                  label={t.tasks} 
                />
                <SidebarItem 
                  active={currentScreen === 'goals'} 
                  onClick={() => { setCurrentScreen('goals'); setShowSidebar(false); }} 
                  icon={<Flag size={20} />} 
                  label={t.goals} 
                />
                <SidebarItem 
                  active={currentScreen === 'stats'} 
                  onClick={() => { setCurrentScreen('stats'); setShowSidebar(false); }} 
                  icon={<BarChart3 size={20} />} 
                  label={t.stats} 
                />
                <SidebarItem 
                  active={currentScreen === 'profile'} 
                  onClick={() => { setCurrentScreen('profile'); setShowSidebar(false); }} 
                  icon={<User size={20} />} 
                  label={t.profile} 
                />
                
                <SidebarItem 
                  active={currentScreen === 'settings'} 
                  onClick={() => { setCurrentScreen('settings'); setShowSidebar(false); }} 
                  icon={<Settings size={20} />} 
                  label={t.settings} 
                />
                <SidebarItem onClick={handleLogout} icon={<LogOut size={20} className="text-red-400" />} label={t.logout} />
              </div>

              <div className="p-4 border-t border-app-border">
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-colors font-bold text-sm"
                >
                  <LogOut size={20} />
                  {t.logout}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className={`flex-1 overflow-y-auto ${currentScreen !== 'login' ? 'pb-24' : ''}`}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Navigation */}
      {currentScreen !== 'login' && (
        <nav className="fixed bottom-0 left-0 right-0 bg-app-card/80 backdrop-blur-lg border-t border-app-border px-2 py-2 z-50">
          <div className="flex items-center justify-around max-w-lg mx-auto">
            <NavButton 
              active={currentScreen === 'dashboard'} 
              onClick={() => setCurrentScreen('dashboard')} 
              icon={<LayoutDashboard size={20} />} 
              label={t.home} 
            />
            <NavButton 
              active={currentScreen === 'tasks'} 
              onClick={() => setCurrentScreen('tasks')} 
              icon={<CheckCircle2 size={20} />} 
              label={t.tasks} 
            />
            <div className="relative -top-6">
              <AnimatePresence>
                {showAddMenu && (
                  <>
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setShowAddMenu(false)}
                      className="fixed inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm z-[-1]"
                    />
                    <motion.div 
                      initial={{ opacity: 0, y: 20, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 20, scale: 0.8 }}
                      className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col gap-3 w-40"
                    >
                      <button 
                        onClick={() => {
                          setCurrentScreen('tasks');
                          setIsAddingTask(true);
                          setShowAddMenu(false);
                        }}
                        className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl flex items-center gap-3 shadow-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                      >
                        <div className="size-8 rounded-lg bg-blue-600/10 dark:bg-blue-600/20 flex items-center justify-center text-blue-600">
                          <CheckCircle2 size={18} />
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{t.add_task}</span>
                      </button>
                      <button 
                        onClick={() => {
                          setCurrentScreen('goals');
                          setIsAddingGoal(true);
                          setShowAddMenu(false);
                        }}
                        className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl flex items-center gap-3 shadow-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                      >
                        <div className="size-8 rounded-lg bg-emerald-600/10 dark:bg-emerald-600/20 flex items-center justify-center text-emerald-600">
                          <Flag size={18} />
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{t.add_goal}</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
              <button 
                onClick={() => setShowAddMenu(!showAddMenu)}
                className={`bg-blue-600 text-white size-14 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/40 border-4 border-app-bg hover:bg-blue-700 transition-all active:scale-95 ${showAddMenu ? 'rotate-45 bg-slate-700 shadow-none' : ''}`}
              >
                <Plus size={32} />
              </button>
            </div>
            <NavButton 
              active={currentScreen === 'goals'} 
              onClick={() => setCurrentScreen('goals')} 
              icon={<Flag size={20} />} 
              label={t.goals} 
            />
            <NavButton 
              active={currentScreen === 'stats'} 
              onClick={() => setCurrentScreen('stats')} 
              icon={<BarChart3 size={20} />} 
              label={t.stats} 
            />
          </div>
        </nav>
      )}
    </div>
  );
}

function SidebarItem({ active, onClick, icon, label }: { active?: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
    >
      <div className={active ? 'text-white' : 'text-slate-400'}>{icon}</div>
      <span className="text-sm font-bold">{label}</span>
      {active && <div className="ml-auto size-1.5 rounded-full bg-white" />}
    </button>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2 transition-colors ${active ? 'text-blue-600' : 'text-slate-400 dark:text-slate-200 hover:text-slate-600 dark:hover:text-white'}`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

// --- Screens ---

const PHILOSOPHICAL_QUOTES = [
  { text: "Cuộc đời không phải là tìm thấy chính mình. Cuộc đời là tạo ra chính mình.", author: "George Bernard Shaw" },
  { text: "Hạnh phúc không phải là thứ có sẵn. Nó đến từ chính hành động của bạn.", author: "Dalai Lama" },
  { text: "Chúng ta là những gì chúng ta lặp đi lặp lại. Vì vậy, sự xuất sắc không phải là một hành động, mà là một thói quen.", author: "Aristotle" },
  { text: "Khó khăn làm bộc lộ tài năng, thuận lợi che giấu nó.", author: "Horace" },
  { text: "Hãy sống như thể ngày mai bạn sẽ chết. Hãy học như thể bạn sẽ sống mãi mãi.", author: "Mahatma Gandhi" },
  { text: "Trí tuệ bắt đầu bằng sự kinh ngạc.", author: "Socrates" },
  { text: "Cuộc sống thực sự rất đơn giản, nhưng chúng ta cứ khăng khăng làm cho nó phức tạp lên.", author: "Confucius" },
  { text: "Vinh quang lớn nhất của chúng ta không phải là không bao giờ vấp ngã, mà là trỗi dậy sau mỗi lần vấp ngã.", author: "Oliver Goldsmith" },
  { text: "Kẻ khốn cùng không phải là người không có một đồng xu dính túi, mà là người không có lấy một ước mơ.", author: "Khuyết danh" },
  { text: "Đừng đếm những gì bạn đã mất, hãy quý trọng những gì bạn đang có.", author: "Khuyết danh" }
];

function DashboardScreen({ profile, tasks, currentTime, streak, onMenuClick, onAvatarClick, onNavigate, language, t }: { profile: any, tasks: Task[], currentTime: Date, streak: number, onMenuClick: () => void, onAvatarClick: () => void, onNavigate: (screen: any) => void, language: string, t: any }) {
  const todayStr = getVNTimeStr(currentTime);
  const todayTasks = tasks.filter(task => !task.date || task.date === todayStr);
  const upcomingTasks = tasks
    .filter(task => !task.completed && (!task.date || task.date >= todayStr))
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
    .slice(0, 3);

  const [waterIntake, setWaterIntake] = useState(1200);
  const waterGoal = 2000;
  
  const completedCount = todayTasks.filter(task => task.completed).length;
  const totalCount = todayTasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return t.good_morning;
    if (hour < 18) return t.good_afternoon;
    return t.good_evening;
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between p-4 w-full sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Menu size={20} className="text-slate-600 dark:text-slate-200" />
          </button>
          <button 
            onClick={onAvatarClick}
            className="size-10 rounded-full bg-blue-600/20 flex items-center justify-center overflow-hidden border border-blue-600/30 hover:scale-105 transition-transform"
          >
            <img 
              src={profile.avatar} 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {getGreeting()}
            </p>
            <h1 className="text-lg font-bold tracking-tight">{profile.name}</h1>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 justify-end">
            <span className="text-[8px] font-bold text-blue-600/60 uppercase tracking-tighter">{t.vn_time}</span>
            <p className="text-sm font-bold text-blue-600">
              {currentTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
            {currentTime.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
          </p>
        </div>
      </header>

      <div className="px-4 space-y-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-600/20 flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-start">
              <div className="size-10 rounded-lg bg-white/20 flex items-center justify-center">
                <TrendingUp size={24} />
              </div>
              <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full tracking-wider">+12%</span>
            </div>
            <div>
              <p className="text-4xl font-black mb-1">{completionRate}%</p>
              <p className="text-sm font-bold uppercase tracking-widest opacity-90">{t.completion_rate}</p>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-app-card border border-app-border shadow-md dark:shadow-none flex flex-col justify-between min-h-[140px]">
            <div className="flex justify-between items-start">
              <div className="size-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <Flame size={24} className="text-orange-500" />
              </div>
              <span className="text-xs font-bold text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full tracking-wider">BEST</span>
            </div>
            <div>
              <p className="text-4xl font-black text-slate-900 dark:text-slate-100 mb-1">{streak}</p>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.habit_streak}</p>
            </div>
          </div>
        </div>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-200">{t.daily_quote}</h3>
            <span className="text-xs text-blue-600 font-medium">{t.details}</span>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-blue-600/5 to-indigo-600/5 dark:from-blue-600/10 dark:to-indigo-600/10 border border-blue-600/10 dark:border-blue-600/20 shadow-sm overflow-hidden p-6 relative">
            <Quote size={40} className="absolute -right-2 -bottom-2 text-blue-600/10 rotate-12" />
            <div className="relative z-10">
              <p className="text-lg font-serif italic text-slate-800 dark:text-slate-100 leading-relaxed mb-4">
                "{PHILOSOPHICAL_QUOTES[currentTime.getDate() % PHILOSOPHICAL_QUOTES.length].text}"
              </p>
              <div className="flex items-center gap-2">
                <div className="h-px w-8 bg-blue-600/50"></div>
                <p className="text-sm font-bold text-blue-600 uppercase tracking-widest">
                  {PHILOSOPHICAL_QUOTES[currentTime.getDate() % PHILOSOPHICAL_QUOTES.length].author}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Tasks */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-200">{t.upcoming_tasks}</h3>
              <button onClick={() => onNavigate('tasks')} className="text-xs text-blue-600 font-bold hover:underline">{t.details}</button>
            </div>
            <div className="space-y-3">
              {upcomingTasks.length > 0 ? (
                upcomingTasks.map(task => (
                  <div key={task.id} className="p-4 rounded-xl bg-app-card border border-app-border shadow-sm flex items-center gap-4 group hover:border-blue-600/30 transition-colors">
                    <div className={`size-2 rounded-full ${
                      task.priority === 'High' ? 'bg-rose-500' : 
                      task.priority === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    <div className="flex-1">
                      <p className="font-bold text-slate-800 dark:text-slate-100">{task.title}</p>
                      <p className="text-xs text-slate-500">{task.startTime} - {task.endTime}</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                  </div>
                ))
              ) : (
                <div className="p-8 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center">
                  <div className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3">
                    <Calendar size={24} className="text-slate-400" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{t.no_tasks_today}</p>
                </div>
              )}
            </div>
          </section>

          {/* Productivity Tools */}
          <div className="space-y-6">
            {/* Water Tracker */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-200">{t.water_tracker}</h3>
              <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/20">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-2xl font-black">{waterIntake}ml</p>
                    <p className="text-xs font-bold opacity-80 uppercase tracking-widest">{t.water_goal}</p>
                  </div>
                  <div className="size-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Droplets size={24} />
                  </div>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden mb-4">
                  <div 
                    className="h-full bg-white transition-all duration-500" 
                    style={{ width: `${Math.min((waterIntake / waterGoal) * 100, 100)}%` }}
                  />
                </div>
                <div className="flex gap-2">
                  {[250, 500].map(amount => (
                    <button 
                      key={amount}
                      onClick={() => setWaterIntake(prev => prev + amount)}
                      className="flex-1 py-2 rounded-lg bg-white/20 hover:bg-white/30 font-bold text-xs transition-colors"
                    >
                      +{amount}ml
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'High' | 'Medium' | 'Low';
  startTime: string;
  endTime: string;
  completed: boolean;
  date?: string; // ISO date string YYYY-MM-DD
}

function TasksScreen({ 
  profile,
  tasks, 
  setTasks, 
  isAdding, 
  setIsAdding, 
  newTaskTitle, 
  setNewTaskTitle,
  onDeleteTask,
  onUpdateTaskTitle,
  onUpdateTaskDescription,
  onUpdateTaskTime,
  currentTime,
  onMenuClick,
  onAvatarClick,
  t
}: { 
  profile: any,
  tasks: Task[], 
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>,
  isAdding: boolean,
  setIsAdding: (val: boolean) => void,
  newTaskTitle: string,
  setNewTaskTitle: (val: string) => void,
  onDeleteTask: (id: string) => void,
  onUpdateTaskTitle: (id: string, title: string) => void,
  onUpdateTaskDescription: (id: string, description: string) => void,
  onUpdateTaskTime: (id: string, startTime: string, endTime: string) => void,
  currentTime: Date,
  onMenuClick: () => void,
  onAvatarClick: () => void,
  t: any
}) {
  const [activeTab, setActiveTab] = useState<'All Tasks' | 'Missed' | 'Completed'>('All Tasks');
  const [prevActiveCount, setPrevActiveCount] = useState<number | null>(null);
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskDate, setNewTaskDate] = useState(getVNTimeStr(currentTime));

  useEffect(() => {
    if (isAdding) {
      setNewTaskDate(getVNTimeStr(currentTime));
    }
  }, [isAdding, currentTime]);

  useEffect(() => {
    if (isAdding && activeTab !== 'All Tasks') {
      setActiveTab('All Tasks');
    }
  }, [isAdding, activeTab]);

  const isMissed = (task: Task) => {
    if (task.completed) return false;
    
    // Robust parsing of HH:mm
    const timeParts = task.endTime.split(/[:.]/);
    const eH = parseInt(timeParts[0], 10);
    const eM = parseInt(timeParts[1] || '0', 10);
    
    if (isNaN(eH)) return false;
    
    let taskDate: Date;
    if (task.date) {
      const [year, month, day] = task.date.split('-').map(Number);
      // Use currentTime as base to ensure same timezone context
      taskDate = new Date(currentTime);
      taskDate.setFullYear(year, month - 1, day);
      taskDate.setHours(0, 0, 0, 0);
    } else {
      // If no date, it's for today
      taskDate = new Date(currentTime);
      taskDate.setHours(0, 0, 0, 0);
    }
    
    const endDateTime = new Date(taskDate);
    endDateTime.setHours(eH, eM, 0, 0);
    
    const today = new Date(currentTime);
    today.setHours(0, 0, 0, 0);
    const isFuture = taskDate.getTime() > today.getTime();
    
    // Add 1 minute buffer to prevent immediate "missed" state due to seconds
    const checkTime = new Date(endDateTime.getTime() + 60000);
    
    return !isFuture && currentTime > checkTime;
  };

  const toggleTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const missed = isMissed(task);

    if (missed || task.completed) {
      // Restore missed or completed task to active for today
      const now = new Date(currentTime);
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const startTime = `${h}:${m}`;
      
      // Calculate end time (1 hour later, but capped at end of day to avoid wrap-around issues)
      const later = new Date(now.getTime() + 60 * 60 * 1000);
      const lh = String(later.getHours()).padStart(2, '0');
      const lm = String(later.getMinutes()).padStart(2, '0');
      let endTime = `${lh}:${lm}`;
      
      if (later.getDate() !== now.getDate()) {
        endTime = "23:59";
      }
      
      const todayStr = getVNTimeStr(now);
      
      setTasks(prev => prev.map(t => t.id === id ? { 
        ...t, 
        completed: false, 
        startTime, 
        endTime, 
        date: todayStr 
      } : t));
      
      setActiveTab('All Tasks');
      return;
    }

    // Normal toggle (completing an active task)
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const updatePriority = (id: string, priority: 'High' | 'Medium' | 'Low') => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, priority } : t));
  };

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      const now = new Date(currentTime);
      const startTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      
      // Calculate end time (1 hour later, but capped at end of day to avoid wrap-around issues)
      const later = new Date(now.getTime() + 60 * 60 * 1000);
      let endTime = later.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      if (later.getDate() !== now.getDate()) {
        endTime = "23:59";
      }
      
      const todayStr = getVNTimeStr(now);
      
      const newTask: Task = {
        id: Date.now().toString(),
        title: newTaskTitle,
        description: newTaskDescription,
        priority: 'Medium',
        startTime,
        endTime,
        completed: false,
        date: newTaskDate
      };
      setTasks(prev => [newTask, ...prev]);
      setNewTaskTitle('');
      setNewTaskDescription('');
      setIsAdding(false);
    }
  };

  const handlePlanTomorrow = () => {
    // Plan for tomorrow relative to currentTime
    const tomorrow = new Date(currentTime);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(8, 0, 0, 0);
    
    const newTasks: Task[] = [];
    for (let i = 0; i < 3; i++) {
      const start = new Date(tomorrow.getTime() + i * 60 * 60 * 1000);
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      
      newTasks.push({
        id: `upcoming-${Date.now()}-${i}`,
        title: '',
        priority: 'Medium',
        startTime: start.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
        endTime: end.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
        completed: false,
        date: getVNTimeStr(tomorrow)
      });
    }
    setTasks(prev => [...newTasks, ...prev]); // Add to the beginning
    setActiveTab('All Tasks');
    setIsAdding(false);
  };

  const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 };

  const todayTasks = tasks.filter(task => {
    const todayStr = getVNTimeStr(currentTime);
    return !task.date || task.date === todayStr;
  });

  useEffect(() => {
    if (activeTab === 'All Tasks') {
      const uncompletedTasks = tasks.filter(task => !task.completed);
      const activeUncompletedTasks = uncompletedTasks.filter(task => !isMissed(task));
      const currentCount = activeUncompletedTasks.length;
      
      // Trigger auto-add if:
      // 1. We just finished the last active task (count went from >0 to 0)
      // 2. Or if there are no tasks at all (initial state or after deletion)
      if (currentCount === 0 && !isAdding) {
        if (prevActiveCount !== null && prevActiveCount > 0) {
          setIsAdding(true);
        } else if (tasks.length === 0 && prevActiveCount === null) {
          setIsAdding(true);
        }
      }
      
      setPrevActiveCount(currentCount);
    }
  }, [tasks, currentTime, activeTab, isAdding, setIsAdding, prevActiveCount]);

  const filteredTasks = tasks.filter(task => {
    const todayStr = getVNTimeStr(currentTime);
    const isToday = !task.date || task.date === todayStr;
    const missed = isMissed(task);

    if (activeTab === 'Completed') return task.completed;
    if (activeTab === 'Missed') return missed;
    
    // All Tasks tab: only show tasks that are NOT completed and NOT missed
    return !task.completed && !missed;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const allFuture = sortedTasks.length > 0 && sortedTasks.every(task => {
    if (!task.date) return false;
    const taskDate = new Date(task.date).setHours(0,0,0,0);
    const todayDate = new Date(currentTime).setHours(0,0,0,0);
    return taskDate > todayDate;
  });

  return (
    <div className="space-y-6">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="w-full px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={onMenuClick}
              className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Menu size={20} className="text-slate-600 dark:text-slate-200" />
            </button>
            <button 
              onClick={onAvatarClick}
              className="size-10 rounded-full overflow-hidden border border-blue-600/30 hover:scale-105 transition-transform"
            >
              <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </button>
            <h1 className="text-xl font-bold tracking-tight">{t.tasks}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                setActiveTab('All Tasks');
                setIsAdding(true);
              }}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-blue-600"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
        <div className="w-full px-4">
          <div className="flex gap-6 overflow-x-auto no-scrollbar">
            {(['All Tasks', 'Missed', 'Completed'] as const).map((tab) => (
              <button 
                key={tab} 
                onClick={() => {
                  setActiveTab(tab);
                  setIsAdding(false);
                }}
                className={`flex flex-col items-center py-3 border-b-2 text-sm font-semibold transition-colors whitespace-nowrap ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 dark:text-slate-400'}`}
              >
                {tab === 'All Tasks' ? t.all_tasks : tab === 'Missed' ? t.missed : t.completed}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="w-full px-4 space-y-6">
        {isAdding && activeTab === 'All Tasks' && (
          <div className="flex items-center gap-4 p-4 rounded-xl border border-blue-600/50 bg-blue-600/5 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="h-6 w-6 rounded-full border-2 border-slate-300 dark:border-slate-700" />
            <div className="flex-1 space-y-2">
              <input 
                autoFocus
                type="text"
                placeholder={t.what_needs_to_be_done}
                className="w-full bg-transparent border-none p-0 text-slate-900 dark:text-slate-100 font-medium focus:ring-0 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddTask();
                  if (e.key === 'Escape') setIsAdding(false);
                }}
              />
              <textarea 
                placeholder={t.add_detailed_requirements}
                className="w-full bg-transparent border-none p-0 text-slate-600 dark:text-slate-300 text-sm focus:ring-0 placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none min-h-[60px]"
                value={newTaskDescription}
                onChange={(e) => setNewTaskDescription(e.target.value)}
              />
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 rounded-lg px-3 py-1.5 border border-slate-200 dark:border-slate-700/50 hover:border-blue-500/50 transition-colors group">
                  <Calendar size={14} className="text-slate-500 dark:text-slate-400 group-hover:text-blue-400 transition-colors" />
                  <input 
                    type="date" 
                    className="bg-transparent border-none p-0 text-xs text-slate-900 dark:text-slate-200 focus:ring-0 [color-scheme:light] dark:[color-scheme:dark] cursor-pointer"
                    value={newTaskDate}
                    onChange={(e) => setNewTaskDate(e.target.value)}
                  />
                </div>
                
                <div className="flex items-center gap-2 ml-auto">
                  <button 
                    onClick={() => setIsAdding(false)}
                    className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 px-3 py-1.5 rounded-lg font-bold transition-colors"
                  >
                    {t.cancel}
                  </button>
                  <button 
                    onClick={handleAddTask}
                    className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-lg font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                  >
                    {t.save}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {sortedTasks.length > 0 ? (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-200">
                {activeTab === 'Completed' ? t.completed_tasks : 
                 activeTab === 'Missed' ? t.missed_deadline : 
                 allFuture ? t.upcoming_focus : t.todays_focus}
              </h2>
              <div className="flex items-center gap-2">
                {activeTab === 'All Tasks' && sortedTasks.length === 0 && (
                  <button 
                    onClick={handlePlanTomorrow}
                    className="text-[10px] font-bold bg-blue-600/10 text-blue-600 px-2 py-1 rounded hover:bg-blue-600/20 transition-all"
                  >
                    {t.plan_tomorrow}
                  </button>
                )}
                {activeTab !== 'Completed' && (
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${activeTab === 'Missed' ? 'bg-red-600/10 text-red-500' : 'bg-blue-600/10 text-blue-600'}`}>
                    {sortedTasks.length} {activeTab === 'Missed' ? t.missed_small : t.remaining_small}
                  </span>
                )}
              </div>
            </div>
            <div className="space-y-3">
              {sortedTasks.map(task => (
                <TaskItem 
                  key={task.id} 
                  id={task.id}
                  title={task.title}
                  priority={task.priority}
                  startTime={task.startTime}
                  endTime={task.endTime}
                  completed={task.completed}
                  date={task.date}
                  description={task.description}
                  onToggle={() => toggleTask(task.id)}
                  onPriorityChange={(p) => updatePriority(task.id, p as any)}
                  onDelete={() => onDeleteTask(task.id)}
                  onUpdateTitle={(newTitle) => onUpdateTaskTitle(task.id, newTitle)}
                  onUpdateDescription={(newDesc) => onUpdateTaskDescription(task.id, newDesc)}
                  onTimeChange={(newStart, newEnd) => onUpdateTaskTime(task.id, newStart, newEnd)}
                  currentTime={currentTime}
                  t={t}
                />
              ))}
            </div>
          </section>
        ) : (
          !isAdding && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 dark:text-slate-400 space-y-4">
              {activeTab === 'All Tasks' ? (
                <>
                  <div className="bg-blue-600/10 p-6 rounded-full text-blue-600 mb-2">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{t.all_caught_up}</h3>
                  <p className="text-sm text-center max-w-[200px]">{t.all_caught_up_desc}</p>
                  <div className="flex flex-col sm:flex-row gap-3 mt-4">
                    <button 
                      onClick={() => setIsAdding(true)}
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                    >
                      <Plus size={20} />
                      {t.add_task}
                    </button>
                    <button 
                      onClick={handlePlanTomorrow}
                      className="flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-6 py-3 rounded-xl font-bold border border-slate-200 dark:border-slate-700 transition-all active:scale-95"
                    >
                      <Calendar size={20} />
                      {t.plan_tomorrow}
                    </button>
                  </div>
                </>
              ) : activeTab === 'Missed' ? (
                <>
                  <div className="bg-emerald-600/10 p-6 rounded-full text-emerald-500 mb-2">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{t.no_missed_tasks}</h3>
                  <p className="text-sm text-center max-w-[200px]">{t.no_missed_tasks_desc}</p>
                </>
              ) : (
                <>
                  <CheckCircle2 size={48} className="opacity-20" />
                  <p className="text-sm">{t.no_completed_tasks_found}</p>
                </>
              )}
            </div>
          )
        )}

        {activeTab !== 'Archived' && (
          <section className="bg-blue-600 rounded-xl p-5 text-white shadow-xl shadow-blue-600/20">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold">{t.todays_progress}</h3>
                <p className="text-white/70 text-sm">
                  {t.completed_percent.replace('{percent}', Math.round((todayTasks.filter(task => task.completed).length / Math.max(1, todayTasks.length)) * 100).toString())}
                </p>
              </div>
              <TrendingUp size={24} className="bg-white/20 p-1 rounded-lg" />
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
              <div className="bg-white h-full" style={{ width: `${(todayTasks.filter(task => task.completed).length / Math.max(1, todayTasks.length)) * 100}%` }}></div>
            </div>
            <div className="flex justify-between mt-3 text-xs font-medium text-white/90">
              <span>{todayTasks.filter(task => task.completed).length} {t.tasks_done}</span>
              <span>{todayTasks.filter(task => !task.completed).length} {t.remaining_small}</span>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

interface TaskItemProps {
  id: string;
  title: string;
  description?: string;
  priority: string;
  startTime: string;
  endTime: string;
  completed: boolean;
  date?: string;
  onToggle: () => void;
  onPriorityChange: (p: string) => void;
  onDelete: () => void;
  onUpdateTitle: (newTitle: string) => void;
  onUpdateDescription: (newDesc: string) => void;
  onTimeChange: (newStart: string, newEnd: string) => void;
  currentTime: Date;
  t: any;
}

const TaskItem: React.FC<TaskItemProps> = ({ 
  id, 
  title, 
  description,
  priority, 
  startTime, 
  endTime, 
  completed, 
  date, 
  onToggle, 
  onPriorityChange, 
  onDelete, 
  onUpdateTitle, 
  onUpdateDescription,
  onTimeChange, 
  currentTime,
  t
}) => {
  const [isEditing, setIsEditing] = useState(title === '');
  const [editTitle, setEditTitle] = useState(title);
  const [editDescription, setEditDescription] = useState(description || '');
  const [isExpanded, setIsExpanded] = useState(false);
  const startInputRef = React.useRef<HTMLInputElement>(null);
  const endInputRef = React.useRef<HTMLInputElement>(null);

  // Helper to convert HH:mm to Date object
  const getTimeDate = (timeStr: string) => {
    const timeParts = timeStr.split(/[:.]/);
    const hours = parseInt(timeParts[0], 10);
    const minutes = parseInt(timeParts[1] || '0', 10);
    
    let baseDate: Date;
    if (date) {
      const [year, month, day] = date.split('-').map(Number);
      baseDate = new Date(currentTime);
      baseDate.setFullYear(year, month - 1, day);
      baseDate.setHours(0, 0, 0, 0);
    } else {
      baseDate = new Date(currentTime);
      baseDate.setHours(0, 0, 0, 0);
    }
    const d = new Date(baseDate);
    d.setHours(hours, minutes, 0, 0);
    return d;
  };

  const startDateTime = getTimeDate(startTime);
  const endDateTime = getTimeDate(endTime);

  const today = new Date(currentTime);
  today.setHours(0, 0, 0, 0);
  const isFuture = date ? new Date(date).setHours(0,0,0,0) > today.getTime() : false;
  
  const isActive = !completed && !isFuture && currentTime >= startDateTime && currentTime <= endDateTime;
  // Add 1 minute buffer to prevent immediate "missed" state due to seconds
  const isLocked = !completed && !isFuture && currentTime > new Date(endDateTime.getTime() + 60000);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdateTitle(editTitle);
      onUpdateDescription(editDescription);
      setIsEditing(false);
    }
  };

  return (
    <div className={`group flex flex-col gap-2 p-4 rounded-xl border transition-all ${
      completed ? 'bg-slate-100/50 dark:bg-slate-800/20 border-transparent opacity-60' : 
      isFuture ? 'bg-slate-100/30 dark:bg-slate-800/10 border-slate-200 dark:border-slate-800/50 italic' :
      isLocked ? 'bg-red-500/10 border-red-500/50' :
      isActive ? 'bg-emerald-500/10 border-emerald-500/50' :
      'bg-app-card border-app-border hover:border-blue-600/50 shadow-sm dark:shadow-none'
    }`}>
      <div className="flex items-center gap-4">
        <div className="relative flex items-center justify-center">
          {isFuture ? (
            <div className="h-6 w-6 flex items-center justify-center text-slate-400 dark:text-slate-600">
              <Calendar size={18} />
            </div>
          ) : (
            <>
              <input 
                type="checkbox" 
                checked={completed}
                onChange={onToggle}
                disabled={isLocked}
                className={`h-6 w-6 rounded-full border-2 focus:ring-blue-600 focus:ring-offset-0 bg-transparent transition-colors ${
                  completed ? 'bg-blue-600 border-blue-600' : 
                  isLocked ? 'border-red-500/50 cursor-not-allowed' :
                  isActive ? 'border-emerald-500/50 cursor-pointer' :
                  'border-slate-300 dark:border-slate-700 cursor-pointer'
                }`}
              />
              {isLocked && <X size={12} className="absolute text-red-500" />}
            </>
          )}
        </div>
        <div className="flex-1 min-w-0" onClick={() => !isEditing && setIsExpanded(!isExpanded)}>
          {isEditing ? (
            <div className="flex flex-col gap-2">
              <input 
                autoFocus
                type="text"
                className="w-full bg-slate-100 dark:bg-slate-800 border border-blue-600/50 rounded px-2 py-1 text-sm text-slate-900 dark:text-slate-100 focus:ring-0"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSave();
                  if (e.key === 'Escape') {
                    setEditTitle(title);
                    setEditDescription(description || '');
                    setIsEditing(false);
                  }
                }}
              />
              <textarea 
                placeholder="Job requirements..."
                className="w-full bg-slate-100 dark:bg-slate-800 border border-blue-600/50 rounded px-2 py-1 text-xs text-slate-600 dark:text-slate-300 focus:ring-0 resize-none min-h-[60px]"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />
              <div className="flex items-center gap-2">
                <button onClick={handleSave} className="p-1 text-emerald-600 dark:text-emerald-500 hover:bg-emerald-500/10 rounded flex items-center gap-1 text-xs font-bold">
                  <Check size={16} /> {t.save}
                </button>
                <button onClick={() => {
                  setEditTitle(title);
                  setEditDescription(description || '');
                  setIsEditing(false);
                }} className="p-1 text-red-600 dark:text-red-500 hover:bg-red-500/10 rounded flex items-center gap-1 text-xs font-bold">
                  <X size={16} /> {t.cancel}
                </button>
              </div>
            </div>
          ) : (
            <div className="cursor-pointer">
              <p className={`font-medium truncate ${
                completed ? 'text-slate-400 dark:text-slate-300 line-through' : 
                isLocked ? 'text-red-600 dark:text-red-400' :
                isActive ? 'text-emerald-600 dark:text-emerald-400' :
                'text-slate-900 dark:text-slate-100'
              }`}>{title}</p>
            <div className="flex items-center gap-3 mt-1">
              <select 
                value={priority}
                onChange={(e) => onPriorityChange(e.target.value)}
                disabled={completed || isLocked}
                className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border-none focus:ring-0 cursor-pointer appearance-none ${
                  priority === 'High' ? 'bg-red-500/10 text-red-600 dark:text-red-500' : 
                  priority === 'Medium' ? 'bg-blue-600/10 text-blue-600' : 
                  'bg-slate-200 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300'
                } ${completed || isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <option value="High" className="bg-white dark:bg-slate-900 text-red-600 dark:text-red-500">High</option>
                <option value="Medium" className="bg-white dark:bg-slate-900 text-blue-600">Medium</option>
                <option value="Low" className="bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300">Low</option>
              </select>
              <div className="flex items-center gap-2">
                <div 
                  className={`flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/50 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 transition-colors ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    !isLocked && (startInputRef.current?.showPicker?.() || startInputRef.current?.focus());
                  }}
                >
                  <Clock size={12} className={isLocked ? 'text-red-500/50' : isActive ? 'text-emerald-600 dark:text-emerald-500' : 'text-slate-500 dark:text-slate-200'} />
                  <input 
                    ref={startInputRef}
                    type="time" 
                    className="bg-transparent border-none p-0 text-[10px] text-slate-600 dark:text-slate-300 focus:ring-0 w-16 cursor-pointer [color-scheme:light] dark:[color-scheme:dark]"
                    value={startTime}
                    onChange={(e) => onTimeChange(e.target.value, endTime)}
                    disabled={completed || isLocked}
                  />
                </div>
                <span className="text-slate-400 dark:text-slate-500 text-[10px]">{t.to}</span>
                <div 
                  className={`flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/50 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 transition-colors ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    !isLocked && (endInputRef.current?.showPicker?.() || endInputRef.current?.focus());
                  }}
                >
                  <input 
                    ref={endInputRef}
                    type="time" 
                    className="bg-transparent border-none p-0 text-[10px] text-slate-600 dark:text-slate-300 focus:ring-0 w-16 cursor-pointer [color-scheme:light] dark:[color-scheme:dark]"
                    value={endTime}
                    onChange={(e) => onTimeChange(startTime, e.target.value)}
                    disabled={completed || isLocked}
                  />
                </div>
              </div>
              {description && (
                <span className="text-[10px] text-blue-600 font-bold flex items-center gap-1">
                  <Info size={10} /> {t.details}
                </span>
              )}
            </div>
            </div>
          )}
        </div>
        {!isEditing && (
          <div className="flex items-center gap-1 transition-opacity shrink-0">
            {!completed && !isLocked && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                }}
                className="p-2 text-slate-400 dark:text-slate-500 hover:text-blue-600 hover:bg-blue-600/10 rounded-lg transition-all"
                title="Edit Task"
              >
                <Pencil size={18} />
              </button>
            )}
            {(completed || isLocked) && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onToggle();
                }}
                className="p-2 text-emerald-600 dark:text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-all"
                title={isLocked ? "Retry Task" : "Restore to Active"}
              >
                <ArchiveRestore size={18} />
              </button>
            )}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-2 text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
              title="Delete Task"
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
      </div>
      
      <AnimatePresence>
        {isExpanded && !isEditing && description && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-2 pt-2 border-t border-slate-800/50">
              <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                {description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface Milestone {
  label: string;
  done: boolean;
}

interface Goal {
  id: string;
  title: string;
  date: string;
  progress: number;
  tag: string;
  image: string;
  milestones: Milestone[];
  status: 'Active' | 'Completed' | 'Archived';
}

function GoalsScreen({ profile, goals, updateGoal, archiveGoal, restoreGoal, deleteGoal, addGoal, isAdding, setIsAdding, onMenuClick, onAvatarClick, t }: { 
  profile: any,
  goals: Goal[], 
  updateGoal: (g: Goal) => void, 
  archiveGoal: (id: string) => void, 
  restoreGoal: (id: string) => void, 
  deleteGoal: (id: string) => void,
  addGoal: (title: string, tag: string) => void,
  isAdding: boolean,
  setIsAdding: (val: boolean) => void,
  onMenuClick: () => void,
  onAvatarClick: () => void,
  t: any
}) {
  const [activeTab, setActiveTab] = useState<'Active' | 'Completed' | 'Archived'>('Active');
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTag, setNewGoalTag] = useState('Personal');

  const filteredGoals = goals.filter(goal => goal.status === activeTab);

  const handleAddGoal = () => {
    if (newGoalTitle.trim()) {
      addGoal(newGoalTitle, newGoalTag);
      setNewGoalTitle('');
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-6 w-full px-4">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 pt-8 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button 
              onClick={onMenuClick}
              className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Menu size={20} className="text-slate-600 dark:text-slate-200" />
            </button>
            <button 
              onClick={onAvatarClick}
              className="w-10 h-10 rounded-full overflow-hidden border border-blue-600/30 hover:scale-105 transition-transform"
            >
              <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </button>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t.welcome_back}</p>
              <h1 className="text-lg font-bold tracking-tight">{profile.name}</h1>
            </div>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/20"
          >
            <Plus size={24} />
          </button>
        </div>
        <div className="flex gap-6">
          {(['Active', 'Completed', 'Archived'] as const).map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm transition-colors ${activeTab === tab ? 'font-bold border-b-2 border-blue-600 text-blue-600' : 'font-medium text-slate-500 dark:text-slate-400'}`}
            >
              {tab === 'Active' ? t.active : tab === 'Completed' ? t.completed : t.archived}
            </button>
          ))}
        </div>
      </header>

      <main className="px-6 space-y-8 pb-20">
        <AnimatePresence>
          {isAdding && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4 shadow-sm dark:shadow-none"
            >
              <h3 className="font-bold text-slate-900 dark:text-slate-100">{t.new_goal}</h3>
              <input 
                type="text" 
                placeholder={t.goal_placeholder}
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                className="w-full bg-app-bg border border-app-border rounded-xl px-4 py-3 text-sm text-app-text focus:outline-none focus:border-blue-600"
              />
              <div className="flex gap-2">
                {['Personal', 'Work', 'Health', 'Finance'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setNewGoalTag(tag)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${newGoalTag === tag ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400'}`}
                  >
                    {tag === 'Personal' ? t.personal : tag === 'Work' ? t.work : tag === 'Health' ? t.health : t.finance}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={handleAddGoal}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold text-sm"
                >
                  {t.create_goal}
                </button>
                <button 
                  onClick={() => setIsAdding(false)}
                  className="px-6 bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 py-3 rounded-xl font-bold text-sm"
                >
                  {t.cancel}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredGoals.length > 0 ? (
          <div className="space-y-6">
            {filteredGoals.map(goal => (
              <GoalCard 
                key={goal.id}
                goal={goal}
                onUpdate={updateGoal}
                onArchive={() => archiveGoal(goal.id)}
                onRestore={() => restoreGoal(goal.id)}
                onDelete={() => deleteGoal(goal.id)}
                t={t}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 space-y-4">
            <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-full">
              <Archive size={40} className="text-slate-400 dark:text-slate-500" />
            </div>
            <p className="font-medium">{t.no_goals_yet} {activeTab === 'Active' ? t.active.toLowerCase() : activeTab === 'Completed' ? t.completed.toLowerCase() : t.archived.toLowerCase()}</p>
          </div>
        )}
      </main>
    </div>
  );
}

interface GoalCardProps {
  goal: Goal;
  onUpdate: (goal: Goal) => void;
  onArchive: () => void;
  onRestore: () => void;
  onDelete: () => void;
  t: any;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal, onUpdate, onArchive, onRestore, onDelete, t }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editGoal, setEditGoal] = useState<Goal>(goal);

  const calculateProgress = (milestones: Milestone[]) => {
    if (milestones.length === 0) return 0;
    const doneCount = milestones.filter(m => m.done).length;
    return Math.round((doneCount / milestones.length) * 100);
  };

  const handleSave = () => {
    const finalGoal = { ...editGoal, progress: calculateProgress(editGoal.milestones) };
    onUpdate(finalGoal);
    setIsEditing(false);
  };

  const toggleMilestone = (index: number) => {
    const newMilestones = [...editGoal.milestones];
    newMilestones[index].done = !newMilestones[index].done;
    
    const progress = calculateProgress(newMilestones);
    const updated = { ...editGoal, milestones: newMilestones, progress };
    setEditGoal(updated);
    if (!isEditing) onUpdate(updated);
  };

  if (isEditing) {
    return (
      <div className="bg-app-card border border-blue-600/50 rounded-xl overflow-hidden shadow-lg animate-in fade-in zoom-in-95 duration-200">
        <div className="p-4 space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.goal_title}</label>
            <input 
              type="text"
              value={editGoal.title}
              onChange={(e) => setEditGoal({ ...editGoal, title: e.target.value })}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-600 outline-none"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.target_date}</label>
              <input 
                type="text"
                value={editGoal.date}
                onChange={(e) => setEditGoal({ ...editGoal, date: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-600 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.category_tag}</label>
              <input 
                type="text"
                value={editGoal.tag}
                onChange={(e) => setEditGoal({ ...editGoal, tag: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-600 outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.milestones}</label>
            <div className="space-y-2">
              {editGoal.milestones.map((m, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input 
                    type="text"
                    value={m.label}
                    onChange={(e) => {
                      const newMilestones = [...editGoal.milestones];
                      newMilestones[i].label = e.target.value;
                      setEditGoal({ ...editGoal, milestones: newMilestones });
                    }}
                    className="flex-1 bg-app-bg border border-app-border rounded-lg px-3 py-1.5 text-xs text-app-text focus:ring-1 focus:ring-blue-600 outline-none"
                  />
                  <button 
                    onClick={() => {
                      const newMilestones = editGoal.milestones.filter((_, idx) => idx !== i);
                      setEditGoal({ 
                        ...editGoal, 
                        milestones: newMilestones,
                        progress: calculateProgress(newMilestones)
                      });
                    }}
                    className="p-1.5 text-red-600 dark:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button 
                onClick={() => {
                  const newMilestones = [...editGoal.milestones, { label: '', done: false }];
                  setEditGoal({ 
                    ...editGoal, 
                    milestones: newMilestones,
                    progress: calculateProgress(newMilestones)
                  });
                }}
                className="text-xs text-blue-600 font-medium flex items-center gap-1 hover:underline"
              >
                <Plus size={14} /> {t.add_milestone}
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button 
              onClick={() => {
                setEditGoal(goal);
                setIsEditing(false);
              }}
              className="flex-1 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {t.cancel}
            </button>
            <button 
              onClick={handleSave}
              className="flex-1 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              {t.save_changes}
            </button>
          </div>
          <button 
            onClick={() => {
              // Using a simple confirmation state instead of window.confirm
              if (window.confirm(t.delete_goal_confirm)) {
                onDelete();
              }
            }}
            className="w-full py-2 text-red-600 dark:text-red-500 text-xs font-bold flex items-center justify-center gap-1 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <Trash2 size={14} /> {t.delete_goal}
          </button>
      </div>
    </div>
    );
  }

  return (
    <div className="bg-app-card border border-app-border rounded-xl overflow-hidden shadow-sm relative group">
      <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        {goal.status === 'Archived' ? (
          <button 
            onClick={onRestore}
            className="p-2 bg-emerald-600/90 backdrop-blur-sm text-white rounded-lg shadow-lg hover:bg-emerald-500 transition-colors"
            title="Restore Goal"
          >
            <ArchiveRestore size={18} />
          </button>
        ) : (
          <button 
            onClick={onArchive}
            className="p-2 bg-slate-100 dark:bg-slate-800/90 backdrop-blur-sm text-slate-600 dark:text-slate-200 rounded-lg shadow-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title="Archive Goal"
          >
            <Archive size={18} />
          </button>
        )}
      </div>
      <div className="h-32 bg-cover bg-center relative" style={{ backgroundImage: `url(${goal.image})` }}>
        <div className="w-full h-full bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-4">
          <span className="bg-blue-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">{goal.tag}</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">{goal.title}</h3>
          <span className="text-xs text-slate-500 dark:text-slate-200">{goal.date}</span>
        </div>
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1.5 font-medium">
            <span className="text-slate-600 dark:text-slate-200">Overall Progress</span>
            <span className="text-blue-600">{goal.progress}%</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full" style={{ width: `${goal.progress}%` }}></div>
          </div>
        </div>
        <div className="space-y-2 mb-4">
          {goal.milestones.map((m, i) => (
            <div key={i} className="flex items-center gap-3 text-sm cursor-pointer group" onClick={() => toggleMilestone(i)}>
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${m.done ? 'border-blue-600 bg-blue-600' : 'border-slate-300 dark:border-slate-700 group-hover:border-blue-600/50'}`}>
                {m.done && <CheckCircle2 size={14} className="text-white" />}
              </div>
              <span className={m.done ? 'text-slate-400 dark:text-slate-500 line-through' : 'text-slate-700 dark:text-slate-200'}>{m.label}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsEditing(true)}
            className="flex-1 py-2.5 rounded-lg border border-blue-600/20 bg-blue-600/5 text-blue-600 text-sm font-semibold hover:bg-blue-600/10 transition-colors"
          >
            Edit Details
          </button>
          {goal.status === 'Archived' ? (
            <button 
              onClick={onRestore}
              className="flex-1 py-2.5 rounded-lg border border-emerald-600/20 bg-emerald-600/5 text-emerald-600 dark:text-emerald-500 text-sm font-semibold hover:bg-emerald-600/10 transition-colors flex items-center justify-center gap-2"
            >
              <ArchiveRestore size={16} /> Restore
            </button>
          ) : (
            <button 
              onClick={onArchive}
              className="flex-1 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <Archive size={16} /> Archive
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StatsScreen({ profile, tasks, goals, streak, currentTime, onMenuClick, onSettingsClick, onAvatarClick, language, t }: { profile: any, tasks: Task[], goals: Goal[], streak: number, currentTime: Date, onMenuClick: () => void, onSettingsClick: () => void, onAvatarClick: () => void, language: string, t: any }) {
  const [timeRange, setTimeRange] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Weekly');
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number>(currentTime.getFullYear());

  // Calculate stats
  const todayStr = getVNTimeStr(currentTime);
  const todayTasks = tasks.filter(task => task.date === todayStr || (!task.date && todayStr === getVNTimeStr(new Date()))); // Fallback for legacy tasks
  
  const completedTasks = tasks.filter(task => task.completed);
  const totalTasks = tasks.length;

  // Calculate Productivity Score based on user rules:
  // 3 consecutive perfect days = +5 points
  // Any non-perfect day = -3 points and reset streak
  const calculateProductivityScore = (scopedTasks: Task[]) => {
    // Get all unique dates that have tasks, sorted chronologically
    const datesWithTasks = Array.from(new Set(scopedTasks.map(task => task.date))).filter(Boolean).sort();
    
    let score = 0;
    let currentStreak = 0;
    
    for (const date of datesWithTasks) {
      const dayTasks = scopedTasks.filter(task => task.date === date);
      if (dayTasks.length === 0) continue;
      
      const isPerfect = dayTasks.every(task => task.completed);
      
      if (isPerfect) {
        currentStreak++;
        if (currentStreak === 3) {
          score += 5;
          currentStreak = 0; // Reset streak after completing a 3-day block
        }
      } else {
        score -= 3;
        currentStreak = 0;
      }
    }
    
    return score;
  };

  const productivityScore = calculateProductivityScore(tasks);
  
  // Weekly perfect days (Mon-Sun)
  const getWeeklyPerfectDays = () => {
    const now = new Date(currentTime);
    const day = now.getDay();
    const diff = now.getDate() - (day === 0 ? 6 : day - 1);
    const monday = new Date(now.setDate(diff));
    monday.setHours(0, 0, 0, 0);

    let count = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      if (d > currentTime) break;

      const dateStr = getVNTimeStr(d);
      const dayTasks = tasks.filter(task => task.date === dateStr);
      if (dayTasks.length > 0 && dayTasks.every(task => task.completed)) {
        count++;
      }
    }
    return count;
  };

  const weeklyPerfectDays = getWeeklyPerfectDays();
  const weeklyPerfectRate = Math.round((weeklyPerfectDays / 7) * 100);

  // Weekly streaks calculation (3 consecutive perfect days)
  const getWeeklyStreaks = () => {
    const now = new Date(currentTime);
    const day = now.getDay();
    const diff = now.getDate() - (day === 0 ? 6 : day - 1);
    const monday = new Date(now.setDate(diff));
    monday.setHours(0, 0, 0, 0);

    let streaks = 0;
    let currentStreak = 0;
    
    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      if (d > currentTime) break;

      const dateStr = getVNTimeStr(d);
      const dayTasks = tasks.filter(task => task.date === dateStr);
      if (dayTasks.length > 0 && dayTasks.every(task => task.completed)) {
        currentStreak++;
        if (currentStreak === 3) {
          streaks++;
          currentStreak = 0;
        }
      } else {
        currentStreak = 0;
      }
    }
    return streaks;
  };

  const weeklyStreaks = getWeeklyStreaks();

  const completionRate = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;

  // Monthly specific stats
  const currentMonth = currentTime.getMonth();
  const currentYear = currentTime.getFullYear();
  const tasksThisMonth = tasks.filter(task => {
    const d = new Date(task.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });
  const completedThisMonth = tasksThisMonth.filter(task => task.completed).length;
  const goalsCompletedThisMonth = goals.filter(goal => goal.status === 'Completed').length; // Simplified for demo

  // Monthly streaks calculation (3 consecutive perfect days)
  const getMonthlyStreaks = () => {
    const sortedDays = Array.from(new Set(tasksThisMonth.map(task => task.date))).filter(Boolean).sort();
    let streaks = 0;
    let currentStreak = 0;
    
    for (const date of sortedDays) {
      const dayTasks = tasksThisMonth.filter(task => task.date === date);
      if (dayTasks.length === 0) continue;
      
      const isPerfect = dayTasks.every(task => task.completed);
      if (isPerfect) {
        currentStreak++;
        if (currentStreak === 3) {
          streaks++;
          currentStreak = 0;
        }
      } else {
        currentStreak = 0;
      }
    }
    return streaks;
  };

  const monthlyStreaks = getMonthlyStreaks();

  // Monthly perfect weeks calculation (7 consecutive perfect days in a Mon-Sun week)
  const getMonthlyPerfectWeeks = () => {
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    
    // Find the Monday of the week containing the 1st of the month
    const firstDayIdx = firstDayOfMonth.getDay();
    const diffToMonday = (firstDayIdx === 0 ? 6 : firstDayIdx - 1);
    const startMonday = new Date(firstDayOfMonth);
    startMonday.setDate(firstDayOfMonth.getDate() - diffToMonday);
    startMonday.setHours(0, 0, 0, 0);

    let perfectWeeks = 0;
    // Check 4 weeks as requested
    for (let w = 0; w < 4; w++) {
      let isWeekPerfect = true;
      for (let d = 0; d < 7; d++) {
        const currentDay = new Date(startMonday);
        currentDay.setDate(startMonday.getDate() + (w * 7) + d);
        
        const dateStr = getVNTimeStr(currentDay);
        const dayTasks = tasks.filter(task => task.date === dateStr);
        
        // A perfect day must have at least one task and all completed
        if (!(dayTasks.length > 0 && dayTasks.every(task => task.completed))) {
          isWeekPerfect = false;
          break;
        }
      }
      if (isWeekPerfect) perfectWeeks++;
    }
    return perfectWeeks;
  };

  const monthlyPerfectWeeks = getMonthlyPerfectWeeks();

  // Yearly month list data
  const getYearlyData = () => {
    const months = [
      t.jan, t.feb, t.mar, t.apr, t.may, t.jun,
      t.jul, t.aug, t.sep, t.oct, t.nov, t.dec
    ];
    
    return months.map((name, index) => {
      const monthTasks = tasks.filter(task => {
        const d = new Date(task.date);
        return d.getMonth() === index && d.getFullYear() === selectedYear;
      });
      const score = calculateProductivityScore(monthTasks);
      const perfectDays = Array.from(new Set(monthTasks.map(task => task.date))).filter(date => {
        const dayTasks = monthTasks.filter(task => task.date === date);
        return dayTasks.every(task => task.completed);
      }).length;

      return {
        name,
        index,
        score,
        perfectDays,
        hasData: monthTasks.length > 0
      };
    });
  };

  const yearlyData = getYearlyData();

  // Daily view for a specific month
  const getMonthDailyData = (monthIdx: number) => {
    const daysInMonth = new Date(selectedYear, monthIdx + 1, 0).getDate();
    const data = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(selectedYear, monthIdx, i);
      const dateStr = getVNTimeStr(d);
      const dayTasks = tasks.filter(task => task.date === dateStr);
      const isPerfect = dayTasks.length > 0 && dayTasks.every(task => task.completed);
      const hasTasks = dayTasks.length > 0;
      const isFuture = d > currentTime;

      data.push({
        day: i,
        dateStr,
        isPerfect,
        hasTasks,
        isFuture,
        count: dayTasks.length
      });
    }
    return data;
  };

  // Weekly chart data (Mon-Sun)
  const getWeeklyChartData = () => {
    const now = new Date(currentTime);
    const day = now.getDay();
    const diff = now.getDate() - (day === 0 ? 6 : day - 1);
    const monday = new Date(now.setDate(diff));
    monday.setHours(0, 0, 0, 0);

    const labels = [t.mon, t.tue, t.wed, t.thu, t.fri, t.sat, t.sun];
    const data = [];

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const dateStr = getVNTimeStr(d);
      const dayTasks = tasks.filter(task => task.date === dateStr);
      
      const isToday = getVNTimeStr(d) === getVNTimeStr(currentTime);
      const isFuture = d > currentTime && !isToday;
      const isPerfect = dayTasks.length > 0 && dayTasks.every(task => task.completed);
      const hasTasks = dayTasks.length > 0;

      let colorClass = 'bg-slate-700'; // Default / Future / No tasks
      if (!isFuture && hasTasks) {
        colorClass = isPerfect ? 'bg-emerald-500' : 'bg-red-500';
      }

      data.push({
        label: labels[i],
        count: dayTasks.length,
        colorClass,
        isToday
      });
    }
    return data;
  };

  const weeklyChartData = getWeeklyChartData();

  // Days with all tasks completed this month
  const daysWithTasks = Array.from(new Set(tasksThisMonth.map(task => task.date)));
  const perfectDaysCount = daysWithTasks.filter(date => {
    const dayTasks = tasksThisMonth.filter(task => task.date === date);
    return dayTasks.every(task => task.completed);
  }).length;

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const monthlyPerfectRate = Math.round((perfectDaysCount / daysInMonth) * 100);

  // Task completion trend
  const getTrendData = () => {
    const result = [];
    const today = new Date();
    const count_limit = timeRange === 'Daily' ? 7 : timeRange === 'Weekly' ? 4 : timeRange === 'Monthly' ? 6 : 12; // 7 days, 4 weeks, 6 months, or 12 months for yearly

    for (let i = 0; i < count_limit; i++) {
      const d = new Date(today);
      if (timeRange === 'Daily') {
        d.setDate(d.getDate() - (count_limit - 1 - i));
      } else if (timeRange === 'Weekly') {
        d.setDate(d.getDate() - (count_limit - 1 - i) * 7);
      } else if (timeRange === 'Monthly') {
        d.setMonth(d.getMonth() - (count_limit - 1 - i));
      } else {
        d.setMonth(i); // For yearly, just show Jan-Dec of current year
        d.setFullYear(selectedYear);
      }
      
      const dateStr = getVNTimeStr(d);
      let label = '';
      let count = 0;

      if (timeRange === 'Daily') {
        label = d.toLocaleDateString(language === 'vi' ? 'vi-VN' : 'en-US', { weekday: 'short' });
        count = tasks.filter(task => task.completed && task.date === dateStr).length;
      } else if (timeRange === 'Weekly') {
        label = `${t.week} ${i + 1}`;
        const weekStart = new Date(d);
        weekStart.setDate(weekStart.getDate() - 6);
        count = tasks.filter(task => {
          if (!task.completed) return false;
          const tDate = new Date(task.date);
          return tDate >= weekStart && tDate <= d;
        }).length;
      } else if (timeRange === 'Monthly') {
        label = d.toLocaleDateString('vi-VN', { month: 'short' });
        count = tasks.filter(task => {
          if (!task.completed) return false;
          const tDate = new Date(task.date);
          return tDate.getMonth() === d.getMonth() && tDate.getFullYear() === d.getFullYear();
        }).length;
      } else {
        label = d.toLocaleDateString('vi-VN', { month: 'short' });
        count = tasks.filter(task => {
          if (!task.completed) return false;
          const tDate = new Date(task.date);
          return tDate.getMonth() === i && tDate.getFullYear() === selectedYear;
        }).length;
      }

      const height = Math.min(100, (count / (timeRange === 'Daily' ? 5 : timeRange === 'Weekly' ? 20 : timeRange === 'Monthly' ? 100 : 200)) * 100); 
      result.push({ day: label, height, count });
    }
    return result;
  };

  const trendData = getTrendData();

  // Task distribution by priority
  const highCount = completedTasks.filter(task => task.priority === 'High').length;
  const mediumCount = completedTasks.filter(task => task.priority === 'Medium').length;
  const lowCount = completedTasks.filter(task => task.priority === 'Low').length;
  
  const totalCompleted = completedTasks.length;
  const highPct = totalCompleted > 0 ? Math.round((highCount / totalCompleted) * 100) : 0;
  const mediumPct = totalCompleted > 0 ? Math.round((mediumCount / totalCompleted) * 100) : 0;
  const lowPct = totalCompleted > 0 ? Math.round((lowCount / totalCompleted) * 100) : 0;

  return (
    <div className="space-y-6 w-full px-4">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 pt-8 pb-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Menu size={20} className="text-slate-600 dark:text-slate-200" />
          </button>
          <button 
            onClick={onAvatarClick}
            className="size-10 rounded-full overflow-hidden border border-blue-600/30 hover:scale-105 transition-transform"
          >
            <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </button>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">{t.stats_title}</h2>
        <div className="flex w-12 items-center justify-end">
          <button 
            onClick={onSettingsClick}
            className="flex size-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            <Settings size={20} className="text-slate-600 dark:text-slate-200" />
          </button>
        </div>
      </header>

      <div className="px-4 pt-4">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl overflow-x-auto no-scrollbar">
          {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as const).map(range => (
            <button 
              key={range}
              onClick={() => {
                setTimeRange(range);
                setSelectedMonth(null);
              }}
              className={`flex-1 py-2 px-4 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${timeRange === range ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'}`}
            >
              {range === 'Daily' ? t.daily : range === 'Weekly' ? t.weekly : range === 'Monthly' ? t.monthly : t.yearly}
            </button>
          ))}
        </div>
      </div>

      {timeRange === 'Yearly' && selectedMonth === null ? (
        <div className="px-4 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-slate-900 dark:text-slate-100 font-bold">{t.month_list_for} {selectedYear}</h3>
            <div className="flex items-center gap-2">
               <button onClick={() => setSelectedYear(prev => prev - 1)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-400"><Clock size={16} className="rotate-180" /></button>
               <span className="text-sm font-bold text-blue-600">{selectedYear}</span>
               <button onClick={() => setSelectedYear(prev => prev + 1)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-400"><Clock size={16} /></button>
            </div>
          </div>
          <div className="space-y-2">
            {yearlyData.map((month) => (
              <button
                key={month.index}
                onClick={() => setSelectedMonth(month.index)}
                className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className={`size-10 rounded-lg flex items-center justify-center ${month.hasData ? 'bg-blue-600/20 text-blue-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'}`}>
                    <Calendar size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-slate-900 dark:text-slate-100 font-bold">{month.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">{month.perfectDays} {t.perfect_days}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`text-sm font-bold ${month.score >= 0 ? 'text-emerald-600 dark:text-emerald-500' : 'text-red-600 dark:text-red-500'}`}>
                      {month.score > 0 ? `+${month.score}` : month.score}
                    </p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">{t.productivity}</p>
                  </div>
                  <ArrowRight size={16} className="text-slate-400 dark:text-slate-600 group-hover:text-blue-600 transition-colors" />
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : timeRange === 'Yearly' && selectedMonth !== null ? (
        <div className="px-4 space-y-6">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedMonth(null)}
              className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            >
              <ArrowRight size={20} className="rotate-180" />
            </button>
            <div>
              <h3 className="text-slate-900 dark:text-slate-100 font-bold">{t.month} {selectedMonth + 1}, {selectedYear}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.daily_performance_details}</p>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {[t.mon, t.tue, t.wed, t.thu, t.fri, t.sat, t.sun].map(d => (
              <div key={d} className="text-center text-[10px] font-bold text-slate-400 dark:text-slate-500 py-2">{d}</div>
            ))}
            {/* Calendar grid logic */}
            {(() => {
              const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
              const emptyDays = firstDay === 0 ? 6 : firstDay - 1;
              const days = getMonthDailyData(selectedMonth);
              const grid = [];
              
              for (let i = 0; i < emptyDays; i++) {
                grid.push(<div key={`empty-${i}`} className="aspect-square" />);
              }
              
              days.forEach(day => {
                grid.push(
                  <div 
                    key={day.day} 
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center border transition-all ${
                      day.isFuture ? 'border-slate-200 dark:border-slate-800/30 opacity-30' :
                      !day.hasTasks ? 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/20' :
                      day.isPerfect ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:text-emerald-500' :
                      'border-red-500/50 bg-red-500/10 text-red-600 dark:text-red-500'
                    }`}
                  >
                    <span className="text-xs font-bold">{day.day}</span>
                    {day.hasTasks && !day.isFuture && (
                      <span className="text-[8px] opacity-70">{day.count}v</span>
                    )}
                  </div>
                );
              });
              
              return grid;
            })()}
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4 space-y-4">
             <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{t.legend}</h4>
             <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                   <div className="size-3 rounded bg-emerald-500"></div>
                   <span className="text-xs text-slate-600 dark:text-slate-300">{t.perfect_100}</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="size-3 rounded bg-red-500"></div>
                   <span className="text-xs text-slate-600 dark:text-slate-300">{t.not_perfect}</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="size-3 rounded bg-slate-200 dark:bg-slate-800"></div>
                   <span className="text-xs text-slate-600 dark:text-slate-300">{t.no_tasks}</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="size-3 rounded border border-slate-200 dark:border-slate-800 opacity-30"></div>
                   <span className="text-xs text-slate-600 dark:text-slate-300">{t.future_day}</span>
                </div>
             </div>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {timeRange === 'Monthly' ? (
          <>
            <StatCard label={t.completed_this_month} value={`${monthlyStreaks} / 10 ${t.streak}`} />
            <StatCard label={t.perfect_weeks} value={`${monthlyPerfectWeeks}`} subValue={`/ 4 ${t.weeks}`} icon={<CheckCircle2 size={18} className="text-emerald-500" />} />
            <StatCard label={t.perfect_rate} value={`${monthlyPerfectRate}%`} subValue={`${perfectDaysCount} / ${daysInMonth} ${t.days}`} icon={<Target size={18} className="text-emerald-500" />} />
            <StatCard label={t.productivity_score} value={`${productivityScore}`} icon={<TrendingUp size={18} className="text-blue-500" />} />
          </>
        ) : (
          <>
            {timeRange === 'Weekly' ? (
              <StatCard label={t.perfect_rate} value={`${weeklyPerfectRate}%`} subValue={`${weeklyPerfectDays} / 7 ${t.days}`} change={weeklyPerfectRate > 50 ? "+5.2%" : "-2.1%"} />
            ) : (
              <StatCard label={t.completion_rate} value={`${completionRate}%`} change={completionRate > 50 ? "+5.2%" : "-2.1%"} />
            )}
            <StatCard label={t.productivity_score} value={`${productivityScore}`} icon={<TrendingUp size={18} className="text-blue-500" />} />
            {timeRange === 'Weekly' ? (
              <StatCard label={t.habit_streak} value={`${weeklyStreaks} / 2 ${t.streak}`} icon={<Flame size={18} className="text-orange-500" />} />
            ) : (
              <StatCard label={t.habit_streak} value={`${streak} ${t.days}`} icon={<Flame size={18} className="text-orange-500" />} />
            )}
            {timeRange === 'Weekly' ? (
              <StatCard label={t.perfect_days} value={`${weeklyPerfectDays}`} subValue={`/ 7 ${t.days}`} icon={<CheckCircle2 size={18} className="text-emerald-500" />} />
            ) : (
              <StatCard label={t.tasks_completed} value={`${completedTasks.length}`} subValue={`/ ${totalTasks}`} />
            )}
          </>
        )}
      </div>

      {timeRange === 'Monthly' && (
        <div className="px-4 py-2">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
            <h3 className="text-slate-900 dark:text-slate-100 font-bold mb-4">{t.monthly_summary}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">{t.highest_performance}</p>
                <p className="text-sm text-slate-900 dark:text-slate-100 font-medium">{t.week} 2</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">{t.top_category}</p>
                <p className="text-sm text-slate-900 dark:text-slate-100 font-medium">{t.health}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {timeRange !== 'Monthly' && (
        <div className="px-4 py-2">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4">
            {timeRange === 'Weekly' ? (
              <>
                <h3 className="text-slate-900 dark:text-slate-100 font-bold mb-4">{t.performance_this_week}</h3>
                <div className="flex items-end justify-between h-32 gap-2 px-2">
                  {weeklyChartData.map((day, idx) => (
                    <div key={idx} className="flex flex-col items-center flex-1 gap-2">
                      <div className="relative w-full flex flex-col items-center justify-end h-24">
                        <div 
                          className={`w-full rounded-t-md transition-all duration-500 ${day.colorClass}`}
                          style={{ height: `${Math.min(100, (day.count / 5) * 100)}%`, minHeight: day.count > 0 ? '4px' : '0' }}
                        ></div>
                        {day.count > 0 && (
                          <span className="absolute -top-6 text-[10px] font-bold text-slate-600 dark:text-slate-300">{day.count}</span>
                        )}
                      </div>
                      <span className={`text-[10px] font-bold ${day.isToday ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}>{day.label}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3 className="text-slate-900 dark:text-slate-100 font-bold mb-4">{t.priority_distribution}</h3>
                <div className="flex h-4 w-full rounded-full overflow-hidden mb-6">
                  <div className="bg-red-500 h-full" style={{ width: `${highPct}%` }}></div>
                  <div className="bg-blue-600 h-full" style={{ width: `${mediumPct}%` }}></div>
                  <div className="bg-slate-400 dark:bg-slate-500 h-full" style={{ width: `${lowPct}%` }}></div>
                </div>
                <div className="space-y-3">
                  <AllocationItem color="bg-red-500" label={t.high_priority} value={`${highCount} ${t.tasks_unit} (${highPct}%)`} />
                  <AllocationItem color="bg-blue-600" label={t.medium_priority} value={`${mediumCount} ${t.tasks_unit} (${mediumPct}%)`} />
                  <AllocationItem color="bg-slate-400 dark:bg-slate-500" label={t.low_priority} value={`${lowCount} ${t.tasks_unit} (${lowPct}%)`} />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )}
</div>
);
}

function StatCard({ label, value, change, subValue, icon }: { label: string, value: string, change?: string, subValue?: string, icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 shadow-sm">
      <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">{label}</p>
      <div className="flex items-end gap-2">
        <p className="text-slate-900 dark:text-slate-100 text-2xl font-bold">{value}</p>
        {change && <p className="text-emerald-600 dark:text-emerald-500 text-xs font-bold mb-1">{change}</p>}
        {subValue && <p className="text-slate-500 dark:text-slate-400 text-xs font-bold mb-1">{subValue}</p>}
        {icon && <div className="mb-1">{icon}</div>}
      </div>
    </div>
  );
}

function AllocationItem({ color, label, value }: { color: string, label: string, value: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={`size-3 rounded-full ${color}`}></div>
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
      </div>
      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{value}</span>
    </div>
  );
}

function ProfileScreen({ profile, setProfile, notifications, setNotifications, productivitySettings, setProductivitySettings, privacySettings, setPrivacySettings, theme, setTheme, changePassword, tasks, goals, streak, onMenuClick, onSettingsClick, onLogout, language, t }: { profile: any, setProfile: any, notifications: any, setNotifications: any, productivitySettings: any, setProductivitySettings: any, privacySettings: any, setPrivacySettings: any, theme: 'light' | 'dark', setTheme: (t: 'light' | 'dark') => void, changePassword: (current: string, newPass: string) => { success: boolean, message?: string }, tasks: Task[], goals: Goal[], streak: number, onMenuClick: () => void, onSettingsClick: () => void, onLogout: () => void, language: string, t: any }) {
  const [activeSubScreen, setActiveSubScreen] = useState<string | null>(null);
  const [showAvatarMenu, setShowAvatarMenu] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  const totalGoalsCount = goals.length;
  const completedGoalsCount = goals.filter(g => g.status === 'Completed').length;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, avatar: reader.result as string });
        setShowAvatarMenu(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      setIsCameraOpen(true);
      setShowAvatarMenu(false);
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setIsCameraOpen(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        setProfile({ ...profile, avatar: dataUrl });
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
  };

  const renderSubScreen = () => {
    switch (activeSubScreen) {
      case 'Personal Information':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 mb-6">
              <button onClick={() => setActiveSubScreen(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
                <ChevronLeft size={24} className="text-slate-600 dark:text-slate-200" />
              </button>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{t.personal_info}</h2>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{t.full_name}</label>
                <input 
                  type="text" 
                  value={profile.name} 
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{t.nickname}</label>
                <input 
                  type="text" 
                  value={profile.nickname || ''} 
                  onChange={(e) => setProfile({...profile, nickname: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{t.email}</label>
                <input 
                  type="email" 
                  value={profile.email} 
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">{t.bio}</label>
                <textarea 
                  value={profile.bio} 
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-600 focus:border-transparent min-h-[100px]"
                />
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-600/20">
                {t.save_changes}
              </button>
            </div>
          </div>
        );
      case 'Notifications':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 mb-6">
              <button onClick={() => setActiveSubScreen(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
                <ChevronLeft size={24} className="text-slate-600 dark:text-slate-200" />
              </button>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{t.notifications}</h2>
            </div>
            <div className="space-y-2">
              <NotificationToggle 
                label={t.push_notifications} 
                description={t.push_notifications_desc}
                enabled={notifications.push}
                onChange={(val) => setNotifications({...notifications, push: val})}
              />
              <NotificationToggle 
                label={t.email_notifications} 
                description={t.email_notifications_desc}
                enabled={notifications.email}
                onChange={(val) => setNotifications({...notifications, email: val})}
              />
              <NotificationToggle 
                label={t.daily_reminders} 
                description={t.daily_reminders_desc}
                enabled={notifications.reminders}
                onChange={(val) => setNotifications({...notifications, reminders: val})}
              />
            </div>
          </div>
        );
      case 'Productivity Settings':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 mb-6">
              <button onClick={() => setActiveSubScreen(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
                <ChevronLeft size={24} className="text-slate-600 dark:text-slate-200" />
              </button>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{t.productivity_settings}</h2>
            </div>
            <div className="space-y-6">
              <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 p-4 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">{t.daily_goal}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.min_completion_rate}</p>
                  </div>
                  <span className="text-blue-600 font-bold">{productivitySettings.dailyGoalTarget}%</span>
                </div>
                <input 
                  type="range" 
                  className="w-full accent-blue-600" 
                  min="0" 
                  max="100" 
                  value={productivitySettings.dailyGoalTarget}
                  onChange={(e) => setProductivitySettings({...productivitySettings, dailyGoalTarget: parseInt(e.target.value)})}
                />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 p-4 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">{t.focus_mode}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.hide_unnecessary_notifications}</p>
                  </div>
                  <button 
                    onClick={() => setProductivitySettings({...productivitySettings, focusMode: !productivitySettings.focusMode})}
                    className={`w-12 h-6 rounded-full transition-colors relative ${productivitySettings.focusMode ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                  >
                    <div className={`absolute top-1 size-4 bg-white rounded-full transition-all ${productivitySettings.focusMode ? 'right-1' : 'left-1'}`}></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Privacy & Security':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 mb-6">
              <button onClick={() => setActiveSubScreen(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
                <ChevronLeft size={24} />
              </button>
              <h2 className="text-xl font-bold">{t.privacy_security}</h2>
            </div>
            <div className="space-y-2">
              <ProfileMenuItem icon={<Lock size={20} />} label={t.change_password} onClick={() => setShowPasswordModal(true)} />
              
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-slate-400"><Shield size={20} /></div>
                  <div>
                    <p className="font-medium">{t.two_factor_auth}</p>
                    <p className="text-[10px] text-slate-400">{t.enhance_account_security}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setPrivacySettings({...privacySettings, twoFactor: !privacySettings.twoFactor})}
                  className={`w-12 h-6 rounded-full transition-colors relative ${privacySettings.twoFactor ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-1 size-4 bg-white rounded-full transition-all ${privacySettings.twoFactor ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-slate-400"><Globe size={20} /></div>
                  <div>
                    <p className="font-medium">{t.public_profile}</p>
                    <p className="text-[10px] text-slate-400">{t.allow_others_to_find}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setPrivacySettings({...privacySettings, publicProfile: !privacySettings.publicProfile})}
                  className={`w-12 h-6 rounded-full transition-colors relative ${privacySettings.publicProfile ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-1 size-4 bg-white rounded-full transition-all ${privacySettings.publicProfile ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>

              <ProfileMenuItem icon={<LogOut size={20} className="text-red-400" />} label={t.logout} onClick={onLogout} />
              
              <div className="pt-4">
                <button 
                  onClick={() => setShowDeleteModal(true)}
                  className="w-full text-red-500 font-bold py-3 rounded-xl border border-red-500/20 hover:bg-red-500/5 transition-all"
                >
                  {t.delete_account}
                </button>
              </div>
            </div>
          </div>
        );
      case 'Appearance':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 mb-6">
              <button onClick={() => setActiveSubScreen(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl">
                <ChevronLeft size={24} className="text-slate-600 dark:text-slate-200" />
              </button>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{t.appearance}</h2>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setTheme('light')}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${theme === 'light' ? 'border-blue-600 bg-blue-600/5' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'}`}
                >
                  <div className="size-12 rounded-xl bg-slate-50 dark:bg-slate-800 shadow-sm flex items-center justify-center text-amber-500">
                    <Sun size={24} />
                  </div>
                  <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{t.light_mode}</span>
                </button>
                <button 
                  onClick={() => setTheme('dark')}
                  className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${theme === 'dark' ? 'border-blue-600 bg-blue-600/5' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'}`}
                >
                  <div className="size-12 rounded-xl bg-slate-50 dark:bg-slate-800 shadow-sm flex items-center justify-center text-blue-600">
                    <Moon size={24} />
                  </div>
                  <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{t.dark_mode}</span>
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (activeSubScreen) {
    return (
      <div className="p-4 w-full min-h-screen">
        {renderSubScreen()}

        {/* Change Password Modal */}
        <AnimatePresence>
          {showPasswordModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowPasswordModal(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl"
              >
                <h3 className="text-xl font-bold mb-6">{t.change_password}</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">{t.current_password}</label>
                    <input 
                      type="password" 
                      value={passwordForm.current}
                      onChange={(e) => setPasswordForm({...passwordForm, current: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">{t.new_password}</label>
                    <input 
                      type="password" 
                      value={passwordForm.new}
                      onChange={(e) => setPasswordForm({...passwordForm, new: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">{t.confirm_new_password}</label>
                    <input 
                      type="password" 
                      value={passwordForm.confirm}
                      onChange={(e) => setPasswordForm({...passwordForm, confirm: e.target.value})}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 outline-none" 
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-8">
                  <button 
                    onClick={() => setShowPasswordModal(false)}
                    className="flex-1 py-3 rounded-xl font-bold text-slate-400 hover:bg-slate-800 transition-colors"
                  >
                    {t.cancel}
                  </button>
                  <button 
                    onClick={() => {
                      if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
                        alert(t.please_fill_all_fields);
                        return;
                      }
                      if (passwordForm.new !== passwordForm.confirm) {
                        alert(t.passwords_do_not_match);
                        return;
                      }
                      const result = changePassword(passwordForm.current, passwordForm.new);
                      if (result.success) {
                        alert(t.password_changed_success);
                        setShowPasswordModal(false);
                        setPasswordForm({ current: '', new: '', confirm: '' });
                      } else {
                        alert(result.message || t.error_occurred);
                      }
                    }}
                    className="flex-1 py-3 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all"
                  >
                    {t.update}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Delete Account Modal */}
        <AnimatePresence>
          {showDeleteModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowDeleteModal(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl"
              >
                <div className="size-16 rounded-2xl bg-red-600/20 flex items-center justify-center text-red-600 mx-auto mb-6">
                  <Trash2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">{t.delete_account_confirm}</h3>
                <p className="text-slate-400 text-center text-sm mb-8">
                  {t.delete_account_desc}
                </p>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => {
                      alert(t.delete_account_request_sent);
                      setShowDeleteModal(false);
                    }}
                    className="w-full py-4 rounded-xl font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20 transition-all"
                  >
                    {t.confirm_delete}
                  </button>
                  <button 
                    onClick={() => setShowDeleteModal(false)}
                    className="w-full py-4 rounded-xl font-bold text-slate-400 hover:bg-slate-800 transition-colors"
                  >
                    {t.cancel}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 w-full">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button 
            onClick={onMenuClick}
            className="size-10 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 hover:bg-slate-700 transition-colors"
          >
            <Menu size={20} className="text-slate-200" />
          </button>
          <h1 className="text-2xl font-bold">{t.my_profile}</h1>
        </div>
        <button 
          onClick={onSettingsClick}
          className="flex size-10 items-center justify-center rounded-xl bg-slate-800"
        >
          <Settings size={24} className="text-slate-300" />
        </button>
      </header>

      <div className="flex flex-col items-center text-center space-y-4">
        <div 
          className="relative group cursor-pointer"
          onClick={() => setShowAvatarMenu(true)}
        >
          <div className="size-24 rounded-full border-4 border-blue-600 p-1 overflow-hidden">
            <img 
              src={profile.avatar} 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="text-white" size={24} />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold">
            {profile.name} {profile.nickname && <span className="text-blue-500 text-sm font-medium">({profile.nickname})</span>}
          </h2>
          <p className="text-slate-300">{profile.bio}</p>
        </div>
      </div>

      <AnimatePresence>
        {showAvatarMenu && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAvatarMenu(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-slate-900 rounded-t-3xl p-6 z-[90] border-t border-slate-800"
            >
              <div className="w-12 h-1.5 bg-slate-800 rounded-full mx-auto mb-6" />
              <h3 className="text-lg font-bold mb-6 text-center">{t.change_avatar}</h3>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={startCamera}
                  className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-all"
                >
                  <div className="size-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-600">
                    <Camera size={24} />
                  </div>
                  <span className="font-bold">{t.take_photo}</span>
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-all"
                >
                  <div className="size-12 rounded-xl bg-emerald-600/20 flex items-center justify-center text-emerald-600">
                    <Upload size={24} />
                  </div>
                  <span className="font-bold">{t.upload_photo}</span>
                </button>
              </div>
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileUpload}
              />
              <button 
                onClick={() => setShowAvatarMenu(false)}
                className="w-full mt-6 py-4 text-slate-400 font-bold hover:text-slate-200 transition-colors"
              >
                {t.cancel}
              </button>
            </motion.div>
          </>
        )}

        {isCameraOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[100] flex flex-col"
          >
            <div className="flex items-center justify-between p-4">
              <button onClick={stopCamera} className="p-2 text-white">
                <X size={24} />
              </button>
              <h3 className="text-white font-bold">{t.take_photo}</h3>
              <div className="w-10" />
            </div>
            <div className="flex-1 relative flex items-center justify-center overflow-hidden">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-[40px] border-black/40 pointer-events-none">
                <div className="w-full h-full border border-white/20 rounded-full" />
              </div>
            </div>
            <div className="p-8 flex items-center justify-center bg-black">
              <button 
                onClick={capturePhoto}
                className="size-20 rounded-full border-4 border-white p-1"
              >
                <div className="w-full h-full rounded-full bg-white active:scale-90 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-800">
        <div className="text-center">
          <p className="text-xl font-bold">{totalGoalsCount}</p>
          <p className="text-[10px] text-slate-200 uppercase font-bold">{t.goals_set}</p>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold">{completedGoalsCount}</p>
          <p className="text-[10px] text-slate-200 uppercase font-bold">{t.goals_completed}</p>
        </div>
        <div className="text-center">
          <p className="text-xl font-bold">{streak}</p>
          <p className="text-[10px] text-slate-200 uppercase font-bold">{t.streak_count}</p>
        </div>
      </div>

      <div className="space-y-2">
        <ProfileMenuItem icon={<User size={20} />} label={t.personal_info} onClick={() => setActiveSubScreen('Personal Information')} />
        <ProfileMenuItem icon={<Bell size={20} />} label={t.notifications} onClick={() => setActiveSubScreen('Notifications')} />
        <ProfileMenuItem icon={<TrendingUp size={20} />} label={t.productivity_settings} onClick={() => setActiveSubScreen('Productivity Settings')} />
        <ProfileMenuItem icon={<Smile size={20} />} label={t.appearance} onClick={() => setActiveSubScreen('Appearance')} />
        <ProfileMenuItem icon={<MoreHorizontal size={20} />} label={t.privacy_security} onClick={() => setActiveSubScreen('Privacy & Security')} />
      </div>
    </div>
  );
}

function SettingsScreen({ onBack, onMenuClick, onLogout, theme, setTheme, language, setLanguage, t }: { onBack: () => void, onMenuClick: () => void, onLogout: () => void, theme: 'light' | 'dark', setTheme: (theme: 'light' | 'dark') => void, language: Language, setLanguage: (lang: Language) => void, t: any }) {
  return (
    <div className="flex flex-col h-full bg-app-bg text-app-text animate-in fade-in duration-500">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 pt-8 pb-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="flex w-12 items-center justify-start">
          <button onClick={onMenuClick} className="flex size-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <Menu size={20} className="text-slate-600 dark:text-slate-200" />
          </button>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight flex-1 text-center">{t.settings}</h2>
        <div className="flex w-12 items-center justify-end">
          <button onClick={onBack} className="flex size-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <ChevronLeft size={20} className="text-slate-600 dark:text-slate-200" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <section>
          <h3 className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">{t.appearance}</h3>
          <div className="bg-app-card rounded-2xl border border-app-border overflow-hidden shadow-sm">
            <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-600">
                  {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{t.dark_mode}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.dark_mode_desc}</p>
                </div>
              </div>
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={`w-12 h-6 rounded-full transition-all duration-300 relative ${theme === 'dark' ? 'bg-blue-600' : 'bg-app-border'}`}
              >
                <div className={`absolute top-1 size-4 bg-app-card rounded-full shadow-sm transition-all duration-300 ${theme === 'dark' ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-purple-600/10 flex items-center justify-center text-purple-600">
                  <Globe size={20} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{t.language}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.language_desc}</p>
                </div>
              </div>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-sm font-bold px-3 py-1 outline-none text-slate-900 dark:text-slate-100"
              >
                <option value="vi">Tiếng Việt</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold text-app-muted uppercase tracking-widest mb-4">{t.account}</h3>
          <div className="bg-app-card rounded-2xl border border-app-border overflow-hidden">
            <button 
              onClick={onLogout}
              className="w-full p-4 flex items-center justify-between hover:bg-app-bg transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-red-600/20 flex items-center justify-center text-red-600">
                  <LogOut size={20} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-red-500">{t.logout}</p>
                  <p className="text-xs text-slate-400">{t.logout_desc}</p>
                </div>
              </div>
              <ChevronLeft className="rotate-180 text-slate-400" size={20} />
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold text-app-muted uppercase tracking-widest mb-4">{t.data}</h3>
          <div className="bg-app-card rounded-2xl border border-app-border overflow-hidden">
            <button className="w-full p-4 flex items-center justify-between border-b border-app-border hover:bg-app-bg transition-colors">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-emerald-600/20 flex items-center justify-center text-emerald-600">
                  <Upload size={20} />
                </div>
                <div className="text-left">
                  <p className="font-bold">{t.export_data}</p>
                  <p className="text-xs text-slate-400">{t.export_data_desc}</p>
                </div>
              </div>
              <ChevronLeft className="rotate-180 text-slate-400" size={20} />
            </button>
            <button className="w-full p-4 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-red-600/20 flex items-center justify-center text-red-600">
                  <Trash2 size={20} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-red-500">{t.delete_all_data}</p>
                  <p className="text-xs text-slate-400">{t.delete_all_data_desc}</p>
                </div>
              </div>
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">{t.information}</h3>
          <div className="bg-app-card rounded-2xl border border-app-border p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-500">{t.version}</span>
              <span className="font-bold">1.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t.copyright}</span>
              <span className="font-bold">© 2024 Life OS</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function LoginScreen({ onLogin, t }: { onLogin: (email: string, pass: string) => boolean, t: any }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = onLogin(email, password);
    if (!success) {
      setError(t.invalid_credentials);
    }
  };

  return (
    <div className="min-h-screen bg-app-bg text-app-text flex flex-col justify-center items-center px-6 py-12 relative overflow-hidden font-sans transition-colors duration-300">
      {/* Background Decor Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-emerald-600/5 dark:bg-emerald-600/5 rounded-full blur-[100px]"></div>

      <main className="w-full max-w-lg z-10">
        {/* Brand Identity */}
        <div className="flex flex-col items-center mb-10">
          <div className="size-16 bg-blue-600 flex items-center justify-center rounded-xl shadow-lg shadow-blue-600/20 mb-4">
            <LayoutGrid size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-app-text">Life OS</h1>
        </div>

        {/* Greeting */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-app-text mb-2">{t.login_title}</h2>
          <p className="text-app-muted text-sm tracking-tight">{t.login_subtitle}</p>
        </div>

        {/* Login Form */}
        <div className="bg-app-card/80 backdrop-blur-xl p-8 rounded-xl shadow-sm border border-app-border">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-xs font-medium animate-in fade-in slide-in-from-top-2 duration-300">
              {error}
            </div>
          )}
          
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-app-muted ml-1">{t.email_address}</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted" size={20} />
                <input 
                  className="w-full bg-app-bg border border-app-border focus:ring-2 focus:ring-blue-600 text-app-text text-sm py-3.5 pl-12 pr-4 rounded-xl transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" 
                  placeholder="email@example.com" 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-app-muted">{t.password}</label>
                <a className="text-[10px] font-bold uppercase tracking-wider text-blue-600 hover:text-blue-400 transition-colors" href="#">{t.forgot_password}</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted" size={20} />
                <input 
                  className="w-full bg-app-bg border border-app-border focus:ring-2 focus:ring-blue-600 text-app-text text-sm py-3.5 pl-12 pr-4 rounded-xl transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" 
                  placeholder="••••••••" 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-app-muted hover:text-app-text transition-colors"
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-sm py-4 rounded-xl shadow-lg shadow-blue-600/20 hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 mt-2" 
              type="submit"
            >
              {t.login_button}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-grow h-[1px] bg-app-border"></div>
            <span className="px-4 text-[10px] font-bold uppercase tracking-widest text-app-muted opacity-50 whitespace-nowrap">{t.or_continue_with}</span>
            <div className="flex-grow h-[1px] bg-app-border"></div>
          </div>

          {/* Social Auth Providers */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 bg-app-bg border border-app-border py-3.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors active:scale-95">
              <img alt="Google logo" className="size-5" src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" />
              <span className="text-xs font-semibold text-app-text">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 bg-app-bg border border-app-border py-3.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors active:scale-95">
              <Apple size={20} className="fill-current text-app-text" />
              <span className="text-xs font-semibold text-app-text">Apple</span>
            </button>
          </div>
        </div>

        {/* Footer / Redirect */}
        <p className="mt-8 text-center text-sm text-app-muted">
          {t.no_account} 
          <a className="text-blue-600 font-bold hover:underline underline-offset-4 ml-1" href="#">{t.sign_up}</a>
        </p>

        {/* Terms and Conditions */}
        <div className="mt-12 text-center opacity-30 px-8">
          <p className="text-[10px] leading-relaxed tracking-tight text-app-muted">
            {t.terms_privacy_notice}
          </p>
        </div>
      </main>

      {/* Visual Polish: Decorative Glass Card */}
      <div className="hidden lg:block absolute right-12 bottom-12 w-64 p-4 bg-app-card/60 backdrop-blur-xl rounded-xl border border-app-border shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="size-8 bg-emerald-600/10 rounded-lg flex items-center justify-center">
            <Zap size={18} className="text-emerald-600 fill-current" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Tối ưu hiệu suất</p>
            <p className="text-xs font-medium text-app-text">Life OS v2.4.0</p>
          </div>
        </div>
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full w-2/3 bg-emerald-600 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

function NotificationToggle({ label, description, enabled, onChange }: { label: string, description: string, enabled: boolean, onChange: (val: boolean) => void }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
      <div className="flex-1">
        <p className="font-bold">{label}</p>
        <p className="text-xs text-slate-400">{description}</p>
      </div>
      <button 
        onClick={() => onChange(!enabled)}
        className={`w-12 h-6 rounded-full transition-colors relative ${enabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}
      >
        <div className={`absolute top-1 size-4 bg-white rounded-full transition-all ${enabled ? 'right-1' : 'left-1'}`}></div>
      </button>
    </div>
  );
}

function ProfileMenuItem({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
    >
      <div className="flex items-center gap-3">
        <div className="text-slate-400 group-hover:text-blue-400 transition-colors">{icon}</div>
        <span className="font-medium">{label}</span>
      </div>
      <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
    </button>
  );
}
