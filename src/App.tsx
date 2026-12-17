import {
  Button,
  Combobox,
  Dialog,
  Glass,
  Input,
  Menu,
  Progress,
  ScrollArea,
  SearchField,
  SegmentedControl,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  Switch,
  TabBar,
  Toolbar,
  ToolbarTitle,
  useSidebar,
} from "glisse";
import { useEffect, useMemo, useState, type ReactNode } from "react";

type ColumnId = "backlog" | "todo" | "progress" | "review" | "done";
type Priority = "low" | "medium" | "high";
type ProjectName = "Website redesign" | "Mobile app" | "Brand system";
type Task = {
  id: string;
  title: string;
  project: ProjectName;
  column: ColumnId;
  priority: Priority;
  tags: string[];
  assignee: string;
  due: string;
  progress: number;
  comments: number;
};

const projects: ProjectName[] = ["Website redesign", "Mobile app", "Brand system"];
const assignees = [
  { value: "You", label: "Yo · Jordan Diaz", initials: "JD" },
  { value: "MK", label: "Maya Chen", initials: "MK" },
  { value: "AR", label: "Alex Rivera", initials: "AR" },
  { value: "JL", label: "Jordan Lee", initials: "JL" },
  { value: "NS", label: "Nora Singh", initials: "NS" },
  { value: "DV", label: "Devin Vega", initials: "DV" },
];

const columns: { id: ColumnId; title: string; dot: string }[] = [
  { id: "backlog", title: "Backlog", dot: "var(--lg-muted)" },
  { id: "todo", title: "To do", dot: "var(--lg-foreground)" },
  { id: "progress", title: "In progress", dot: "var(--lg-fill)" },
  { id: "review", title: "In review", dot: "var(--lg-destructive)" },
  { id: "done", title: "Done", dot: "var(--lg-on)" },
];

const initialTasks: Task[] = [
  { id: "KAN-128", title: "Design onboarding flow", project: "Website redesign", column: "progress", priority: "high", tags: ["Design"], assignee: "MK", due: "Dec 16", progress: 68, comments: 8 },
  { id: "KAN-131", title: "Build workspace switcher", project: "Mobile app", column: "progress", priority: "medium", tags: ["Frontend"], assignee: "AR", due: "Dec 18", progress: 45, comments: 3 },
  { id: "KAN-134", title: "Add keyboard shortcuts", project: "Website redesign", column: "todo", priority: "low", tags: ["Product"], assignee: "JL", due: "Dec 20", progress: 0, comments: 2 },
  { id: "KAN-136", title: "Q4 campaign brief", project: "Brand system", column: "todo", priority: "medium", tags: ["Marketing"], assignee: "NS", due: "Dec 21", progress: 0, comments: 5 },
  { id: "KAN-122", title: "API performance audit", project: "Website redesign", column: "backlog", priority: "high", tags: ["Backend"], assignee: "DV", due: "Dec 23", progress: 0, comments: 1 },
  { id: "KAN-125", title: "Mobile navigation states", project: "Mobile app", column: "backlog", priority: "low", tags: ["Design"], assignee: "MK", due: "Dec 24", progress: 0, comments: 4 },
  { id: "KAN-119", title: "Update analytics events", project: "Website redesign", column: "review", priority: "medium", tags: ["Data"], assignee: "AR", due: "Today", progress: 92, comments: 6 },
  { id: "KAN-117", title: "Accessibility pass", project: "Brand system", column: "review", priority: "high", tags: ["QA"], assignee: "JL", due: "Today", progress: 85, comments: 3 },
  { id: "KAN-112", title: "Create project templates", project: "Brand system", column: "done", priority: "medium", tags: ["Product"], assignee: "NS", due: "Dec 12", progress: 100, comments: 7 },
  { id: "KAN-109", title: "Refresh empty states", project: "Mobile app", column: "done", priority: "low", tags: ["Design"], assignee: "MK", due: "Dec 10", progress: 100, comments: 2 },
];

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    grid: <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="11" y="3" width="6" height="6" rx="1" /><rect x="3" y="11" width="6" height="6" rx="1" /><rect x="11" y="11" width="6" height="6" rx="1" /></>,
    kanban: <><rect x="3.5" y="4" width="4.5" height="14" rx="1.5" /><rect x="9.75" y="4" width="4.5" height="9" rx="1.5" /><rect x="16" y="4" width="4.5" height="16" rx="1.5" /></>,
    check: <><rect x="3" y="3" width="18" height="18" rx="5" /><path d="m8 12 2.7 2.7L16.8 8" /></>,
    inbox: <><path d="M4 5h16l1 11H3L4 5Z" /><path d="M3 16h6l1.5 2h3L15 16h6" /></>,
    folder: <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z" />,
    users: <><path d="M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" /><circle cx="9.5" cy="7" r="4" /><path d="M16 3.2a4 4 0 0 1 0 7.6M21 20v-2a4 4 0 0 0-3-3.87" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    comment: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function Avatar({ initials, color = "var(--lg-selection)", className = "" }: { initials: string; color?: string; className?: string }) {
  return <span className={`kanban-avatar ${className}`} style={{ background: color }}>{initials}</span>;
}

function readTasks(): Task[] {
  try {
    const saved = localStorage.getItem("kanban-tasks");
    return saved
      ? (JSON.parse(saved) as Task[]).map((task) => ({
          ...task,
          project: initialTasks.find((seed) => seed.id === task.id)?.project
            ?? (projects.includes(task.project) ? task.project : "Website redesign"),
        }))
      : initialTasks;
  } catch {
    return initialTasks;
  }
}

const dockItems = [
  { value: "Overview", label: "Overview", icon: <Icon name="grid" size={24} /> },
  { value: "My tasks", label: "My tasks", icon: <Icon name="check" size={24} /> },
  { value: "Kanban", label: "Kanban", icon: <Icon name="kanban" size={24} /> },
  { value: "Inbox", label: "Inbox", icon: <Icon name="inbox" size={24} /> },
  { value: "Reports", label: "Reports", icon: <Icon name="chart" size={24} /> },
];

const defaultProfile = { name: "Jordan Diaz", email: "jordan@orbit.co" };

function readProfile(): { name: string; email: string } {
  try {
    const saved = localStorage.getItem("kanban-profile");
    return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

function readTheme(): "system" | "light" | "dark" {
  const saved = localStorage.getItem("kanban-theme");
  return saved === "light" || saved === "dark" ? saved : "system";
}

const initialMessages = [
  { id: "m1", title: "Maya Chen mencionó una tarea", detail: "“Design onboarding flow” · hace 12 min", read: false },
  { id: "m2", title: "Alex Rivera completó una tarea", detail: "“Build workspace switcher” · hace 1 h", read: false },
  { id: "m3", title: "Jordan Lee asignó una tarea", detail: "“Accessibility pass” · ayer", read: true },
];

function TaskList({ tasks, onOpenBoard }: { tasks: Task[]; onOpenBoard: () => void }) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <Button className="task-list-row" key={task.id} onClick={onOpenBoard}>
          <span className={`list-priority priority priority-${task.priority}`} />
          <strong className="list-title">{task.title}</strong>
          <span className="list-id">{task.id}</span>
          <span className="list-status">{columns.find((column) => column.id === task.column)?.title}</span>
          <Avatar className="list-assignee" initials={task.assignee} />
          <span className={`list-due ${task.due === "Today" ? "due-now" : ""}`}>{task.due}</span>
        </Button>
      ))}
    </div>
  );
}

function MobileDock({ value, onValueChange }: { value: string; onValueChange: (value: string) => void }) {
  const { isMobile } = useSidebar();
  if (!isMobile) return null;
  const selected = dockItems.some((item) => item.value === value) ? value : null;
  return (
    <nav className="mobile-dock" aria-label="Mobile navigation">
      <TabBar items={dockItems} value={selected} onValueChange={onValueChange} />
    </nav>
  );
}

export function App() {
  const [tasks, setTasks] = useState<Task[]>(readTasks);
  const [activeNav, setActiveNav] = useState("Kanban");
  const [profile, setProfile] = useState(readProfile);
  const [profileNotice, setProfileNotice] = useState("");
  const [theme, setTheme] = useState<"system" | "light" | "dark">(readTheme);
  const [notificationsEnabled, setNotificationsEnabled] = useState(() => localStorage.getItem("kanban-notifications") !== "false");
  const [messages, setMessages] = useState(initialMessages);
  const [view, setView] = useState("Board");
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");
  const [areaFilter, setAreaFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<ColumnId | "all">("all");
  const [dragged, setDragged] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<ColumnId | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newColumn, setNewColumn] = useState<ColumnId>("todo");
  const [newAssignee, setNewAssignee] = useState("You");
  const [newArea, setNewArea] = useState("Product");
  useEffect(() => {
    document.title = `Orbit — ${activeNav}`;
  }, [activeNav]);

  useEffect(() => {
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applySystemTheme = () => {
      if (theme === "system") {
        delete document.documentElement.dataset.theme;
      } else {
        document.documentElement.dataset.theme = theme;
      }
    };
    applySystemTheme();
    scheme.addEventListener("change", applySystemTheme);
    return () => scheme.removeEventListener("change", applySystemTheme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("kanban-theme", theme);
    localStorage.setItem("kanban-notifications", String(notificationsEnabled));
  }, [theme, notificationsEnabled]);

  const filteredTasks = useMemo(() => {
    const term = query.trim().toLowerCase();
    return tasks.filter((task) =>
      (priorityFilter === "all" || task.priority === priorityFilter) &&
      (assigneeFilter === "all" || task.assignee === assigneeFilter) &&
      (areaFilter === "all" || task.tags.includes(areaFilter)) &&
      (statusFilter === "all" || task.column === statusFilter) &&
      (!term || `${task.title} ${task.id} ${task.tags.join(" ")} ${task.project}`.toLowerCase().includes(term))
    );
  }, [tasks, query, priorityFilter, assigneeFilter, areaFilter, statusFilter]);
  const currentProject = activeNav === "Kanban" ? "Website redesign" : projects.find((project) => project === activeNav) ?? "Website redesign";
  const projectTasks = filteredTasks.filter((task) => task.project === currentProject);
  const myTasks = tasks.filter((task) => task.assignee === "You");
  const unreadCount = messages.filter((message) => !message.read).length;
  const profileInitials = profile.name.split(/\s+/).map((part) => part[0] ?? "").join("").slice(0, 2).toUpperCase();
  const projectPage = ["Kanban", "Website redesign", "Mobile app", "Brand system"].includes(activeNav);
  const projectTitle = currentProject;

  const markMessageRead = (id: string) => {
    setMessages((current) => current.map((message) => message.id === id ? { ...message, read: true } : message));
  };

  const createTask = () => {
    const title = newTitle.trim();
    if (!title) return;
    setTasks((current) => [
      ...current,
      {
        id: `KAN-${127 + current.length}`,
        title,
        project: currentProject,
        column: newColumn,
        priority: "medium",
        tags: [newArea],
        assignee: newAssignee,
        due: "Dec 28",
        progress: 0,
        comments: 0,
      },
    ]);
    setNewTitle("");
    setNewAssignee("You");
    setNewArea("Product");
    setDialogOpen(false);
  };

  const moveTask = (taskId: string, column: ColumnId) => {
    setTasks((current) => current.map((task) => task.id === taskId ? {
      ...task,
      column,
      progress: column === "done" ? 100 : column === "review" ? 85 : task.progress,
    } : task));
  };

  const assignTask = (taskId: string, assignee: string) => {
    setTasks((current) => current.map((task) => task.id === taskId ? { ...task, assignee } : task));
  };

  const resetFilters = () => {
    setQuery("");
    setPriorityFilter("all");
    setAssigneeFilter("all");
    setAreaFilter("all");
    setStatusFilter("all");
  };
  const changeProject = (project: string) => {
    setActiveNav(project);
    resetFilters();
  };
  const activeFilterCount = [
    priorityFilter !== "all",
    assigneeFilter !== "all",
    areaFilter !== "all",
    statusFilter !== "all",
  ].filter(Boolean).length;

  const navItems = [
    { label: "Overview", icon: "grid" },
    { label: "My tasks", icon: "check", badge: String(myTasks.length) },
    { label: "Inbox", icon: "inbox", badge: notificationsEnabled && unreadCount ? String(unreadCount) : undefined },
  ];
  const workspaceItems = [
    { label: "Projects", icon: "folder" },
    { label: "Kanban", icon: "kanban" },
    { label: "Team", icon: "users" },
    { label: "Calendar", icon: "calendar" },
    { label: "Reports", icon: "chart" },
  ];

  return (
    <SidebarProvider className="kanban-app" data-glisse-backdrop="" breakpoint={760} shortcut={false}>
      <Sidebar aria-label="Orbit workspace" value={activeNav} onValueChange={setActiveNav}>
        <SidebarHeader>
          <div className="workspace-switcher">
            <div className="workspace-mark">O</div>
            <div>
              <strong>Orbit Studio</strong>
              <span>Workspace</span>
            </div>
            <Icon name="dots" size={16} />
          </div>
          <SidebarTrigger />
        </SidebarHeader>
        <ScrollArea bar={122} className="kanban-sidebar-scroll">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton value={item.label}>
                        <Icon name={item.icon} />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                      {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup collapsible>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {workspaceItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton value={item.label}>
                        <Icon name={item.icon} />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup collapsible>
              <SidebarGroupLabel>Favorites</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton value="Website redesign">
                      <span className="project-dot project-purple" />
                      <span>Website redesign</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton value="Mobile app">
                      <span className="project-dot project-coral" />
                      <span>Mobile app</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton value="Brand system">
                      <span className="project-dot project-green" />
                      <span>Brand system</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </ScrollArea>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" value="Profile">
                  <Avatar initials={profileInitials} color="var(--lg-foreground)" className="avatar-dark" />
                <span className="profile-label">
                    <strong>{profile.name}</strong>
                    <small>{profile.email}</small>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton value="Settings">
                  <Icon name="settings" />
                  <span>Configuración</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="kanban-main">
        <Toolbar
          aria-label="Project"
          className="kanban-toolbar"
          items={[
            <ToolbarTitle
              key="title"
              title={
                <span className="breadcrumb">
                <span>Projects</span><b>/</b><strong>{projectTitle}</strong>
                </span>
              }
            />,
            "spacer",
            [
              { label: "Notificaciones", icon: <span className="notification-icon"><Icon name="bell" />{notificationsEnabled && unreadCount > 0 && <i />}</span>, onSelect: () => setActiveNav("Inbox") },
              { label: "Configuración", icon: <Icon name="settings" />, onSelect: () => setActiveNav("Settings") },
              { label: "Ver perfil", icon: <Icon name="user" />, onSelect: () => setActiveNav("Profile") },
            ],
          ]}
        />

        <main className="project-content">
          {!projectPage && activeNav === "Overview" && (
            <section className="app-page">
              <header className="page-heading">
                <div><h1>Overview</h1><p>Resumen de actividad de tu espacio de trabajo.</p></div>
                <Button variant="filled" icon={<Icon name="plus" />} onClick={() => { setNewColumn("todo"); setDialogOpen(true); }}>Nueva tarea</Button>
              </header>
              <div className="stat-grid">
                <Glass className="stat-card"><span>Tareas activas</span><strong>{tasks.filter((task) => task.column !== "done").length}</strong><small>En todos los estados</small></Glass>
                <Glass className="stat-card"><span>En progreso</span><strong>{tasks.filter((task) => task.column === "progress").length}</strong><small>Trabajo en curso</small></Glass>
                <Glass className="stat-card"><span>Para revisar</span><strong>{tasks.filter((task) => task.column === "review").length}</strong><small>Esperando revisión</small></Glass>
                <Glass className="stat-card"><span>Completadas</span><strong>{tasks.filter((task) => task.column === "done").length}</strong><small>En este proyecto</small></Glass>
              </div>
              <Glass className="page-panel" variant="regular">
                <header className="panel-heading"><div><h2>Actividad reciente</h2><p>Últimas tareas del proyecto Website redesign.</p></div><Button onClick={() => setActiveNav("Kanban")}>Ver tablero</Button></header>
                {tasks.slice(0, 5).map((task) => (
                  <Button variant="glass" className="activity-row" key={task.id} onClick={() => setActiveNav("Kanban")}>
                    <span className={`priority priority-${task.priority}`} /><strong>{task.title}</strong><span>{task.id}</span><small>{columns.find((column) => column.id === task.column)?.title}</small>
                  </Button>
                ))}
              </Glass>
            </section>
          )}
          {!projectPage && activeNav === "My tasks" && (
            <section className="app-page">
              <header className="page-heading"><div><h1>Mis tareas</h1><p>Tareas que has creado y tienes asignadas.</p></div><Button variant="filled" icon={<Icon name="plus" />} onClick={() => { setNewColumn("todo"); setDialogOpen(true); }}>Nueva tarea</Button></header>
              <TaskList tasks={myTasks} onOpenBoard={() => setActiveNav("Kanban")} />
              {myTasks.length === 0 && <div className="empty-state"><Icon name="check" size={30} /><h2>Aún no tienes tareas</h2><p>Crea una tarea nueva para verla aquí.</p></div>}
            </section>
          )}
          {!projectPage && activeNav === "Inbox" && (
            <section className="app-page">
              <header className="page-heading"><div><h1>Inbox</h1><p>{unreadCount ? `${unreadCount} notificaciones sin leer` : "Estás al día."}</p></div><Button onClick={() => setMessages((current) => current.map((message) => ({ ...message, read: true })))}>Marcar todo como leído</Button></header>
              <Glass className="page-panel message-list" variant="regular">
                {messages.map((message) => (
                  <Button variant="glass" className={`message-row ${message.read ? "is-read" : ""}`} key={message.id} onClick={() => markMessageRead(message.id)}>
                    <span className="message-dot" aria-hidden="true" /><span><strong>{message.title}</strong><small>{message.detail}</small></span><small>{message.read ? "Leído" : "Marcar leído"}</small>
                  </Button>
                ))}
              </Glass>
            </section>
          )}
          {!projectPage && activeNav === "Reports" && (
            <section className="app-page">
              <header className="page-heading"><div><h1>Reports</h1><p>Progreso actual del proyecto Website redesign.</p></div></header>
              <div className="stat-grid">
                <Glass className="stat-card"><span>Total de tareas</span><strong>{tasks.length}</strong><small>Registradas en el tablero</small></Glass>
                <Glass className="stat-card"><span>Completadas</span><strong>{tasks.filter((task) => task.column === "done").length}</strong><small>{tasks.length ? Math.round((tasks.filter((task) => task.column === "done").length / tasks.length) * 100) : 0}% del total</small></Glass>
                <Glass className="stat-card"><span>Alta prioridad</span><strong>{tasks.filter((task) => task.priority === "high" && task.column !== "done").length}</strong><small>Pendientes de resolver</small></Glass>
              </div>
              <Glass className="page-panel report-panel"><h2>Tareas por estado</h2>
                {columns.map((column) => {
                  const count = tasks.filter((task) => task.column === column.id).length;
                  return <div className="report-row" key={column.id}><span>{column.title}</span><Progress aria-label={`${column.title}: ${count} tareas`} value={count} max={tasks.length || 1} /><strong>{count}</strong></div>;
                })}
              </Glass>
            </section>
          )}
          {!projectPage && activeNav === "Settings" && (
            <section className="app-page">
              <header className="page-heading"><div><h1>Configuración</h1><p>Personaliza tu experiencia en Orbit.</p></div></header>
              <Glass className="page-panel settings-panel">
                <div className="setting-row">
                  <span><strong>Apariencia</strong><small>Elige cómo se muestra la aplicación.</small></span>
                  <Combobox
                    aria-label="Apariencia"
                    size="md"
                    value={theme}
                    onValueChange={(value) => {
                      if (value === "system" || value === "light" || value === "dark") setTheme(value);
                    }}
                    items={[
                      { value: "system", label: "Como el sistema" },
                      { value: "light", label: "Claro" },
                      { value: "dark", label: "Oscuro" },
                    ]}
                    style={{ maxWidth: 190 }}
                  />
                </div>
                <div className="setting-row">
                  <span><strong>Notificaciones</strong><small>Mostrar alertas de actividad en la bandeja.</small></span>
                  <Switch aria-label="Notificaciones" checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
                </div>
              </Glass>
            </section>
          )}
          {!projectPage && activeNav === "Profile" && (
            <section className="app-page">
              <header className="page-heading"><div><h1>Mi perfil</h1><p>Administra la información de tu cuenta.</p></div><Button variant="filled" onClick={() => {
                try {
                  localStorage.setItem("kanban-profile", JSON.stringify(profile));
                  setProfileNotice("Cambios guardados.");
                } catch (error) {
                  console.error("No se pudo guardar el perfil.", error);
                  setProfileNotice("No se pudieron guardar los cambios.");
                }
              }}>Guardar cambios</Button></header>
              <Glass className="page-panel profile-panel">
                <Avatar initials={profileInitials} color="var(--lg-foreground)" className="avatar-dark profile-avatar" />
                <label className="dialog-field"><span>Nombre</span><Input value={profile.name} onValueChange={(name) => { setProfile({ ...profile, name }); setProfileNotice(""); }} /></label>
                <label className="dialog-field"><span>Correo electrónico</span><Input type="email" value={profile.email} onValueChange={(email) => { setProfile({ ...profile, email }); setProfileNotice(""); }} /></label>
                {profileNotice && <p className="form-notice" role="status">{profileNotice}</p>}
              </Glass>
            </section>
          )}
          {!projectPage && activeNav === "Projects" && (
            <section className="app-page"><header className="page-heading"><div><h1>Proyectos</h1><p>Tableros separados para cada proyecto.</p></div></header><div className="project-grid">{projects.map((project, index) => <Glass interactive className="project-tile" role="button" tabIndex={0} key={project} onClick={() => setActiveNav(project)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setActiveNav(project); }}><span className={`project-dot ${["project-purple", "project-coral", "project-green"][index]}`} /><strong>{project}</strong><small>{tasks.filter((task) => task.project === project).length} tareas</small></Glass>)}</div></section>
          )}
          {!projectPage && activeNav === "Team" && (
            <section className="app-page"><header className="page-heading"><div><h1>Equipo</h1><p>Personas colaborando en este espacio.</p></div></header><Glass className="page-panel team-list">{assignees.map((assignee) => <div className="team-row" key={assignee.value}><Avatar initials={assignee.initials} /><strong>{assignee.value === "You" ? profile.name : assignee.label}</strong><small>{assignee.value === "You" ? "Tú" : "Miembro del equipo"}</small></div>)}</Glass></section>
          )}
          {!projectPage && activeNav === "Calendar" && (
            <section className="app-page"><header className="page-heading"><div><h1>Calendario</h1><p>Fechas de entrega de tus tareas.</p></div></header><TaskList tasks={tasks.filter((task) => task.column !== "done")} onOpenBoard={() => setActiveNav("Kanban")} /></section>
          )}
          {projectPage && <>
          <div className="board-controls">
            <div className="board-primary-controls">
              <Combobox
                className="project-picker"
                aria-label="Proyecto"
                size="md"
                value={currentProject}
                onValueChange={(project) => {
                  if (project) changeProject(project);
                }}
                items={projects.map((project) => ({ value: project, label: project }))}
              />
              <SegmentedControl
                aria-label="Project view"
                size="md"
                value={view}
                onValueChange={setView}
                items={[
                  { value: "Board", label: "Board" },
                  { value: "List", label: "List" },
                ]}
              />
              <div className="control-spacer" />
              <div className="board-search-row">
                <SearchField
                  aria-label="Search tasks"
                  placeholder="Buscar tareas"
                  size="md"
                  value={query}
                  onValueChange={setQuery}
                />
                <Button
                  icon={<Icon name="plus" />}
                  variant="filled"
                  size="md"
                  aria-label="Nueva tarea"
                  onClick={() => { setNewColumn("todo"); setDialogOpen(true); }}
                />
              </div>
            </div>
            <div className="board-filters" aria-label="Filtros de tareas">
              <Combobox
                className="filter-combobox filter-priority"
                aria-label="Filtrar por prioridad"
                size="sm"
                value={priorityFilter}
                onValueChange={(value) => setPriorityFilter((value ?? "all") as Priority | "all")}
                items={[
                  { value: "all", label: "Todas las prioridades" },
                  { value: "high", label: "Alta prioridad" },
                  { value: "medium", label: "Prioridad media" },
                  { value: "low", label: "Prioridad baja" },
                ]}
              />
              <Combobox
                className="filter-combobox filter-status"
                aria-label="Filtrar por estado"
                size="sm"
                value={statusFilter}
                onValueChange={(value) => setStatusFilter((value ?? "all") as ColumnId | "all")}
                items={[
                  { value: "all", label: "Todos los estados" },
                  ...columns.map((column) => ({ value: column.id, label: column.title })),
                ]}
              />
              <Combobox
                className="filter-combobox filter-assignee"
                aria-label="Filtrar por responsable"
                size="sm"
                value={assigneeFilter}
                onValueChange={(value) => setAssigneeFilter(value ?? "all")}
                items={[
                  { value: "all", label: "Todos los responsables" },
                  ...assignees.map((assignee) => ({ value: assignee.value, label: assignee.value === "You" ? "Asignada a mí" : assignee.label })),
                ]}
              />
              <Combobox
                className="filter-combobox filter-area"
                aria-label="Filtrar por área"
                size="sm"
                value={areaFilter}
                onValueChange={(value) => setAreaFilter(value ?? "all")}
                items={[
                  { value: "all", label: "Todas las áreas" },
                  ...Array.from(new Set(tasks.filter((task) => task.project === currentProject).flatMap((task) => task.tags))).sort().map((tag) => ({ value: tag, label: tag })),
                ]}
              />
              {activeFilterCount > 0 && (
                <Button size="sm" onClick={resetFilters}>Limpiar filtros · {activeFilterCount}</Button>
              )}
              <span className="filter-result-count">{projectTasks.length} tareas</span>
            </div>
          </div>

          {view === "Board" ? (
            <div className="board-scroll">
              <div className="kanban-board">
                {columns.map((column) => {
                  const columnTasks = projectTasks.filter((task) => task.column === column.id);
                  return (
                    <section
                      className={`kanban-column ${dragOverColumn === column.id ? "is-drag-over" : ""}`}
                      key={column.id}
                      onDragOver={(event) => {
                        event.preventDefault();
                        event.dataTransfer.dropEffect = "move";
                        if (dragged) setDragOverColumn(column.id);
                      }}
                      onDragLeave={(event) => {
                        const nextTarget = event.relatedTarget as Node | null;
                        if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
                          setDragOverColumn((current) => current === column.id ? null : current);
                        }
                      }}
                      onDrop={(event) => {
                        event.preventDefault();
                        if (dragged) moveTask(dragged, column.id);
                        setDragged(null);
                        setDragOverColumn(null);
                      }}
                    >
                      <header>
                        <div><span className="column-dot" style={{ background: column.dot }} /><strong>{column.title}</strong><small>{columnTasks.length}</small></div>
                        <Button
                          aria-label={`Add task to ${column.title}`}
                          icon={<Icon name="plus" size={16} />}
                          size="sm"
                          onClick={() => { setNewColumn(column.id); setDialogOpen(true); }}
                        />
                      </header>
                      <div className="task-stack">
                        {dragged && dragOverColumn === column.id && (
                          <div className="drop-indicator" aria-hidden="true" />
                        )}
                        {columnTasks.map((task) => (
                          <Glass
                            interactive
                            className={`task-card ${dragged === task.id ? "is-dragging" : ""}`}
                            key={task.id}
                            role="article"
                            aria-label={task.title}
                            draggable
                            onDragStart={(event) => {
                              event.dataTransfer.effectAllowed = "move";
                              event.dataTransfer.setData("text/plain", task.id);
                              setDragged(task.id);
                            }}
                            onDragEnd={() => {
                              setDragged(null);
                              setDragOverColumn(null);
                            }}
                          >
                            <div className="task-card-top">
                              <span className={`priority priority-${task.priority}`} />
                              <Menu
                                aria-label={`Opciones de ${task.title}`}
                                className="task-card-menu"
                                items={[
                                  ...columns.map((column) => ({
                                    label: column.title,
                                    disabled: task.column === column.id,
                                    onSelect: () => moveTask(task.id, column.id),
                                  })),
                                  "separator",
                                  ...assignees.map((assignee) => ({
                                    label: `Asignar a ${assignee.label}`,
                                    disabled: task.assignee === assignee.value,
                                    onSelect: () => assignTask(task.id, assignee.value),
                                  })),
                                  "separator",
                                  {
                                    label: "Eliminar tarea",
                                    destructive: true,
                                    onSelect: () => setTasks((current) => current.filter((item) => item.id !== task.id)),
                                  },
                                ]}
                              />
                            </div>
                            <h3>{task.title}</h3>
                            <div className="tag-row">
                              {task.tags.map((tag) => <span key={tag}>{tag}</span>)}
                            </div>
                            {task.progress > 0 && task.column !== "done" && (
                              <div className="card-progress">
                                <Progress value={task.progress} max={100} />
                                <small>{task.progress}%</small>
                              </div>
                            )}
                            <div className="task-meta">
                              <span className={`due ${task.due === "Today" ? "due-now" : ""}`}><Icon name="clock" size={14} />{task.due}</span>
                              <div>
                                {task.comments > 0 && <span className="comment-count"><Icon name="comment" size={14} />{task.comments}</span>}
                                <Avatar initials={task.assignee} />
                              </div>
                            </div>
                          </Glass>
                        ))}
                        {columnTasks.length === 0 && <Button className="empty-column" size="lg" icon={<Icon name="plus" size={16} />} onClick={() => { setNewColumn(column.id); setDialogOpen(true); }}>Add task</Button>}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="task-list">
              {projectTasks.map((task) => (
                <article key={task.id}>
                  <span className={`list-priority priority priority-${task.priority}`} />
                  <strong className="list-title">{task.title}</strong>
                  <span className="list-id">{task.id}</span>
                  <span className="list-status">{columns.find((column) => column.id === task.column)?.title}</span>
                  <Avatar
                    className="list-assignee"
                    initials={task.assignee}
                  />
                  <span className={`list-due ${task.due === "Today" ? "due-now" : ""}`}>{task.due}</span>
                </article>
              ))}
            </div>
          )}
          </>}
        </main>
        <MobileDock value={activeNav} onValueChange={setActiveNav} />
      </SidebarInset>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Crear tarea"
        description={`Añade una tarea a ${currentProject}.`}
        actions={
          <>
            <Button onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button variant="filled" onClick={createTask}>Crear tarea</Button>
          </>
        }
      >
        <label className="dialog-field">
          <span>Título</span>
          <Input
            aria-label="Título de la tarea"
            placeholder="¿Qué hay que hacer?"
            value={newTitle}
            onValueChange={setNewTitle}
            onKeyDown={(event) => {
              if (event.key === "Enter") createTask();
            }}
          />
        </label>
        <label className="dialog-field">
          <span>Estado</span>
          <Combobox
            aria-label="Estado"
            items={columns.map((column) => ({ value: column.id, label: column.title }))}
            value={newColumn}
            onValueChange={(value) => {
              const column = columns.find((item) => item.id === value);
              if (column) setNewColumn(column.id);
            }}
            style={{ maxWidth: "none" }}
          />
        </label>
        <label className="dialog-field">
          <span>Responsable</span>
          <Combobox
            aria-label="Responsable"
            size="md"
            value={newAssignee}
            onValueChange={(value) => setNewAssignee(value ?? "You")}
            items={assignees.map((assignee) => ({ value: assignee.value, label: assignee.label }))}
            style={{ maxWidth: "none" }}
          />
        </label>
        <label className="dialog-field">
          <span>Área</span>
          <Combobox
            aria-label="Área"
            size="md"
            value={newArea}
            onValueChange={(value) => setNewArea(value ?? "Product")}
            items={Array.from(new Set(["Product", ...tasks.flatMap((task) => task.tags)])).sort().map((tag) => ({ value: tag, label: tag }))}
            style={{ maxWidth: "none" }}
          />
        </label>
      </Dialog>
    </SidebarProvider>
  );
}
