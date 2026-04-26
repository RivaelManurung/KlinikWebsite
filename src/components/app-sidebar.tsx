import * as React from "react"

import { SearchForm } from "@/components/search-form"
import { VersionSwitcher } from "@/components/version-switcher"
import Link from "next/link"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"

import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Stethoscope,
  Pill,
  CreditCard,
  BarChart,
  ChevronRight,
} from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

interface NavItem {
  title: string
  url: string
  icon?: React.ElementType
  isActive?: boolean
  items?: {
    title: string
    url: string
  }[]
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const data: {
  versions: string[]
  groups: NavGroup[]
} = {
  versions: ["Klinik Sehat v1.0", "Klinik Pratama v2.0"],
  groups: [
    {
      label: "Main",
      items: [
        {
          title: "Dashboard",
          url: "/",
          icon: LayoutDashboard,
          isActive: true,
          items: [
            { title: "Dashboard Utama", url: "/" },
            { title: "Statistik & Antrian", url: "/dashboard" },
            { title: "Antrian Real-time", url: "/dashboard/antrian" },
          ],
        },
      ],
    },
    {
      label: "Layanan Pasien",
      items: [
        {
          title: "Pasien",
          url: "/pasien",
          icon: Users,
          items: [
            { title: "Daftar Pasien", url: "/pasien" },
            { title: "Registrasi Baru", url: "/pasien/baru" },
            { title: "Kategori Pasien", url: "/pasien/kategori" },
          ],
        },
        {
          title: "Janji Temu",
          url: "/janji-temu",
          icon: Calendar,
          items: [
            { title: "Kalender Janji", url: "/janji-temu" },
            { title: "Konfirmasi Kedatangan", url: "/janji-temu/konfirmasi" },
          ],
        },
        {
          title: "Rekam Medis",
          url: "/rekam-medis",
          icon: FileText,
          items: [
            { title: "E-Medical Record", url: "/rekam-medis" },
            { title: "Riwayat Penyakit", url: "/rekam-medis/riwayat" },
            { title: "Hasil Lab", url: "/rekam-medis/lab" },
          ],
        },
      ],
    },
    {
      label: "Operasional",
      items: [
        {
          title: "Layanan Medis",
          url: "/layanan-medis",
          icon: Stethoscope,
          items: [
            { title: "Poli Umum", url: "/layanan-medis/umum" },
            { title: "Poli Gigi", url: "/layanan-medis/gigi" },
            { title: "Poli KIA", url: "/layanan-medis/kia" },
          ],
        },
        {
          title: "Farmasi",
          url: "/farmasi",
          icon: Pill,
          items: [
            { title: "Stok Obat", url: "/farmasi" },
            { title: "E-Resep Masuk", url: "/farmasi/resep" },
            { title: "Alat Kesehatan", url: "/farmasi/alkes" },
          ],
        },
      ],
    },
    {
      label: "Administrasi",
      items: [
        {
          title: "Billing",
          url: "/billing",
          icon: CreditCard,
          items: [
            { title: "Pembayaran", url: "/billing" },
            { title: "Invoice", url: "/billing/invoice" },
            { title: "Asuransi / BPJS", url: "/billing/asuransi" },
          ],
        },
        {
          title: "Laporan",
          url: "/laporan",
          icon: BarChart,
          items: [
            { title: "Kunjungan Pasien", url: "/laporan/kunjungan" },
            { title: "Pendapatan Klinik", url: "/laporan/pendapatan" },
            { title: "Pemakaian Obat", url: "/laporan/obat" },
          ],
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <VersionSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
        <SearchForm />
      </SidebarHeader>
      <SidebarContent>
        {data.groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <Collapsible
                      defaultOpen={item.isActive}
                      className="group/collapsible"
                    >
                      <CollapsibleTrigger
                        render={
                          <SidebarMenuButton tooltip={item.title}>
                            {item.icon && <item.icon className="size-4" />}
                            <span>{item.title}</span>
                            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                          </SidebarMenuButton>
                        }
                      />
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.items?.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton
                                render={
                                  <Link href={subItem.url}>
                                    <span>{subItem.title}</span>
                                  </Link>
                                }
                              />
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
