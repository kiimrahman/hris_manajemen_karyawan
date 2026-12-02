---
name: "Kerja Pagi HRIS"
description: "Sistem desain modern bernuansa Crisp Forest dengan sudut pill yang ramah untuk operasional HRIS dan manajemen karyawan."
---

## Overview

Kerja Pagi HRIS dirancang untuk tim HR dan Admin di perusahaan modern yang membutuhkan kejelasan operasional tanpa terasa kaku. Kepribadian desainnya adalah **terstruktur, hangat, dan sigap**—mengutamakan keterbacaan angka kehadiran, kejelasan status pengajuan cuti, serta alur persetujuan satu klik.

Gaya visual memadukan **Corporate Modern** dengan **Tonal Layering**: latar belakang hijau-abu sangat terang (`#F8FAF8`), warna primer hijau hutan (`#004541` / `#115E59`) yang menenangkan namun tegas, serta aksen amber hangat (`#D97707` / `#5F3100`) untuk penanda prioritas. Permukaan kartu menggunakan sudut membulat (`20px`) dan tombol/chip berbentuk *pill* (`9999px`) agar terasa ramah digunakan setiap hari.

## Colors

Palet warna dibangun di atas *Crisp Forest* dengan kontras WCAG AA untuk seluruh teks dan elemen interaktif. Warna status (`success`, `warning`) bersifat netral terhadap mode untuk menandakan status kehadiran dan persetujuan secara konsisten.

- **Primary (`#004541` / `#115E59`):** Aksi utama, navigasi aktif, dan penekanan metrik kunci.
- **Secondary (`#4B6360`):** Elemen pendukung, label sekunder, dan filter non-aktif.
- **Tertiary / Accent (`#5F3100` / `#814400`):** Penanda perhatian hangat untuk pengajuan tertunda dan pengingat kontrak.
- **Surfaces:** Hierarki tonal dari `surface` (`#F8FAF8`) ke `surface-container-lowest` (`#FFFFFF`) dan `surface-container-low` (`#F2F4F3`).

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#004541"
    on-primary: "#FFFFFF"
    primary-container: "#115E59"
    on-primary-container: "#91D5CE"
    secondary: "#4B6360"
    on-secondary: "#FFFFFF"
    secondary-container: "#CDE8E4"
    on-secondary-container: "#516966"
    tertiary: "#5F3100"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#814400"
    on-tertiary-container: "#FFBA82"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8FAF8"
    on-background: "#191C1C"
    surface: "#F8FAF8"
    surface-dim: "#D8DAD9"
    surface-bright: "#F8FAF8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F4F3"
    surface-container: "#ECEEED"
    surface-container-high: "#E6E9E7"
    surface-container-highest: "#E1E3E2"
    on-surface: "#191C1C"
    surface-variant: "#DAE5E2"
    on-surface-variant: "#3F4947"
    outline: "#6F7977"
    outline-variant: "#BEC9C7"
    inverse-surface: "#2E3130"
    inverse-on-surface: "#EFF1F0"
    inverse-primary: "#8FD3CC"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#8FD3CC"
    on-primary: "#003734"
    primary-container: "#115E59"
    on-primary-container: "#91D5CE"
    secondary: "#B1CCC8"
    on-secondary: "#1D3532"
    secondary-container: "#334B49"
    on-secondary-container: "#A0BAB7"
    tertiary: "#FFB77D"
    on-tertiary: "#4D2600"
    tertiary-container: "#814400"
    on-tertiary-container: "#FFBA82"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#111414"
    on-background: "#E1E3E2"
    surface: "#111414"
    surface-dim: "#111414"
    surface-bright: "#363A39"
    surface-container-lowest: "#0B0F0E"
    surface-container-low: "#191C1C"
    surface-container: "#1D2020"
    surface-container-high: "#272B2A"
    surface-container-highest: "#323535"
    on-surface: "#E1E3E2"
    surface-variant: "#3F4947"
    on-surface-variant: "#BEC9C7"
    outline: "#899391"
    outline-variant: "#3F4947"
    inverse-surface: "#E1E3E2"
    inverse-on-surface: "#2E3130"
    inverse-primary: "#216963"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Sistem tipografi memadukan **Plus Jakarta Sans** untuk judul yang tegas dan modern, **Instrument Sans** untuk teks fungsional dan tabel yang bersih, serta **Red Hat Mono** untuk angka jam kerja, NIP/ID karyawan, dan nominal metrik agar sejajar rapi dengan `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.15px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Tata letak desktop menggunakan **Asymmetric Ops Split** dengan *sidebar* navigasi tetap (`240px`) di sisi kiri dan area kerja utama berbasis *12-column fluid grid*. Kepadatan informasi mengikuti ritme **Crisp Compact**: padding kartu `16px` (`gutter-md`) dan jarak antar kartu `16px`, sehingga HR Admin dapat memindai metrik harian, antrean persetujuan, dan status tim dalam satu layar tanpa menggulir berlebihan. Pada layar mobile (`< 768px`), grid menyusut menjadi 1 kolom dan sidebar berubah menjadi menu laci.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Hierarki visual dibangun melalui **Tonal Layering** dan **Soft Ambient Elevation**. Kartu utama menggunakan `surface-container-lowest` (`#FFFFFF`) di atas latar `surface` (`#F8FAF8`) dengan garis tepi tipis `outline-variant` (`1px`) serta bayangan halus `0 2px 8px rgba(0, 69, 65, 0.04)`. Elemen interaktif yang melayang atau aktif menggunakan peningkatan kontras permukaan tanpa bayangan tebal.

## Shapes

Bahasa bentuk mengusung **Pill & Rounded**: kartu dan panel utama menggunakan sudut membulat `20px` (`lg`), input dan kolom tabel menggunakan `12px` (`md`), sedangkan seluruh tombol aksi, chip filter, dan lencana status menggunakan bentuk *pill* penuh (`9999px` / `full`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Gerakan antarmuka terasa sigap dan terkendali. Perubahan status tombol dan chip berlangsung dalam `120ms`, sedangkan panel atau laci yang masuk menggunakan kurva deselerasi `220ms`. Tidak ada animasi dekoratif yang berulang; seluruh transisi menghormati `prefers-reduced-motion` dan hanya menganimasikan `transform`, `opacity`, dan warna.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Nada suara:** Hangat-profesional, ringkas, dan berorientasi tindakan. Hindari jargon korporat yang bertele-tele.
- **Kapitalisasi:** *Sentence case* untuk judul halaman, label tombol, dan item menu; *Title Case* hanya untuk nama perusahaan dan departemen.
- **Terminologi:** Gunakan istilah baku yang konsisten: **Karyawan** (bukan staf/pegawai), **Cuti & Izin**, **Absensi**, **Penggajian**, **Setujui / Tolak**.
- **Label tombol:** Gunakan kata kerja spesifik (*"+ Tambah Karyawan"*, *"Setujui"*, *"Lihat Semua"*), bukan kata generik (*"Submit"*, *"OK"*).
- **Format angka & tanggal:** Gunakan format Indonesia (`09:05 WIB`, `2 Des 2026`, `Rp 8.500.000`) dengan `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
