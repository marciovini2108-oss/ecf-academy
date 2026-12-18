import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Icon } from "./icons";
import {
  buildNavigationGroups,
  homeItem,
  pathForModule,
  type ModuleId,
  type NavItem,
} from "./navigation";
import type { SidebarState } from "./useSidebarState";

function NavigationLinks({
  items,
  collapsed,
  onNavigate,
}: {
  items: NavItem[];
  collapsed: boolean;
  onNavigate: () => void;
}) {
  return items.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      end={item.end}
      title={collapsed ? item.label : undefined}
      className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
      onClick={onNavigate}
    >
      <Icon name={item.icon} />
      <span className="nav-link-label">{item.label}</span>
    </NavLink>
  ));
}

function ModuleSwitcher({ sidebar }: { sidebar: SidebarState }) {
  const { activeModule, setActiveModule } = sidebar;
  const { pathname } = useLocation();
  const navigate = useNavigate();

  function choose(moduleId: ModuleId) {
    if (moduleId === activeModule) return;
    setActiveModule(moduleId);
    const target = pathForModule(pathname, moduleId);
    if (target !== pathname) void navigate(target);
  }

  return (
    <div className="module-switcher" role="group" aria-label="Módulo de consulta">
      {(["ecf", "ecd"] as const).map((moduleId) => (
        <button
          key={moduleId}
          type="button"
          aria-pressed={activeModule === moduleId}
          title={
            moduleId === "ecf"
              ? "Escrituração Contábil Fiscal"
              : "Escrituração Contábil Digital"
          }
          onClick={() => choose(moduleId)}
        >
          {moduleId.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Sidebar({ sidebar }: { sidebar: SidebarState }) {
  const {
    collapsed,
    setCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
    activeModule,
  } = sidebar;
  const closeMenu = () => setMobileMenuOpen(false);
  const groups = buildNavigationGroups(activeModule);

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Escape fecha o menu móvel quando o foco está na barra lateral
    <aside
      className="sidebar"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMobileMenuOpen(false);
      }}
    >
      <Link
        className="brand"
        aria-label="ECF/ECD Academy — Início"
        to="/"
        onClick={closeMenu}
      >
        <span className="brand-mark" aria-hidden="true">
          <Icon name="book" size={19} />
        </span>
        <strong>ECF/ECD Academy</strong>
      </Link>
      <button
        className="mobile-nav-toggle"
        type="button"
        aria-expanded={mobileMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
      >
        <Icon name={mobileMenuOpen ? "chevronLeft" : "menu"} size={18} />
        {mobileMenuOpen ? "Fechar menu" : "Menu"}
      </button>
      <nav id="primary-navigation" aria-label="Navegação principal">
          <div className="nav-overview">
            <div className="nav-group">
              <NavigationLinks
                items={[homeItem]}
                collapsed={collapsed}
                onNavigate={closeMenu}
              />
            </div>
            <ModuleSwitcher sidebar={sidebar} />
        </div>
        {groups.map((group) => (
          <div className="nav-group" key={group.id}>
            <p className="nav-label">{group.label}</p>
            <NavigationLinks
              items={group.items}
              collapsed={collapsed}
              onNavigate={closeMenu}
            />
          </div>
        ))}
      </nav>
      <button
        className="collapse-button"
        type="button"
        onClick={() => setCollapsed((value) => !value)}
        aria-expanded={!collapsed}
        aria-label={collapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
      >
        <Icon name="panelLeft" size={18} />
        <span className="collapse-button-label">Recolher</span>
      </button>
    </aside>
  );
}
