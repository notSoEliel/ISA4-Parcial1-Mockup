import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bell,
  Building,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  Clock3,
  CreditCard,
  Database,
  FileCheck2,
  FilePlus2,
  FileDigit,
  FileText,
  Fingerprint,
  Gauge,
  History,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  LogIn,
  Mail,
  Menu,
  MapPin,
  PieChart,
  Phone,
  Plus,
  Scale,
  Search,
  Signature,
  ShieldCheck,
  ShieldAlert,
  SlidersHorizontal,
  UploadCloud,
  UserCog,
  UserPlus,
  UserRound,
  UsersRound,
  XCircle,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Cumplimiento", icon: LayoutDashboard },
  { id: "clientes", label: "Clientes", icon: Building2 },
  { id: "beneficiarios", label: "Beneficiario final", icon: UsersRound },
  { id: "documentos", label: "Gestión documental", icon: FileText },
  { id: "kyc", label: "KYC / KYD", icon: Fingerprint },
  { id: "alertas", label: "Alertas", icon: ShieldAlert },
  { id: "auditoria", label: "Auditoría", icon: History },
  { id: "roles", label: "Roles y permisos", icon: KeyRound },
];

const clients = [
  {
    name: "Isthmus Holdings S.A.",
    ruc: "155681279-2-2024 DV 34",
    status: "Conforme",
    risk: "Bajo",
    updated: "12 may. 2026",
    officer: "Elena Castro",
    segment: "Sociedad anónima",
  },
  {
    name: "Canal Trust Services Inc.",
    ruc: "967234-1-596118 DV 77",
    status: "Revisión",
    risk: "Medio",
    updated: "10 may. 2026",
    officer: "Ricardo Lee",
    segment: "Fundación privada",
  },
  {
    name: "Pacific Nominees Corp.",
    ruc: "817901-1-504922 DV 12",
    status: "Pendiente",
    risk: "Alto",
    updated: "08 may. 2026",
    officer: "Ana Méndez",
    segment: "Holding regional",
  },
  {
    name: "Darién Capital Group",
    ruc: "2401552-1-833111 DV 05",
    status: "Riesgo alto",
    risk: "Crítico",
    updated: "05 may. 2026",
    officer: "Luis Herrera",
    segment: "Inversión privada",
  },
  {
    name: "Balboa Maritime Assets",
    ruc: "1187710-1-733019 DV 26",
    status: "Conforme",
    risk: "Bajo",
    updated: "02 may. 2026",
    officer: "Carolina Vega",
    segment: "Servicios marítimos",
  },
];

const beneficialOwners = [
  {
    name: "Alejandro Duarte",
    nationality: "Panameña",
    share: "42%",
    client: "Isthmus Holdings S.A.",
    validation: "Validado",
    source: "Declaración jurada",
  },
  {
    name: "Sofía Martínez",
    nationality: "Colombiana",
    share: "28%",
    client: "Canal Trust Services Inc.",
    validation: "En verificación",
    source: "Registro corporativo",
  },
  {
    name: "James Whitaker",
    nationality: "Británica",
    share: "35%",
    client: "Pacific Nominees Corp.",
    validation: "Pendiente",
    source: "Pasaporte y acta",
  },
  {
    name: "Camila Ríos",
    nationality: "Costarricense",
    share: "18%",
    client: "Darién Capital Group",
    validation: "Observado",
    source: "Estructura indirecta",
  },
];

const documents = [
  {
    name: "Debida diligencia del cliente",
    client: "Pacific Nominees Corp.",
    status: "Vencido",
    due: "30 abr. 2026",
    owner: "Ana Méndez",
  },
  {
    name: "Registro de beneficiario final",
    client: "Darién Capital Group",
    status: "Rechazado",
    due: "06 may. 2026",
    owner: "Luis Herrera",
  },
  {
    name: "Declaración de actividad económica",
    client: "Canal Trust Services Inc.",
    status: "Pendiente",
    due: "18 may. 2026",
    owner: "Ricardo Lee",
  },
  {
    name: "Acta de junta directiva",
    client: "Isthmus Holdings S.A.",
    status: "Aprobado",
    due: "14 jun. 2026",
    owner: "Elena Castro",
  },
];

const auditEvents = [
  {
    user: "Elena Castro",
    action: "aprobó expediente documental",
    module: "Gestión documental",
    date: "13 may. 2026, 09:42",
    severity: "Normal",
  },
  {
    user: "Sistema de control",
    action: "marcó documento como vencido",
    module: "Alertas regulatorias",
    date: "13 may. 2026, 08:10",
    severity: "Advertencia",
  },
  {
    user: "Luis Herrera",
    action: "actualizó matriz de riesgo",
    module: "Beneficiario final",
    date: "12 may. 2026, 16:24",
    severity: "Crítico",
  },
  {
    user: "Ana Méndez",
    action: "solicitó subsanación de KYC",
    module: "KYC / KYD",
    date: "12 may. 2026, 11:03",
    severity: "Advertencia",
  },
];

const alerts = [
  {
    title: "Documentos vencidos en expediente",
    detail: "Tres clientes tienen documentos obligatorios fuera del plazo interno de revisión.",
    priority: "Alta",
    area: "Control documental",
  },
  {
    title: "Información de beneficiario final incompleta",
    detail: "Falta evidencia de participación indirecta para una estructura accionaria.",
    priority: "Alta",
    area: "Ley 254 de 2021",
  },
  {
    title: "Revisión anual próxima a vencer",
    detail: "Cinco sociedades requieren actualización de debida diligencia este mes.",
    priority: "Media",
    area: "KYC / KYD",
  },
  {
    title: "Actualización normativa pendiente",
    detail: "Circular interna requiere confirmación de lectura por el equipo corporativo.",
    priority: "Baja",
    area: "Gobierno interno",
  },
];

const kycChecks = [
  ["Identificación verificada", "96%", "Conforme"],
  ["Perfil transaccional documentado", "82%", "Revisión"],
  ["Origen de fondos sustentado", "74%", "Pendiente"],
  ["Evaluación PEP y sanciones", "91%", "Conforme"],
];

const roleRows = [
  ["Socio responsable", "Aprobación final", "4 usuarios", "Activo"],
  ["Oficial de cumplimiento", "Revisión y alertas", "7 usuarios", "Activo"],
  ["Analista corporativo", "Carga documental", "12 usuarios", "Activo"],
  ["Consulta académica", "Solo lectura", "3 usuarios", "Limitado"],
];

const badgeStyles = {
  Conforme: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Aprobado: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Validado: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Activo: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Normal: "border-slate-200 bg-slate-50 text-slate-700",
  Revisión: "border-cyan-200 bg-cyan-50 text-cyan-700",
  "En verificación": "border-cyan-200 bg-cyan-50 text-cyan-700",
  Pendiente: "border-amber-200 bg-amber-50 text-amber-700",
  Media: "border-amber-200 bg-amber-50 text-amber-700",
  Advertencia: "border-amber-200 bg-amber-50 text-amber-700",
  Limitado: "border-amber-200 bg-amber-50 text-amber-700",
  Vencido: "border-rose-200 bg-rose-50 text-rose-700",
  Rechazado: "border-rose-200 bg-rose-50 text-rose-700",
  Observado: "border-rose-200 bg-rose-50 text-rose-700",
  "Riesgo alto": "border-rose-200 bg-rose-50 text-rose-700",
  Alta: "border-rose-200 bg-rose-50 text-rose-700",
  Crítico: "border-rose-200 bg-rose-50 text-rose-700",
  Bajo: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Medio: "border-amber-200 bg-amber-50 text-amber-700",
  Alto: "border-rose-200 bg-rose-50 text-rose-700",
};

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!authenticated) {
    return <LoginScreen onEnter={() => setAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-base-950 text-slate-900">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <MobileSidebar
        activeView={activeView}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={(view) => {
          setActiveView(view);
          setMobileMenuOpen(false);
        }}
      />
      <div className="min-h-screen lg:pl-72">
        <Header activeView={activeView} onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="px-4 pb-8 pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-7">
          <ViewRenderer activeView={activeView} />
        </main>
        <AppFooter />
      </div>
    </div>
  );
}

function LoginScreen({ onEnter }) {
  return (
    <main className="min-h-screen bg-base-950 text-slate-900">
      <div className="grid min-h-screen grid-cols-1 bg-base-950 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex flex-col justify-between gap-10 border-b border-base-700 bg-white px-5 py-8 sm:px-8 lg:border-b-0 lg:border-r lg:px-12 lg:py-10">
          <BrandBlock />
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700">
              <ShieldCheck size={16} />
              Prototipo académico frontend
            </div>
            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-normal text-slate-950 sm:text-5xl">
              LexRegistro 254
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
              Plataforma interna de Valdés, Rivera & Asociados para visualizar
              expedientes de clientes, beneficiarios finales, documentos y
              trazabilidad regulatoria bajo la Ley 254 de 2021 de Panamá.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
            <TrustMetric label="Expedientes mock" value="128" />
            <TrustMetric label="Eventos auditados" value="2,431" />
            <TrustMetric label="Riesgo crítico" value="4%" />
          </div>
        </section>

        <section className="flex items-center justify-center bg-[linear-gradient(180deg,#FFFFFF,#F8FAFC)] px-5 py-8 sm:px-8 lg:px-10">
          <div className="w-full max-w-md rounded-lg border border-base-700 bg-white p-5 shadow-glow sm:p-8">
            <div className="mb-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-200 bg-cyan-50 text-cyan-700">
                <LockKeyhole size={24} />
              </div>
              <h2 className="text-2xl font-semibold text-slate-950">Acceso interno</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Vista no funcional para representar autenticación corporativa y
                control de acceso.
              </p>
            </div>
            <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
              <Field label="Correo corporativo" value="cumplimiento@firma.com.pa" />
              <Field label="Contraseña" value="••••••••••••" type="password" />
              <button
                className="flex w-full items-center justify-center gap-2 rounded-md bg-cyan-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-cyan-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/35"
                onClick={onEnter}
                type="button"
              >
                <LogIn size={18} />
                Entrar a la vista académica
              </button>
            </form>
            <div className="mt-6 rounded-md border border-base-700 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
              No realiza autenticación real, no consulta servicios externos y no
              almacena información.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Field({ label, value, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      <input
        className="w-full rounded-md border border-base-700 bg-white px-3 py-3 text-sm text-slate-900 transition-colors placeholder:text-slate-500 focus:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
        readOnly
        type={type}
        value={value}
      />
    </label>
  );
}

function BrandBlock() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-200 bg-cyan-50 text-cyan-700">
        <ShieldCheck size={23} />
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
          LexRegistro 254
        </p>
        <p className="text-xs text-slate-600">Valdés, Rivera & Asociados</p>
      </div>
    </div>
  );
}

function TrustMetric({ label, value }) {
  return (
    <div className="rounded-lg border border-base-700 bg-white p-4 shadow-soft">
      <p className="text-2xl font-semibold text-slate-950">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-600">
        {label}
      </p>
    </div>
  );
}

function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-72 flex-col border-r border-base-700 bg-white lg:flex">
      <div className="border-b border-base-700 px-6 py-5">
        <BrandBlock />
      </div>
      <nav className="flex-1 space-y-1 px-4 py-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25 ${
                active
                  ? "bg-cyan-50 text-cyan-800 ring-1 ring-cyan-200"
                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
              }`}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              type="button"
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="border-t border-base-700 p-4">
        <div className="rounded-lg border border-base-700 bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-950">Ley 254 de 2021</p>
          <p className="mt-2 text-xs leading-5 text-slate-700">
            Seguimiento visual de obligaciones del agente residente y registros
            de control.
          </p>
        </div>
      </div>
    </aside>
  );
}

function MobileSidebar({ activeView, isOpen, onClose, onNavigate }) {
  return (
    <div className={`fixed inset-0 z-40 lg:hidden ${isOpen ? "" : "pointer-events-none"}`}>
      <button
        aria-label="Cerrar menú"
        className={`absolute inset-0 bg-slate-950/30 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
        type="button"
      />
      <div
        className={`absolute inset-y-0 left-0 flex w-80 max-w-[86vw] flex-col border-r border-base-700 bg-white shadow-glow transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-base-700 px-5 py-4">
          <BrandBlock />
          <button
            aria-label="Cerrar menú"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-base-700 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
            onClick={onClose}
            type="button"
          >
            <XCircle size={18} />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25 ${
                  active
                    ? "bg-cyan-50 text-cyan-800 ring-1 ring-cyan-200"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                }`}
                key={item.id}
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="border-t border-base-700 p-4">
          <div className="rounded-lg border border-base-700 bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-950">Navegación completa</p>
            <p className="mt-2 text-xs leading-5 text-slate-700">
              Todos los módulos están disponibles desde este panel lateral.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ activeView, onMenuClick }) {
  const title = navItems.find((item) => item.id === activeView)?.label ?? "Panel";
  return (
    <header className="sticky top-0 z-20 border-b border-base-700 bg-white/92 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <button
            aria-label="Abrir menú"
            className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-base-700 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25 lg:hidden"
            onClick={onMenuClick}
            type="button"
          >
            <Menu size={19} />
          </button>
          <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-slate-600">
            <span className="truncate">Valdés, Rivera & Asociados</span>
            <ChevronRight size={14} />
            <span className="truncate">{title}</span>
          </div>
          <h1 className="mt-1 truncate text-xl font-semibold text-slate-950 sm:text-2xl">{title}</h1>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 xl:flex-1 xl:justify-end xl:gap-3">
          <div className="relative order-last w-full sm:order-none sm:min-w-64 sm:flex-1 xl:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-700/70" size={17} />
            <input
              className="w-full rounded-md border border-base-700 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-500 focus:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
              placeholder="Buscar cliente, RUC, documento o evento"
              readOnly
            />
          </div>
          <IconButton label="Filtros">
            <SlidersHorizontal size={18} />
          </IconButton>
          <IconButton label="Notificaciones">
            <Bell size={18} />
          </IconButton>
          <div className="ml-auto flex items-center gap-3 rounded-md border border-base-700 bg-white px-3 py-2 shadow-soft sm:ml-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
              <UserRound size={16} />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-slate-950">María Valdés</p>
              <p className="text-xs text-slate-600">Oficial de cumplimiento</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function IconButton({ children, label }) {
  return (
    <button
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-md border border-base-700 bg-white text-slate-700 transition-colors hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
      title={label}
      type="button"
    >
      {children}
    </button>
  );
}

function ViewRenderer({ activeView }) {
  const views = {
    dashboard: <Dashboard />,
    clientes: <ClientManagement />,
    beneficiarios: <BeneficialOwnership />,
    documentos: <DocumentManagement />,
    kyc: <KycView />,
    alertas: <RegulatoryAlerts />,
    auditoria: <AuditTraceability />,
    roles: <RolesPermissions />,
  };

  return views[activeView] ?? views.dashboard;
}

function Dashboard() {
  return (
    <div className="space-y-7">
      <SectionIntro
        eyebrow="Monitoreo ejecutivo"
        title="Estado integral de cumplimiento"
        description="Indicadores mock para seguimiento de expedientes, alertas, documentos y revisiones regulatorias."
      />
      <ActionRow
        actions={[
          { label: "Nuevo expediente", icon: FilePlus2, variant: "primary" },
          { label: "Asignar revisión", icon: ClipboardCheck },
          { label: "Generar reporte", icon: FileText },
        ]}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard icon={Building2} label="Clientes activos" value="128" delta="+8 este mes" tone="cyan" />
        <MetricCard icon={FileCheck2} label="Documentos vencidos" value="17" delta="5 críticos" tone="red" />
        <MetricCard icon={AlertTriangle} label="Alertas activas" value="24" delta="9 de alta prioridad" tone="amber" />
        <MetricCard icon={ClipboardCheck} label="Revisiones pendientes" value="31" delta="12 KYC/KYD" tone="emerald" />
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_0.9fr]">
        <Card title="Actividad reciente" action="Ver bitácora">
          <AuditTable compact />
        </Card>
        <Card title="Alertas regulatorias">
          <div className="space-y-3">
            {alerts.slice(0, 3).map((alert) => (
              <AlertPanel key={alert.title} alert={alert} />
            ))}
          </div>
        </Card>
      </div>
      <Card title="Clientes de alto riesgo" action="Abrir matriz">
        <EnterpriseTable
          columns={["Cliente", "RUC", "Estado", "Riesgo", "Responsable", "Última actualización"]}
          rows={clients
            .filter((client) => ["Alto", "Crítico"].includes(client.risk))
            .map((client) => [
              client.name,
              client.ruc,
              <StatusBadge value={client.status} />,
              <RiskIndicator value={client.risk} />,
              client.officer,
              client.updated,
            ])}
        />
      </Card>
    </div>
  );
}

function ClientManagement() {
  return (
    <ScreenShell
      eyebrow="Expedientes corporativos"
      title="Gestión de clientes"
      description="Registro visual de sociedades, fundaciones y estructuras atendidas por la firma como agente residente."
    >
      <ActionRow
        actions={[
          { label: "Nuevo cliente", icon: UserPlus, variant: "primary" },
          { label: "Importar cartera", icon: UploadCloud },
          { label: "Asignar abogado", icon: UserCog },
          { label: "Crear revisión", icon: ClipboardCheck },
        ]}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <MetricCard icon={CheckCircle2} label="Expedientes conformes" value="84" delta="66% de la cartera" tone="emerald" />
        <MetricCard icon={Clock3} label="En revisión" value="27" delta="15 con vencimiento próximo" tone="amber" />
        <MetricCard icon={ShieldAlert} label="Alto riesgo" value="9" delta="requieren aprobación" tone="red" />
      </div>
      <Card title="Cartera de clientes" action="Exportar reporte">
        <EnterpriseTable
          columns={["Nombre", "RUC", "Tipo", "Estado", "Nivel de riesgo", "Responsable", "Última actualización"]}
          rows={clients.map((client) => [
            client.name,
            client.ruc,
            client.segment,
            <StatusBadge value={client.status} />,
            <RiskIndicator value={client.risk} />,
            client.officer,
            client.updated,
          ])}
        />
      </Card>
    </ScreenShell>
  );
}

function BeneficialOwnership() {
  const [formStep, setFormStep] = useState(1);

  return (
    <ScreenShell
      eyebrow="Control de estructuras"
      title="Beneficiario final"
      description="Módulo central para consultar beneficiarios registrados y revisar fichas prellenadas de personas naturales que poseen, controlan o ejercen influencia significativa sobre una persona jurídica."
    >
      <ActionRow
        actions={[
          { label: "Registrar beneficiario", icon: UserPlus, variant: "primary" },
          { label: "Solicitar declaración", icon: Signature },
          { label: "Vincular documento", icon: FilePlus2 },
          { label: "Asignar validación", icon: ClipboardCheck },
        ]}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <InfoPanel icon={Database} title="Registro consolidado" value="214 beneficiarios" />
        <InfoPanel icon={Gauge} title="Validación promedio" value="88% documentado" />
        <InfoPanel icon={CircleDollarSign} title="Participación indirecta" value="19 casos observados" />
      </div>
      <div className="rounded-lg border border-base-700 bg-white p-5 shadow-soft">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Vista principal del módulo
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-950">
              Matriz existente + ficha de revisión
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">
              La matriz de beneficiarios se conserva como consulta operativa. La
              ficha inferior representa un expediente ya cargado, mostrado en
              modo solo lectura para fines académicos.
            </p>
          </div>
          <StatusBadge value="Revisión" />
        </div>
      </div>
      <BeneficiaryFormPrototype formStep={formStep} onStepChange={setFormStep} />
      <Card title="Beneficiarios incompletos" action="Ver todos">
        <EnterpriseTable
          columns={["Beneficiario", "Cliente asociado", "Pendiente", "Avance", "Responsable", "Último movimiento"]}
          rows={[
            [
              "Sofía Martínez",
              "Canal Trust Services Inc.",
              "Declaración jurada",
              <ProgressStatus value="75%" tone="amber" />,
              "Ricardo Lee",
              "13 may. 2026",
            ],
            [
              "James Whitaker",
              "Pacific Nominees Corp.",
              "Documento de identidad vigente",
              <ProgressStatus value="50%" tone="rose" />,
              "Ana Méndez",
              "11 may. 2026",
            ],
            [
              "Camila Ríos",
              "Darién Capital Group",
              "Estructura indirecta",
              <ProgressStatus value="40%" tone="rose" />,
              "Luis Herrera",
              "09 may. 2026",
            ],
          ]}
        />
      </Card>
      <Card title="Matriz de beneficiarios finales" action="Revisar evidencias">
        <EnterpriseTable
          columns={["Beneficiario", "Nacionalidad", "Cliente asociado", "Participación", "Validación", "Fuente"]}
          rows={beneficialOwners.map((owner) => [
            owner.name,
            owner.nationality,
            owner.client,
            owner.share,
            <StatusBadge value={owner.validation} />,
            owner.source,
          ])}
        />
      </Card>
    </ScreenShell>
  );
}

function BeneficiaryFormPrototype({ formStep, onStepChange }) {
  const steps = [
    { id: 1, label: "Información personal", icon: UserRound },
    { id: 2, label: "Participación y control", icon: PieChart },
    { id: 3, label: "Documentos", icon: UploadCloud },
    { id: 4, label: "Declaración jurada", icon: Signature },
  ];

  const activeStep = steps.find((step) => step.id === formStep) ?? steps[0];

  return (
    <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_0.75fr]">
      <Card title="Ficha de beneficiario final" action="Solo lectura">
        <div className="mb-5 flex flex-col items-start justify-between gap-5 rounded-lg border border-base-700 bg-slate-50 p-4 sm:p-5 lg:flex-row">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
              Expediente prellenado · Ley 254 de 2021
            </p>
            <h3 className="mt-2 text-xl font-semibold text-slate-950">
              Registro estructurado del declarante
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-700">
              Vista no funcional para revisar identidad, participación,
              evidencia y declaración jurada con datos mock ya cargados en el
              sistema.
            </p>
          </div>
          <div className="flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:w-auto sm:min-w-44">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-900 text-white">
              <Scale size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Base legal</p>
              <p className="text-sm font-semibold leading-5 text-slate-950">Ley 254 de 2021</p>
            </div>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;
            const active = step.id === formStep;
            const complete = step.id < formStep;
            return (
              <button
                className={`rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25 ${
                  active
                    ? "border-cyan-300 bg-cyan-50 text-cyan-800"
                    : complete
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-base-700 bg-white text-slate-700 hover:bg-slate-50"
                }`}
                key={step.id}
                onClick={() => onStepChange(step.id)}
                type="button"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <Icon size={17} />
                  <span className="text-xs font-semibold">{step.id}/4</span>
                </div>
                <span className="block text-sm font-semibold leading-5">{step.label}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-base-700 bg-white p-5">
          {formStep === 1 && <PersonalInformationPanel />}
          {formStep === 2 && <ParticipationPanel />}
          {formStep === 3 && <SupportDocumentsPanel />}
          {formStep === 4 && <DeclarationPanel />}
        </div>

        <div className="mt-5 flex flex-col items-stretch justify-between gap-4 rounded-lg border border-base-700 bg-slate-50 p-4 md:flex-row md:items-center">
          <p className="text-sm leading-6 text-slate-700">
            Sección visible: <span className="font-semibold text-slate-950">{activeStep.label}</span>
            <br />
            <span className="text-xs text-slate-500">Vista académica en modo solo lectura · {formStep * 25}% del expediente visualizado</span>
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              className="rounded-md border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-700 transition-colors hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
              type="button"
            >
              Guardar borrador
            </button>
            <button
              className="rounded-md border border-base-700 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
              onClick={() => onStepChange(Math.max(1, formStep - 1))}
              type="button"
            >
              Anterior
            </button>
            <button
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/25"
              onClick={() => onStepChange(Math.min(4, formStep + 1))}
              type="button"
            >
              {formStep === 4 ? "Ver declaración" : "Siguiente sección"}
            </button>
          </div>
        </div>
      </Card>

      <aside className="space-y-4">
        <Card title="Estado del expediente">
          <div className="flex items-center gap-4">
            <div className="grid h-20 w-20 place-items-center rounded-full border-8 border-cyan-100 bg-white text-lg font-semibold text-cyan-700">
              {formStep * 25}%
            </div>
            <div>
              <p className="font-semibold text-slate-950">Paso {formStep} de 4</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{activeStep.label}</p>
            </div>
          </div>
          <div className="mt-5 h-2 rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-cyan-500" style={{ width: `${formStep * 25}%` }} />
          </div>
        </Card>
        <Card title="Criterio regulatorio">
          <div className="space-y-3 text-sm leading-6 text-slate-700">
            <p>
              El formulario agrupa identificación, control, evidencia y
              declaración para representar una debida diligencia trazable.
            </p>
            <p>
              Los campos obligatorios, la fecha generada por sistema y la firma
              visual comunican auditabilidad sin ejecutar lógica real.
            </p>
          </div>
        </Card>
        <Card title="Relación con la matriz">
          <p className="text-sm leading-6 text-slate-700">
            Esta ficha representa el detalle que sustentaría una fila en la
            matriz inferior, incluyendo estado, fuente documental y trazabilidad
            de revisión.
          </p>
        </Card>
        <Card title="Documentación UI">
          <ul className="space-y-3 text-sm leading-6 text-slate-700">
            <li>- Componentes separados por sección regulatoria.</li>
            <li>- Datos precargados para screenshots académicos.</li>
            <li>- Sin backend, sin autenticación y sin envío real.</li>
          </ul>
        </Card>
      </aside>
    </section>
  );
}

function PersonalInformationPanel() {
  return (
    <FormPanelHeader
      icon={UserRound}
      title="Información personal"
      helper="Ingrese los datos tal y como aparecen en el documento de identidad vigente."
    >
      {/* Requisito regulatorio: identificación plena de la persona natural declarada como beneficiario final. */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField icon={UserRound} label="Nombre completo" required value="Gabriela Sofía Rodríguez Gómez" />
        <FormField icon={CreditCard} label="Cédula de identidad / Pasaporte" required value="8-123-4567" />
        <FormField icon={Calendar} label="Fecha de nacimiento" required value="15 / 10 / 1985" />
        <SelectField label="Nacionalidad" required value="Panameña" options={["Panameña", "Colombiana", "Costarricense", "Otra"]} />
        <SelectField label="País de residencia" required value="Panamá" options={["Panamá", "Colombia", "Costa Rica", "Otro"]} />
        <FormField icon={MapPin} label="Dirección exacta" required value="Calle 50, Edificio Tornasol, Apto 12B" />
        <FormField icon={Mail} label="Correo electrónico" required value="gabriela.rodriguez@inversionesistmo.com" />
        <FormField icon={Phone} label="Teléfono de contacto" value="+507 6234-5678" />
      </div>
    </FormPanelHeader>
  );
}

function ParticipationPanel() {
  return (
    <FormPanelHeader
      icon={PieChart}
      title="Participación y control"
      helper="Detalle la naturaleza y alcance del control sobre la persona jurídica."
    >
      {/* Requisito regulatorio: forma de control, porcentaje de participación y vínculo con la entidad jurídica. */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField label="Porcentaje de participación" required value="35.00 %" />
        <SelectField label="Naturaleza del control" required value="Propiedad directa" options={["Propiedad directa", "Propiedad indirecta", "Influencia significativa"]} />
        <TextAreaField label="Medio por el cual ejerce el control" required value="Posee el 35% de las acciones ordinarias con derecho a voto y control operacional total." />
        <FormField icon={Building} label="Nombre de la empresa" required value="Inversiones del Istmo S.A." />
        <FormField icon={FileDigit} label="RUC de la empresa" required value="155692786-2-2024" />
        <SelectField label="Tipo de persona jurídica" required value="Sociedad Anónima (S.A.)" options={["Sociedad Anónima (S.A.)", "S.R.L.", "Fundación de Interés Privado", "Fideicomiso / Trust"]} />
      </div>
    </FormPanelHeader>
  );
}

function SupportDocumentsPanel() {
  return (
    <FormPanelHeader
      icon={UploadCloud}
      title="Documentos de soporte"
      helper="Adjunte evidencia de identidad, participación accionaria y documentos corporativos de respaldo."
    >
      {/* Requisito regulatorio: conservación de evidencia documental respaldatoria para revisión posterior. */}
      <div className="rounded-lg border border-dashed border-cyan-300 bg-cyan-50/60 p-8 text-center">
        <UploadCloud className="mx-auto text-cyan-700" size={34} />
        <p className="mt-3 font-semibold text-slate-950">Zona visual de carga documental</p>
        <p className="mt-2 text-sm leading-6 text-slate-700">PDF, JPG o PNG · Máx. 10MB · Solo representación visual</p>
        <div className="mt-5 grid gap-2 text-left text-sm text-slate-700">
          {["cedula_representante_final.pdf", "pacto_social_registrado.pdf", "certificado_accionario.pdf"].map((file) => (
            <div className="flex items-center gap-2 rounded-md border border-base-700 bg-white px-3 py-2" key={file}>
              <FileText size={16} className="text-cyan-700" />
              {file}
            </div>
          ))}
        </div>
      </div>
    </FormPanelHeader>
  );
}

function DeclarationPanel() {
  return (
    <FormPanelHeader
      icon={ClipboardCheck}
      title="Declaración jurada"
      helper="Revise la certificación de veracidad antes de aplicar la firma digital visual."
    >
      {/* Requisito regulatorio: declaración de veracidad, trazabilidad temporal y manifestación expresa de consentimiento. */}
      <div className="space-y-4">
        <div className="rounded-lg border border-base-700 bg-slate-50 p-4">
          <h4 className="font-semibold text-slate-950">Certificación de veracidad</h4>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Quien suscribe certifica que la información detallada es correcta y
            completa, asumiendo las responsabilidades derivadas de la normativa
            aplicable.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField icon={Clock3} label="Fecha de declaración" value="10 de mayo de 2026, 15:00 EST" />
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <StatusBadge value="Validado" />
              <span className="text-xs font-semibold text-emerald-700">ID: 8F4C-99A1-B22D</span>
            </div>
            <div className="flex items-center gap-3">
              <Fingerprint className="text-emerald-700" size={24} />
              <div>
                <p className="font-semibold text-slate-950">Gabriela Sofía Rodríguez Gómez</p>
                <p className="text-sm text-slate-700">Firma Electrónica Cualificada (QES)</p>
              </div>
            </div>
          </div>
        </div>
        <label className="flex items-start gap-3 rounded-lg border border-base-700 bg-white p-4 text-sm leading-6 text-slate-700">
          <input checked readOnly type="checkbox" className="mt-1 h-4 w-4 accent-cyan-600" />
          <span>Declaro bajo gravedad de juramento que la información proporcionada es verdadera y autorizo su validación frente a las autoridades competentes.</span>
        </label>
      </div>
    </FormPanelHeader>
  );
}

function FormPanelHeader({ children, helper, icon: Icon, title }) {
  return (
    <div>
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-cyan-200 bg-cyan-50 text-cyan-700">
          <Icon size={20} />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-700">{helper}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function FormField({ icon: Icon, label, required = false, value }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label} {required && <em className="not-italic text-rose-600">*</em>}
      </span>
      <div className="relative">
        <input
          className="w-full rounded-md border border-base-700 bg-white px-3 py-2.5 pr-10 text-sm text-slate-900 focus:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
          readOnly
          value={value}
        />
        {Icon && <Icon className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />}
      </div>
    </label>
  );
}

function SelectField({ label, options, required = false, value }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label} {required && <em className="not-italic text-rose-600">*</em>}
      </span>
      <select
        className="w-full appearance-none rounded-md border border-base-700 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
        readOnly
        value={value}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function TextAreaField({ label, required = false, value }) {
  return (
    <label className="block md:col-span-2">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label} {required && <em className="not-italic text-rose-600">*</em>}
      </span>
      <textarea
        className="min-h-28 w-full resize-none rounded-md border border-base-700 bg-white px-3 py-2.5 text-sm leading-6 text-slate-900 focus:border-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25"
        readOnly
        value={value}
      />
    </label>
  );
}

function DocumentManagement() {
  return (
    <ScreenShell
      eyebrow="Control documental"
      title="Gestión documental"
      description="Seguimiento visual de documentos obligatorios, vencimientos y revisión de evidencias."
    >
      <ActionRow
        actions={[
          { label: "Cargar documento", icon: UploadCloud, variant: "primary" },
          { label: "Crear carpeta", icon: FilePlus2 },
          { label: "Validar vencimientos", icon: Clock3 },
          { label: "Solicitar subsanación", icon: AlertTriangle },
        ]}
      />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.75fr_1.25fr]">
        <Card title="Carga documental">
          <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-base-700 bg-slate-50 p-8 text-center">
            <FileText className="text-cyan-700" size={34} />
            <h3 className="mt-4 text-lg font-semibold text-slate-950">Zona visual de carga</h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-700">
              Representa recepción de actas, declaraciones juradas, pasaportes,
              formularios KYC y documentos de respaldo.
            </p>
            <button className="mt-5 rounded-md border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-700 transition-colors hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25" type="button">
              Ver ejemplo documental
            </button>
          </div>
        </Card>
        <Card title="Documentos por vencer" action="Aplicar control">
          <EnterpriseTable
            columns={["Documento", "Cliente", "Estado", "Vencimiento", "Responsable"]}
            rows={documents.map((document) => [
              document.name,
              document.client,
              <StatusBadge value={document.status} />,
              document.due,
              document.owner,
            ])}
          />
        </Card>
      </div>
    </ScreenShell>
  );
}

function AuditTraceability() {
  return (
    <ScreenShell
      eyebrow="Bitácora inalterable"
      title="Auditoría y trazabilidad"
      description="Historial mock de acciones, módulos afectados y responsables para evidenciar control interno."
    >
      <ActionRow
        actions={[
          { label: "Exportar bitácora", icon: FileText, variant: "primary" },
          { label: "Filtrar eventos", icon: SlidersHorizontal },
          { label: "Agregar observación", icon: Plus },
        ]}
      />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Card title="Línea de tiempo de auditoría">
          <AuditTimeline />
        </Card>
        <Card title="Eventos registrados">
          <AuditTable />
        </Card>
      </div>
    </ScreenShell>
  );
}

function RegulatoryAlerts() {
  return (
    <ScreenShell
      eyebrow="Gestión preventiva"
      title="Alertas regulatorias"
      description="Alertas mock organizadas por prioridad para priorizar subsanaciones y revisiones internas."
    >
      <ActionRow
        actions={[
          { label: "Crear alerta", icon: AlertTriangle, variant: "primary" },
          { label: "Asignar responsable", icon: UserCog },
          { label: "Programar revisión", icon: Clock3 },
        ]}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {alerts.map((alert) => (
          <AlertCard key={alert.title} alert={alert} />
        ))}
      </div>
      <Card title="Resumen de acciones requeridas" action="Asignar responsables">
        <EnterpriseTable
          columns={["Alerta", "Área", "Prioridad", "Estado sugerido"]}
          rows={alerts.map((alert) => [
            alert.title,
            alert.area,
            <StatusBadge value={alert.priority} />,
            alert.priority === "Baja" ? "Monitorear" : "Requiere atención",
          ])}
        />
      </Card>
    </ScreenShell>
  );
}

function KycView() {
  return (
    <ScreenShell
      eyebrow="Debida diligencia"
      title="KYC / KYD"
      description="Controles visuales para identificación, perfilamiento, origen de fondos y verificación contra listas."
    >
      <ActionRow
        actions={[
          { label: "Nueva revisión KYC", icon: ClipboardCheck, variant: "primary" },
          { label: "Solicitar documentos", icon: FilePlus2 },
          { label: "Actualizar riesgo", icon: Gauge },
          { label: "Asignar analista", icon: UserCog },
        ]}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kycChecks.map(([label, value, status]) => (
          <Card key={label}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-700">{label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-950">{value}</p>
              </div>
              <StatusBadge value={status} />
            </div>
            <div className="mt-5 h-2 rounded-full bg-base-700">
              <div className="h-2 rounded-full bg-cyan-300" style={{ width: value }} />
            </div>
          </Card>
        ))}
      </div>
      <Card title="Revisiones de debida diligencia" action="Abrir cola">
        <EnterpriseTable
          columns={["Cliente", "Control", "Estado", "Responsable", "Próxima acción"]}
          rows={[
            ["Pacific Nominees Corp.", "Origen de fondos", <StatusBadge value="Pendiente" />, "Ana Méndez", "Solicitar evidencia"],
            ["Darién Capital Group", "Listas restrictivas", <StatusBadge value="Revisión" />, "Luis Herrera", "Escalar a socio"],
            ["Canal Trust Services Inc.", "Actividad económica", <StatusBadge value="Conforme" />, "Ricardo Lee", "Cierre documental"],
          ]}
        />
      </Card>
    </ScreenShell>
  );
}

function RolesPermissions() {
  return (
    <ScreenShell
      eyebrow="Seguridad interna"
      title="Roles y permisos"
      description="Representación visual de segregación de funciones y acceso por perfil dentro del sistema."
    >
      <ActionRow
        actions={[
          { label: "Nuevo rol", icon: KeyRound, variant: "primary" },
          { label: "Invitar usuario", icon: UserPlus },
          { label: "Configurar permisos", icon: UserCog },
        ]}
      />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <Card title="Política de acceso">
          <div className="space-y-4">
            {["Mínimo privilegio", "Aprobación por rol", "Registro de cambios", "Lectura para auditoría"].map((item) => (
              <div className="flex items-center gap-3 rounded-md border border-base-700 bg-slate-50 p-3" key={item}>
                <CheckCircle2 className="text-emerald-600" size={18} />
                <span className="text-sm text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Matriz de permisos" action="Revisar configuración">
          <EnterpriseTable
            columns={["Rol", "Alcance", "Usuarios", "Estado"]}
            rows={roleRows.map(([role, scope, users, status]) => [
              role,
              scope,
              users,
              <StatusBadge value={status} />,
            ])}
          />
        </Card>
      </div>
    </ScreenShell>
  );
}

function ScreenShell({ children, eyebrow, title, description }) {
  return (
    <div className="space-y-6">
      <SectionIntro eyebrow={eyebrow} title={title} description={description} />
      {children}
    </div>
  );
}

function SectionIntro({ eyebrow, title, description }) {
  return (
    <section className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end md:gap-6">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-950 sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{description}</p>
      </div>
      <div className="shrink-0 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
        Datos ficticios · Sin backend · Sin API
      </div>
    </section>
  );
}

function Card({ children, title, action }) {
  return (
    <section className="rounded-lg border border-base-700 bg-white shadow-soft">
      {(title || action) && (
        <div className="flex flex-col items-start justify-between gap-2 border-b border-base-700 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
          {action && (
            <button className="text-sm font-medium text-cyan-700 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25" type="button">
              {action}
            </button>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

function ActionRow({ actions }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-base-700 bg-white p-3 shadow-soft">
      {actions.map(({ icon: Icon, label, variant }) => (
        <button
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/25 sm:flex-none ${
            variant === "primary"
              ? "bg-slate-900 text-white hover:bg-slate-800"
              : "border border-base-700 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-950"
          }`}
          key={label}
          type="button"
        >
          <Icon size={16} />
          {label}
        </button>
      ))}
      <span className="w-full text-center text-xs font-medium text-slate-500 sm:ml-auto sm:w-auto sm:text-left">
        Acciones visuales no funcionales
      </span>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, delta, tone }) {
  const tones = {
    blue: "border-sky-200 bg-sky-50 text-sky-700",
    cyan: "border-cyan-200 bg-cyan-50 text-cyan-700",
    red: "border-rose-200 bg-rose-50 text-rose-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  };

  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-700">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-950">{value}</p>
          <p className="mt-2 text-xs text-slate-600">{delta}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-md border ${tones[tone]}`}>
          <Icon size={20} />
        </div>
      </div>
    </Card>
  );
}

function InfoPanel({ icon: Icon, title, value }) {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-md border border-cyan-200 bg-cyan-50 text-cyan-700">
          <Icon size={21} />
        </div>
        <div>
          <p className="text-sm text-slate-700">{title}</p>
          <p className="mt-1 text-xl font-semibold text-slate-950">{value}</p>
        </div>
      </div>
    </Card>
  );
}

function EnterpriseTable({ columns, rows }) {
  return (
    <div className="overflow-x-auto rounded-md border border-base-700">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-[0.12em] text-slate-700">
          <tr>
            {columns.map((column) => (
              <th className="whitespace-nowrap border-b border-base-700 px-4 py-3 font-semibold" key={column}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-base-700 bg-white">
          {rows.map((row, rowIndex) => (
            <tr className="transition hover:bg-base-750/55" key={`${rowIndex}-${row[0]}`}>
              {row.map((cell, cellIndex) => (
                <td className="whitespace-nowrap px-4 py-4 text-slate-800" key={`${cellIndex}-${String(cell)}`}>
                  {cellIndex === 0 ? <span className="font-medium text-slate-900">{cell}</span> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusBadge({ value }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${badgeStyles[value] ?? badgeStyles.Normal}`}>
      {value}
    </span>
  );
}

function RiskIndicator({ value }) {
  const width = { Bajo: "32%", Medio: "58%", Alto: "82%", Crítico: "100%" }[value] ?? "40%";
  return (
    <div className="min-w-32">
      <div className="mb-2 flex items-center justify-between gap-3">
        <StatusBadge value={value} />
      </div>
      <div className="h-1.5 rounded-full bg-base-700">
        <div
          className={`h-1.5 rounded-full ${
            value === "Bajo" ? "bg-emerald-400" : value === "Medio" ? "bg-amber-400" : "bg-red-400"
          }`}
          style={{ width }}
        />
      </div>
    </div>
  );
}

function ProgressStatus({ tone = "cyan", value }) {
  const color = {
    cyan: "bg-cyan-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
    emerald: "bg-emerald-500",
  }[tone];

  return (
    <div className="min-w-32">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-700">{value}</span>
        <span className="text-xs text-slate-500">incompleto</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-100">
        <div className={`h-1.5 rounded-full ${color}`} style={{ width: value }} />
      </div>
    </div>
  );
}

function AppFooter() {
  return (
    <footer className="border-t border-base-700 bg-white px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span>LexRegistro 254 · Prototipo académico no funcional</span>
        <span>Valdés, Rivera & Asociados · Panamá</span>
      </div>
    </footer>
  );
}

function AlertPanel({ alert }) {
  return (
    <div className="rounded-md border border-base-700 bg-slate-50 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <StatusBadge value={alert.priority} />
        <span className="text-xs text-slate-600">{alert.area}</span>
      </div>
      <p className="font-medium text-slate-950">{alert.title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{alert.detail}</p>
    </div>
  );
}

function AlertCard({ alert }) {
  const Icon = alert.priority === "Alta" ? XCircle : alert.priority === "Media" ? AlertTriangle : CheckCircle2;
  return (
    <Card>
      <div className="flex h-full min-h-52 flex-col">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md border border-base-700 bg-white text-cyan-700">
            <Icon size={19} />
          </div>
          <StatusBadge value={alert.priority} />
        </div>
        <h3 className="text-base font-semibold leading-6 text-slate-950">{alert.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{alert.detail}</p>
        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-slate-600">{alert.area}</p>
      </div>
    </Card>
  );
}

function AuditTable({ compact = false }) {
  const rows = useMemo(
    () =>
      auditEvents.map((event) =>
        compact
          ? [event.user, event.action, <StatusBadge value={event.severity} />, event.date]
          : [event.user, event.action, event.module, <StatusBadge value={event.severity} />],
      ),
    [compact],
  );

  return (
    <EnterpriseTable
      columns={compact ? ["Usuario", "Acción", "Severidad", "Fecha"] : ["Usuario", "Acción", "Módulo", "Severidad"]}
      rows={rows}
    />
  );
}

function AuditTimeline() {
  return (
    <div className="space-y-5">
      {auditEvents.map((event, index) => (
        <div className="relative flex gap-4" key={`${event.date}-${event.user}`}>
          <div className="flex flex-col items-center">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-200 bg-cyan-50 text-cyan-700">
              <History size={17} />
            </div>
            {index < auditEvents.length - 1 && <div className="mt-2 h-full w-px flex-1 bg-base-700" />}
          </div>
          <div className="flex-1 rounded-md border border-base-700 bg-white p-4">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="font-medium text-slate-950">{event.user}</p>
              <span className="text-xs text-slate-600">{event.date}</span>
            </div>
            <p className="text-sm leading-6 text-slate-700">
              {event.action} en <span className="text-slate-800">{event.module}</span>.
            </p>
            <div className="mt-3">
              <StatusBadge value={event.severity} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
