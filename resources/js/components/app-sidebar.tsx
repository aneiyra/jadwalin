import { usePage, Link } from '@inertiajs/react';
import { SharedData } from '@/types';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import {
  BookOpen,
  Folder,
  Home,
  Users,
  CalendarArrowUp,
  MapPinIcon,
  UserCog,
  HistoryIcon,
  DatabaseBackup,
} from 'lucide-react';
import AppLogo from './app-logo';

export function AppSidebar() {
  const { auth } = usePage<SharedData>().props;
  const role = auth?.user?.role;

  const mainNavItems: NavItem[] = [
    {
      title: 'Beranda',
      href: dashboard(),
      icon: Home,
      roles: ['admin', 'super-admin'],
    },
    {
      title: 'Data Masuk Kegiatan',
      href: '/data-masuk-kegiatan',
      icon: CalendarArrowUp,
      roles: ['admin', 'super-admin'],
    },
    {
      title: 'Ekstrakurikuler dan Jurusan',
      href: '/eskul-jurusan',
      icon: Users,
      roles: ['admin', 'super-admin'],
    },
    {
      title: 'Data Tempat',
      href: '/tempat',
      icon: MapPinIcon,
      roles: ['admin', 'super-admin'],
    },
    {
      title: 'Data Admin',
      href: '/admin',
      icon: UserCog,
      roles: ['super-admin'],
    },
    {
      title: 'Aktivitas Admin',
      href: '/aktivitas-admin',
      icon: HistoryIcon,
      roles: ['super-admin'],
    },
    {
      title: 'Cadangkan Database',
      href: '/cadangkan-database',
      icon: DatabaseBackup,
      roles: ['admin', 'super-admin'],
    },
  ];

  const footerNavItems: NavItem[] = [
    // bisa tambahkan footer menu di sini
  ];

  // Filter berdasarkan role
  const filteredNavItems = mainNavItems.filter(
    (item) => !item.roles || item.roles.includes(role)
    );

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href={dashboard()} prefetch>
                <AppLogo />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={filteredNavItems} />
      </SidebarContent>

      <SidebarFooter>
        <NavFooter items={footerNavItems} className="mt-auto" />
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
