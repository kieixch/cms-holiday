import { AdminForm } from "@/components/admin/admin-form";
import { settingsSections } from "@/lib/admin/settings-fields";
import { requireSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

import { saveSettingsAction } from "./actions";

export const dynamic = "force-dynamic";

/**
 * Pengaturan global, plus isi halaman yang tidak punya editor sendiri.
 *
 * Mencakup identitas situs, kontak/sosial, teks dan foto footer, dan tombol
 * WhatsApp yang muncul di seluruh situs, serta stiker hero `/private-trip-banyuwangi`.
 * Tanpa halaman ini, bagian tersebut hanya ada hard-coded di komponen dan
 * mustahil disunting dari panel.
 */
export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ tersimpan?: string }>;
}) {
  await requireSessionUser();

  const { tersimpan } = await searchParams;

  const settings = await prisma.siteSettings.findFirst();
  if (!settings) throw new Error("SiteSettings belum diisi. Jalankan `pnpm db:seed`.");

  const initial = {
    siteName: settings.siteName,
    email: settings.email,
    instagram: settings.instagram,
    tiktok: settings.tiktok,
    footerHeading: settings.footerHeading,
    footerText: settings.footerText,
    copyrightText: settings.copyrightText,
    footerMadeWith: settings.footerMadeWith,
    footerHeart: settings.footerHeart,
    footerLocation: settings.footerLocation,
    footerMomentImages: settings.footerMomentImages,
    privateHeroSticker: settings.privateHeroSticker,
    waNumber: settings.waNumber,
    waGreeting: settings.waGreeting,
    waMessage: settings.waMessage,
    stickyWaLabel: settings.stickyWaLabel,
    stickyWaLink: settings.stickyWaLink,
    headerWaLabel: settings.headerWaLabel,
    headerWaNumber: settings.headerWaNumber,
    headerWaGreeting: settings.headerWaGreeting,
    headerWaMessage: settings.headerWaMessage,
    headerWaLink: settings.headerWaLink,
  };

  return (
    <>
      {tersimpan ? (
        <p className="admin-notice" role="status">
          Pengaturan tersimpan.
        </p>
      ) : null}

      <AdminForm
        title="Pengaturan"
        backHref="/adm-cms-hb"
        backLabel="Ringkasan"
        sections={settingsSections}
        initial={initial}
        action={saveSettingsAction}
        submitLabel="Simpan pengaturan"
      />

      <p className="admin-hint">
        Identitas, kontak, teks, dan foto footer tampil di seluruh halaman publik. Foto momen
        footer hanya muncul di layar mobile. Tombol melayang juga tampil di setiap halaman;
        <strong>link rotator</strong> hanya menggantikan tujuannya.
        Tombol WhatsApp di hero, kartu paket, dan banner Ajakan Booking memakai link rotatornya
        sendiri di halaman masing-masing.
      </p>
    </>
  );
}
