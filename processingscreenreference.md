<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Processing Screen | Purist CRM</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "on-primary-fixed-variant": "#0050d4",
                        "secondary-container": "#d3e4fe",
                        "surface-dim": "#cfdce3",
                        "on-secondary-fixed": "#314055",
                        "tertiary-container": "#e3dbfd",
                        "on-primary-container": "#0048bf",
                        "on-tertiary-fixed": "#3e3a54",
                        "on-primary": "#f8f7ff",
                        "surface-container-low": "#f0f4f7",
                        "on-secondary-container": "#435368",
                        "surface-variant": "#d9e4ea",
                        "surface-container": "#e8eff3",
                        "on-background": "#2a3439",
                        "on-surface-variant": "#566166",
                        "on-secondary": "#f7f9ff",
                        "tertiary-fixed-dim": "#d4cdee",
                        "surface-container-highest": "#d9e4ea",
                        "primary-container": "#dbe1ff",
                        "primary-dim": "#0048c1",
                        "tertiary": "#605c78",
                        "inverse-surface": "#0b0f10",
                        "secondary-fixed-dim": "#c5d6f0",
                        "tertiary-fixed": "#e3dbfd",
                        "inverse-on-surface": "#9a9d9f",
                        "secondary-fixed": "#d3e4fe",
                        "inverse-primary": "#618bff",
                        "secondary-dim": "#44546a",
                        "outline-variant": "#a9b4b9",
                        "error": "#9f403d",
                        "tertiary-dim": "#54506b",
                        "surface-bright": "#f7f9fb",
                        "on-secondary-fixed-variant": "#4d5d73",
                        "outline": "#717c82",
                        "on-error-container": "#752121",
                        "on-surface": "#2a3439",
                        "primary-fixed": "#dbe1ff",
                        "on-tertiary-fixed-variant": "#5b5672",
                        "surface-container-lowest": "#ffffff",
                        "secondary": "#506076",
                        "surface-tint": "#0053db",
                        "error-dim": "#4e0309",
                        "background": "#f7f9fb",
                        "surface-container-high": "#e1e9ee",
                        "on-tertiary": "#fcf7ff",
                        "error-container": "#fe8983",
                        "on-error": "#fff7f6",
                        "primary": "#0053db",
                        "primary-fixed-dim": "#c7d3ff",
                        "on-primary-fixed": "#003798",
                        "surface": "#f7f9fb",
                        "on-tertiary-container": "#514d68"
                    },
                    fontFamily: {
                        "headline": ["Manrope"],
                        "body": ["Inter"],
                        "label": ["Inter"]
                    },
                    borderRadius: { "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "0.75rem" },
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-background font-body text-on-surface antialiased">
<!-- TopAppBar -->
<header class="bg-[#f7f9fb]/80 backdrop-blur-md sticky top-0 z-50 shadow-[0px_20px_40px_rgba(42,52,57,0.06)]">
<div class="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-[#0053db]" data-icon="clean_hands">clean_hands</span>
<span class="text-lg font-bold text-[#2a3439] font-['Manrope'] tracking-tight">Purist CRM</span>
</div>
<div class="hidden md:flex gap-8">
<a class="text-[#2a3439]/60 font-medium hover:text-[#0053db] transition-colors duration-200" href="#">Upload</a>
<a class="text-[#0053db] font-semibold border-b-2 border-[#0053db]" href="#">Processing</a>
<a class="text-[#2a3439]/60 font-medium hover:text-[#0053db] transition-colors duration-200" href="#">Review</a>
<a class="text-[#2a3439]/60 font-medium hover:text-[#0053db] transition-colors duration-200" href="#">Export</a>
</div>
<div class="cursor-pointer active:opacity-70 transition-opacity">
<span class="material-symbols-outlined text-on-surface-variant" data-icon="account_circle">account_circle</span>
</div>
</div>
</header>
<!-- Sidebar Navigation Drawer (Desktop Only) -->
<aside class="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-[#f0f4f7] flex-col gap-2 pt-24 pb-6 z-40">
<div class="px-6 mb-6">
<p class="font-headline text-xs font-bold uppercase tracking-widest text-on-surface-variant/50">Workspace</p>
<p class="font-headline text-lg font-bold text-on-surface">Data Architect</p>
<p class="text-xs text-on-surface-variant">Enterprise Tier</p>
</div>
<nav class="flex flex-col gap-1">
<a class="text-[#2a3439]/70 px-4 py-3 mx-2 flex items-center gap-3 transition-transform duration-150 font-['Inter'] text-sm hover:bg-white/50 rounded-xl" href="#">
<span class="material-symbols-outlined" data-icon="cloud_upload">cloud_upload</span>
<span>Upload</span>
</a>
<a class="bg-white text-[#0053db] rounded-xl font-bold mx-2 px-4 py-3 shadow-sm flex items-center gap-3 transition-transform duration-150 font-['Inter'] text-sm" href="#">
<span class="material-symbols-outlined" data-icon="sync">sync</span>
<span>Processing</span>
</a>
<a class="text-[#2a3439]/70 px-4 py-3 mx-2 flex items-center gap-3 transition-transform duration-150 font-['Inter'] text-sm hover:bg-white/50 rounded-xl" href="#">
<span class="material-symbols-outlined" data-icon="fact_check">fact_check</span>
<span>Review</span>
</a>
<a class="text-[#2a3439]/70 px-4 py-3 mx-2 flex items-center gap-3 transition-transform duration-150 font-['Inter'] text-sm hover:bg-white/50 rounded-xl" href="#">
<span class="material-symbols-outlined" data-icon="ios_share">ios_share</span>
<span>Export</span>
</a>
</nav>
<div class="mt-auto px-6">
<div class="p-4 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10">
<p class="text-xs font-semibold text-on-surface-variant mb-2">Usage Limit</p>
<div class="w-full bg-surface-container-highest h-1 rounded-full mb-2">
<div class="bg-primary h-full rounded-full w-3/4"></div>
</div>
<p class="text-[10px] text-on-surface-variant/70 italic">750k / 1M Records</p>
</div>
</div>
</aside>
<!-- Main Content Canvas -->
<main class="md:pl-64 pt-6 min-h-screen">
<div class="max-w-4xl mx-auto px-6 py-12 md:py-24">
<!-- Hero Title Section (Asymmetric Editorial Style) -->
<div class="mb-16">
<h1 class="font-headline text-5xl font-extrabold tracking-tight text-on-surface mb-4">Processing Screen</h1>
<p class="text-lg text-on-surface-variant max-w-xl leading-relaxed">
                    Our architectural engine is currently refining your database. We are applying surgical normalization and deduplication protocols to ensure data integrity.
                </p>
</div>
<!-- Main Processing Module -->
<div class="bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-[0px_20px_40px_rgba(42,52,57,0.06)] relative overflow-hidden">
<!-- Decorative Subtle Background Shape -->
<div class="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
<div class="relative z-10">
<!-- Progress Header -->
<div class="flex justify-between items-end mb-8">
<div>
<span class="inline-block px-3 py-1 bg-primary-container text-on-primary-container text-[10px] font-bold tracking-widest uppercase rounded-full mb-3">Active Pipeline</span>
<h2 class="text-2xl font-bold font-headline text-on-surface">Data Cleansing in Progress</h2>
</div>
<div class="text-right">
<span class="text-4xl font-extrabold font-headline text-primary">64%</span>
<p class="text-xs text-on-surface-variant font-medium">Estimated time: 2m 14s</p>
</div>
</div>
<!-- Main Progress Bar -->
<div class="w-full bg-surface-container-highest h-3 rounded-full mb-12 relative">
<div class="absolute inset-0 bg-gradient-to-r from-primary to-primary-dim h-full rounded-full w-[64%] shadow-lg shadow-primary/20"></div>
</div>
<!-- Step Tracker (Surgical Precision Style) -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<!-- Step 1 -->
<div class="flex flex-col gap-4">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md">
<span class="material-symbols-outlined text-lg" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<span class="font-semibold text-sm">Step 1</span>
</div>
<div class="pl-11 border-l-2 border-primary/20 py-2">
<h3 class="font-bold text-on-surface">Normalizing records</h3>
<p class="text-xs text-on-surface-variant mt-1">Standardizing phone numbers and addresses across 12,402 entries.</p>
<span class="inline-block mt-3 text-[10px] font-bold text-primary bg-primary/5 px-2 py-0.5 rounded">COMPLETED</span>
</div>
</div>
<!-- Step 2 -->
<div class="flex flex-col gap-4">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center animate-pulse">
<span class="material-symbols-outlined text-lg">sync</span>
</div>
<span class="font-semibold text-sm">Step 2</span>
</div>
<div class="pl-11 border-l-2 border-primary/20 py-2">
<h3 class="font-bold text-on-surface">Finding matches</h3>
<p class="text-xs text-on-surface-variant mt-1">Cross-referencing global identifiers to detect overlapping leads.</p>
<div class="flex items-center gap-2 mt-3">
<div class="flex -space-x-2">
<div class="w-5 h-5 rounded-full bg-surface-variant border border-white"></div>
<div class="w-5 h-5 rounded-full bg-surface-container-high border border-white"></div>
<div class="w-5 h-5 rounded-full bg-primary-container border border-white"></div>
</div>
<span class="text-[10px] font-bold text-on-surface-variant">4.2k SCANNING</span>
</div>
</div>
</div>
<!-- Step 3 -->
<div class="flex flex-col gap-4">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center">
<span class="material-symbols-outlined text-lg">lock</span>
</div>
<span class="font-semibold text-sm text-on-surface-variant/50">Step 3</span>
</div>
<div class="pl-11 border-l-2 border-transparent py-2">
<h3 class="font-bold text-on-surface-variant/50">Scoring duplicates</h3>
<p class="text-xs text-on-surface-variant/40 mt-1">Assigning confidence scores to potential merge candidates.</p>
<span class="inline-block mt-3 text-[10px] font-bold text-on-surface-variant/30 bg-surface-container-low px-2 py-0.5 rounded">PENDING</span>
</div>
</div>
</div>
</div>
</div>
<!-- Activity Log (Glassmorphism / Tonal Depth) -->
<div class="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
<div class="bg-surface-container-low rounded-xl p-6 border border-outline-variant/5">
<h4 class="text-xs font-bold tracking-widest uppercase text-on-surface-variant mb-4">Real-time Metrics</h4>
<div class="space-y-4">
<div class="flex justify-between items-center py-2 border-b border-outline-variant/10">
<span class="text-sm font-medium">Throughput</span>
<span class="text-sm font-mono text-primary">1.2k rec/sec</span>
</div>
<div class="flex justify-between items-center py-2 border-b border-outline-variant/10">
<span class="text-sm font-medium">Memory Usage</span>
<span class="text-sm font-mono text-on-surface-variant">3.4 GB</span>
</div>
<div class="flex justify-between items-center py-2 border-b border-outline-variant/10">
<span class="text-sm font-medium">Anomalies Detected</span>
<span class="text-sm font-mono text-error font-bold">12</span>
</div>
</div>
</div>
<div class="bg-surface-container-low rounded-xl p-6 border border-outline-variant/5">
<h4 class="text-xs font-bold tracking-widest uppercase text-on-surface-variant mb-4">Active Thread Info</h4>
<div class="flex gap-4 items-start">
<div class="w-12 h-12 rounded-lg bg-surface-container-lowest flex items-center justify-center">
<span class="material-symbols-outlined text-primary" data-icon="terminal">terminal</span>
</div>
<div>
<p class="text-xs text-on-surface-variant leading-relaxed">
                                System executing <span class="font-mono bg-white px-1">fuzzy_match_v4.py</span> on the cluster. All protocols are operating within normal parameters. No manual intervention required.
                            </p>
<button class="mt-4 text-[10px] font-bold text-primary flex items-center gap-1 hover:underline">
                                VIEW LOGS <span class="material-symbols-outlined text-xs">arrow_forward</span>
</button>
</div>
</div>
</div>
</div>
</div>
</main>
<!-- Contextual Information Footer (No-Line Boundary) -->
<footer class="md:pl-64 py-8 bg-surface-container-low/50">
<div class="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
<div class="flex items-center gap-4 text-on-surface-variant/60 text-xs">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">security</span> Encrypted Connection</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">database</span> AWS Region: US-East-1</span>
</div>
<div class="flex gap-6 text-xs font-medium text-on-surface-variant/40">
<a class="hover:text-on-surface transition-colors" href="#">Privacy Policy</a>
<a class="hover:text-on-surface transition-colors" href="#">System Status</a>
<a class="hover:text-on-surface transition-colors" href="#">Documentation</a>
</div>
</div>
</footer>
<!-- Bottom Navigation Bar (Mobile Only) -->
<nav class="md:hidden fixed bottom-0 left-0 right-0 bg-[#f7f9fb]/95 backdrop-blur-xl flex justify-around items-center py-3 px-2 z-50 shadow-[0px_-10px_20px_rgba(42,52,57,0.04)]">
<div class="flex flex-col items-center gap-1 text-[#2a3439]/60">
<span class="material-symbols-outlined" data-icon="cloud_upload">cloud_upload</span>
<span class="text-[10px] font-medium">Upload</span>
</div>
<div class="flex flex-col items-center gap-1 text-[#0053db]">
<span class="material-symbols-outlined" data-icon="sync" style="font-variation-settings: 'FILL' 1;">sync</span>
<span class="text-[10px] font-bold">Processing</span>
</div>
<div class="flex flex-col items-center gap-1 text-[#2a3439]/60">
<span class="material-symbols-outlined" data-icon="fact_check">fact_check</span>
<span class="text-[10px] font-medium">Review</span>
</div>
<div class="flex flex-col items-center gap-1 text-[#2a3439]/60">
<span class="material-symbols-outlined" data-icon="ios_share">ios_share</span>
<span class="text-[10px] font-medium">Export</span>
</div>
</nav>
</body></html>