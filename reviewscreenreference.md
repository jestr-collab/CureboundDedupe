<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Review Screen - Purist CRM</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Manrope:wght@600;700;800&amp;display=swap" rel="stylesheet"/>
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
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3 { font-family: 'Manrope', sans-serif; }
    </style>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-surface text-on-surface">
<!-- TopAppBar -->
<header class="bg-[#f7f9fb]/80 dark:bg-slate-950/80 backdrop-blur-md shadow-[0px_20px_40px_rgba(42,52,57,0.06)] docked full-width top-0 sticky z-50">
<div class="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-[#0053db] dark:text-blue-500" data-icon="clean_hands">clean_hands</span>
<span class="text-lg font-bold text-[#2a3439] dark:text-slate-100 font-['Manrope'] tracking-tight">Purist CRM</span>
</div>
<nav class="hidden md:flex gap-8">
<a class="text-[#2a3439]/60 dark:text-slate-400 font-medium hover:text-[#0053db] dark:hover:text-blue-400 transition-colors duration-200" href="#">Upload</a>
<a class="text-[#2a3439]/60 dark:text-slate-400 font-medium hover:text-[#0053db] dark:hover:text-blue-400 transition-colors duration-200" href="#">Processing</a>
<a class="text-[#0053db] dark:text-blue-400 font-semibold border-b-2 border-[#0053db]" href="#">Review</a>
<a class="text-[#2a3439]/60 dark:text-slate-400 font-medium hover:text-[#0053db] dark:hover:text-blue-400 transition-colors duration-200" href="#">Export</a>
</nav>
<div class="flex items-center gap-4">
<span class="material-symbols-outlined cursor-pointer active:opacity-70 transition-opacity" data-icon="account_circle">account_circle</span>
</div>
</div>
</header>
<div class="flex min-h-screen">
<!-- NavigationDrawer (Sidebar) -->
<aside class="hidden lg:flex h-screen w-64 fixed left-0 top-0 flex-col gap-2 pt-24 pb-6 bg-[#f0f4f7] dark:bg-slate-900 no-border">
<div class="px-6 mb-8">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary overflow-hidden">
<img class="w-full h-full object-cover" data-alt="professional headshot of a data architect with a neutral expression and clean background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMVKjBhz9OpShBlkjWDOb-JowusTUIASYCDp_QGzEJXQt1e_Fv_jDe65-0Ictju7Ecvo0zrc47hYvlgMYsHjfd35mgbfZBVvSZ9fIE_dw_yWjzbczfNqMDlf6z5sU2ElBJK4Ph1SYrzyiWP2o2Pbr72yupFeK30OVrIUd4IFnai1mbsJ3szcw-F0p15Clmx0zAnmQPkHrK8ROtME9EbP5UKxHrRWhMTWvTuzu8_l6kh2zTKO2vK9dnxMsZ-RstC1bODUFBABqALYAj"/>
</div>
<div>
<p class="text-sm font-bold text-[#2a3439] dark:text-slate-100">Data Architect</p>
<p class="text-[10px] uppercase tracking-wider text-on-surface-variant/70">Enterprise Tier</p>
</div>
</div>
</div>
<a class="text-[#2a3439]/70 dark:text-slate-400 px-4 py-3 mx-2 flex items-center gap-3 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl transition-all cursor-pointer" href="#">
<span class="material-symbols-outlined" data-icon="cloud_upload">cloud_upload</span>
<span class="font-['Manrope'] text-sm">Upload</span>
</a>
<a class="text-[#2a3439]/70 dark:text-slate-400 px-4 py-3 mx-2 flex items-center gap-3 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl transition-all cursor-pointer" href="#">
<span class="material-symbols-outlined" data-icon="sync">sync</span>
<span class="font-['Manrope'] text-sm">Processing</span>
</a>
<a class="bg-white dark:bg-slate-800 text-[#0053db] dark:text-blue-400 rounded-xl font-bold mx-2 px-4 py-3 shadow-sm flex items-center gap-3 cursor-pointer" href="#">
<span class="material-symbols-outlined" data-icon="fact_check" style="font-variation-settings: 'FILL' 1;">fact_check</span>
<span class="font-['Manrope'] text-sm">Review</span>
</a>
<a class="text-[#2a3439]/70 dark:text-slate-400 px-4 py-3 mx-2 flex items-center gap-3 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-xl transition-all cursor-pointer" href="#">
<span class="material-symbols-outlined" data-icon="ios_share">ios_share</span>
<span class="font-['Manrope'] text-sm">Export</span>
</a>
</aside>
<!-- Main Content -->
<main class="flex-1 lg:ml-64 p-6 md:p-12">
<div class="max-w-5xl mx-auto">
<!-- Header Section -->
<div class="mb-12">
<h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-2">Review Screen</h1>
<p class="text-on-surface-variant text-lg max-w-2xl">Confirm or dismiss potential duplicate records identified by our linguistic cleaning engine.</p>
</div>
<!-- Filters & Stats -->
<div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
<div class="flex gap-1 p-1 bg-surface-container-low rounded-xl">
<button class="px-6 py-2 rounded-lg bg-surface-container-lowest shadow-sm text-primary font-semibold text-sm">All</button>
<button class="px-6 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container/50 text-sm font-medium transition-all">High</button>
<button class="px-6 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container/50 text-sm font-medium transition-all">Medium</button>
<button class="px-6 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container/50 text-sm font-medium transition-all">Low</button>
</div>
<div class="text-right">
<span class="text-xs uppercase tracking-widest text-on-surface-variant font-bold">Progress</span>
<div class="w-48 h-2 bg-surface-container-highest rounded-full mt-2 overflow-hidden">
<div class="h-full w-2/3 bg-gradient-to-r from-primary to-primary-dim rounded-full"></div>
</div>
<p class="text-xs text-on-surface-variant mt-2 font-medium">142 of 210 resolved</p>
</div>
</div>
<!-- Duplicate Cards Stack -->
<div class="space-y-8">
<!-- Card Pair 1 -->
<div class="bg-surface-container-lowest rounded-xl p-1 shadow-sm overflow-hidden ring-1 ring-outline-variant/10">
<div class="bg-surface-container-low px-6 py-3 flex justify-between items-center">
<div class="flex items-center gap-3">
<span class="px-3 py-1 bg-tertiary-container text-on-tertiary-container text-[10px] font-bold rounded-full tracking-wider">HIGH CONFIDENCE</span>
<span class="text-sm text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-base" data-icon="info">info</span>
                                    Exact email match
                                </span>
</div>
<div class="text-xs font-semibold text-on-surface-variant">ID: #RE-9021</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-surface-container">
<!-- Record A -->
<div class="p-8">
<div class="flex items-center gap-4 mb-6">
<div class="w-12 h-12 bg-secondary-container rounded-lg flex items-center justify-center font-bold text-on-secondary-container">A</div>
<div>
<h3 class="text-xl font-bold text-on-surface">Jonathan Sterling</h3>
<p class="text-xs text-on-surface-variant font-medium">Record Created: 12 Oct 2023</p>
</div>
</div>
<div class="space-y-4">
<div class="flex flex-col">
<span class="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1">Email</span>
<span class="text-sm font-medium text-primary">j.sterling@enterprise.com</span>
</div>
<div class="flex flex-col">
<span class="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1">Phone</span>
<span class="text-sm font-medium">+1 (555) 012-9934</span>
</div>
</div>
</div>
<!-- Record B -->
<div class="p-8">
<div class="flex items-center gap-4 mb-6">
<div class="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center font-bold text-on-surface-variant">B</div>
<div>
<h3 class="text-xl font-bold text-on-surface">Jon Sterling</h3>
<p class="text-xs text-on-surface-variant font-medium">Record Created: 04 Jan 2024</p>
</div>
</div>
<div class="space-y-4">
<div class="flex flex-col">
<span class="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1">Email</span>
<span class="text-sm font-medium text-primary">j.sterling@enterprise.com</span>
</div>
<div class="flex flex-col">
<span class="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1">Phone</span>
<span class="text-sm font-medium">555.012.9934</span>
</div>
</div>
</div>
</div>
<!-- Actions Footer -->
<div class="p-6 bg-surface-container-lowest border-t border-surface-container flex flex-wrap gap-4 items-center justify-between">
<div class="flex gap-2">
<button class="px-6 py-2.5 bg-primary text-on-primary rounded-xl font-bold text-sm hover:bg-primary-dim transition-colors flex items-center gap-2">
<span class="material-symbols-outlined text-sm" data-icon="merge">merge</span>
                                    Duplicate
                                </button>
<button class="px-6 py-2.5 bg-secondary-container text-on-secondary-container rounded-xl font-bold text-sm hover:bg-surface-variant transition-colors">Not Duplicate</button>
</div>
<button class="px-6 py-2.5 text-on-surface-variant font-bold text-sm hover:text-on-surface transition-colors">Skip</button>
</div>
</div>
<!-- Card Pair 2 -->
<div class="bg-surface-container-lowest rounded-xl p-1 shadow-sm overflow-hidden ring-1 ring-outline-variant/10 opacity-90">
<div class="bg-surface-container-low px-6 py-3 flex justify-between items-center">
<div class="flex items-center gap-3">
<span class="px-3 py-1 bg-surface-container-high text-on-surface-variant text-[10px] font-bold rounded-full tracking-wider">MEDIUM CONFIDENCE</span>
<span class="text-sm text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-base" data-icon="phone_callback">phone_callback</span>
                                    Phone match, Name variation
                                </span>
</div>
<div class="text-xs font-semibold text-on-surface-variant">ID: #RE-8842</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-surface-container">
<!-- Record A -->
<div class="p-8">
<div class="flex items-center gap-4 mb-6">
<div class="w-12 h-12 bg-secondary-container rounded-lg flex items-center justify-center font-bold text-on-secondary-container">A</div>
<div>
<h3 class="text-xl font-bold text-on-surface">Aria Montgomery</h3>
<p class="text-xs text-on-surface-variant font-medium">Record Created: 15 Sep 2023</p>
</div>
</div>
<div class="space-y-4">
<div class="flex flex-col">
<span class="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1">Email</span>
<span class="text-sm font-medium text-on-surface">aria.m@agency.co</span>
</div>
<div class="flex flex-col">
<span class="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1">Phone</span>
<span class="text-sm font-medium text-primary">+1 415 889 2201</span>
</div>
</div>
</div>
<!-- Record B -->
<div class="p-8">
<div class="flex items-center gap-4 mb-6">
<div class="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center font-bold text-on-surface-variant">B</div>
<div>
<h3 class="text-xl font-bold text-on-surface">Ari Montgomery</h3>
<p class="text-xs text-on-surface-variant font-medium">Record Created: 11 Dec 2023</p>
</div>
</div>
<div class="space-y-4">
<div class="flex flex-col">
<span class="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1">Email</span>
<span class="text-sm font-medium text-on-surface">ari-monty@gmail.com</span>
</div>
<div class="flex flex-col">
<span class="text-[10px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1">Phone</span>
<span class="text-sm font-medium text-primary">415-889-2201</span>
</div>
</div>
</div>
</div>
<!-- Actions Footer -->
<div class="p-6 bg-surface-container-lowest border-t border-surface-container flex flex-wrap gap-4 items-center justify-between">
<div class="flex gap-2">
<button class="px-6 py-2.5 bg-primary text-on-primary rounded-xl font-bold text-sm hover:bg-primary-dim transition-colors flex items-center gap-2">
<span class="material-symbols-outlined text-sm" data-icon="merge">merge</span>
                                    Duplicate
                                </button>
<button class="px-6 py-2.5 bg-secondary-container text-on-secondary-container rounded-xl font-bold text-sm hover:bg-surface-variant transition-colors">Not Duplicate</button>
</div>
<button class="px-6 py-2.5 text-on-surface-variant font-bold text-sm hover:text-on-surface transition-colors">Skip</button>
</div>
</div>
<!-- Low Confidence Card (Compact Variation) -->
<div class="bg-surface-container-lowest rounded-xl p-1 shadow-sm overflow-hidden ring-1 ring-outline-variant/10 opacity-75">
<div class="bg-surface-container-low px-6 py-3 flex justify-between items-center">
<div class="flex items-center gap-3">
<span class="px-3 py-1 bg-error-container text-on-error-container text-[10px] font-bold rounded-full tracking-wider">LOW CONFIDENCE</span>
<span class="text-sm text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-base" data-icon="warning">warning</span>
                                    Fuzzy name match only
                                </span>
</div>
<div class="text-xs font-semibold text-on-surface-variant">ID: #RE-4412</div>
</div>
<div class="p-8 text-center bg-surface-container-lowest">
<p class="text-on-surface-variant font-medium mb-4">Records show low similarity scores. Manual inspection required to verify if <strong>Samuel Peterson</strong> and <strong>S. Peters</strong> represent the same entity.</p>
<div class="flex justify-center gap-3">
<button class="px-5 py-2 text-primary font-bold text-sm hover:bg-primary-container/30 rounded-lg transition-all">Expand Comparison</button>
<button class="px-5 py-2 bg-secondary-container text-on-secondary-container rounded-lg font-bold text-sm hover:bg-surface-variant transition-colors">Mark as Unique</button>
</div>
</div>
</div>
</div>
<!-- Pagination/Load More -->
<div class="mt-16 flex justify-center">
<button class="group flex flex-col items-center gap-3">
<span class="w-12 h-12 rounded-full border-2 border-surface-container-highest flex items-center justify-center text-on-surface-variant group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary transition-all duration-300">
<span class="material-symbols-outlined" data-icon="expand_more">expand_more</span>
</span>
<span class="text-xs font-bold uppercase tracking-widest text-on-surface-variant group-hover:text-primary transition-colors">Load More Records</span>
</button>
</div>
</div>
</main>
</div>
<!-- Mobile Bottom Navigation Shell -->
<div class="md:hidden fixed bottom-0 left-0 right-0 bg-[#f7f9fb]/90 backdrop-blur-lg border-t border-surface-variant/30 flex justify-around py-3 px-4 z-50">
<button class="flex flex-col items-center gap-1 text-[#2a3439]/60">
<span class="material-symbols-outlined" data-icon="cloud_upload">cloud_upload</span>
<span class="text-[10px] font-medium">Upload</span>
</button>
<button class="flex flex-col items-center gap-1 text-[#2a3439]/60">
<span class="material-symbols-outlined" data-icon="sync">sync</span>
<span class="text-[10px] font-medium">Process</span>
</button>
<button class="flex flex-col items-center gap-1 text-[#0053db]">
<span class="material-symbols-outlined" data-icon="fact_check" style="font-variation-settings: 'FILL' 1;">fact_check</span>
<span class="text-[10px] font-bold">Review</span>
</button>
<button class="flex flex-col items-center gap-1 text-[#2a3439]/60">
<span class="material-symbols-outlined" data-icon="ios_share">ios_share</span>
<span class="text-[10px] font-medium">Export</span>
</button>
</div>
</body></html>