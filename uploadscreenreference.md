<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Upload Screen - Purist CRM</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Manrope:wght@600;700;800&amp;display=swap" rel="stylesheet"/>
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
<body class="bg-surface text-on-surface min-h-screen">
<!-- TopAppBar -->
<nav class="bg-[#f7f9fb]/80 backdrop-blur-md sticky top-0 z-50 shadow-[0px_20px_40px_rgba(42,52,57,0.06)]">
<div class="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
<div class="flex items-center gap-3 cursor-pointer active:opacity-70 transition-opacity">
<span class="material-symbols-outlined text-[#0053db] text-2xl">clean_hands</span>
<span class="text-lg font-bold text-[#2a3439] font-['Manrope'] tracking-tight">Purist CRM</span>
</div>
<div class="hidden md:flex items-center gap-8">
<a class="text-[#0053db] font-semibold border-b-2 border-[#0053db] transition-colors duration-200 py-1" href="#">Upload</a>
<a class="text-[#2a3439]/60 font-medium hover:text-[#0053db] transition-colors duration-200 py-1" href="#">Processing</a>
<a class="text-[#2a3439]/60 font-medium hover:text-[#0053db] transition-colors duration-200 py-1" href="#">Review</a>
<a class="text-[#2a3439]/60 font-medium hover:text-[#0053db] transition-colors duration-200 py-1" href="#">Export</a>
</div>
<div class="flex items-center gap-4 cursor-pointer active:opacity-70 transition-opacity">
<span class="material-symbols-outlined text-[#2a3439]/60">account_circle</span>
</div>
</div>
</nav>
<div class="flex min-h-[calc(100vh-72px)]">
<!-- NavigationDrawer -->
<aside class="hidden md:flex flex-col gap-2 pt-8 pb-6 h-[calc(100vh-72px)] w-64 bg-[#f0f4f7] sticky top-[72px]">
<div class="px-6 mb-8 flex flex-col gap-1">
<p class="text-[#2a3439] font-bold text-sm">Data Architect</p>
<p class="text-[#2a3439]/60 text-xs font-medium">Enterprise Tier</p>
</div>
<div class="flex flex-col gap-1">
<a class="bg-white text-[#0053db] rounded-xl font-bold mx-2 px-4 py-3 shadow-sm flex items-center gap-3 transition-transform duration-150" href="#">
<span class="material-symbols-outlined">cloud_upload</span>
<span class="text-sm font-['Manrope'] tracking-normal">Upload</span>
</a>
<a class="text-[#2a3439]/70 px-4 py-3 mx-2 flex items-center gap-3 hover:bg-white/50 rounded-xl transition-all" href="#">
<span class="material-symbols-outlined">sync</span>
<span class="text-sm font-['Manrope'] tracking-normal">Processing</span>
</a>
<a class="text-[#2a3439]/70 px-4 py-3 mx-2 flex items-center gap-3 hover:bg-white/50 rounded-xl transition-all" href="#">
<span class="material-symbols-outlined">fact_check</span>
<span class="text-sm font-['Manrope'] tracking-normal">Review</span>
</a>
<a class="text-[#2a3439]/70 px-4 py-3 mx-2 flex items-center gap-3 hover:bg-white/50 rounded-xl transition-all" href="#">
<span class="material-symbols-outlined">ios_share</span>
<span class="text-sm font-['Manrope'] tracking-normal">Export</span>
</a>
</div>
</aside>
<!-- Main Content -->
<main class="flex-1 px-6 md:px-12 pt-12 pb-20">
<div class="max-w-4xl mx-auto">
<!-- Editorial Header -->
<header class="mb-16">
<h1 class="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight mb-4">Upload Screen</h1>
<p class="text-on-surface-variant text-lg max-w-xl font-body leading-relaxed">
                        Start your data hygiene journey. Drag your CRM export here to begin the surgical cleaning and deduplication process.
                    </p>
</header>
<!-- Upload Interaction Area -->
<div class="grid grid-cols-1 gap-12">
<!-- Drag & Drop Zone -->
<div class="group relative bg-surface-container-lowest rounded-xl p-12 md:p-24 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-[0px_20px_40px_rgba(42,52,57,0.06)] border-2 border-dashed border-transparent hover:border-primary/20">
<div class="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
<span class="material-symbols-outlined text-primary text-4xl">upload_file</span>
</div>
<h3 class="text-xl font-headline font-bold text-on-surface mb-2">Upload your CRM export</h3>
<p class="text-on-surface-variant text-sm mb-8 max-w-xs mx-auto">
                            Drag and drop your .csv or .xlsx file here, or click to browse your computer.
                        </p>
<button class="bg-primary hover:bg-primary-dim text-on-primary px-8 py-3 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-primary/10 active:scale-95">
                            Upload CSV
                        </button>
<div class="mt-12 flex items-center gap-6">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-xs text-on-surface-variant">check_circle</span>
<span class="text-[0.6875rem] font-bold uppercase tracking-wider text-on-surface-variant">Max size 50MB</span>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-xs text-on-surface-variant">check_circle</span>
<span class="text-[0.6875rem] font-bold uppercase tracking-wider text-on-surface-variant">UTF-8 Encoded</span>
</div>
</div>
</div>
<!-- Guidance Section (Asymmetric Bento Grid) -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-6">
<div class="md:col-span-7 bg-surface-container-low rounded-xl p-8">
<h4 class="text-sm font-bold uppercase tracking-widest text-primary mb-4">Pro Tip</h4>
<p class="text-on-surface font-headline text-xl font-bold leading-snug mb-4">
                                Ensure your headers are in the first row for the fastest mapping experience.
                            </p>
<p class="text-on-surface-variant text-sm font-body">
                                Our AI-driven cleaning engine works best when it can clearly identify columns like "First Name", "Email", and "Company".
                            </p>
</div>
<div class="md:col-span-5 bg-white rounded-xl p-8 shadow-[0px_10px_20px_rgba(42,52,57,0.03)] flex flex-col justify-between">
<div>
<span class="material-symbols-outlined text-primary-dim mb-4" style="font-variation-settings: 'FILL' 1;">security</span>
<h4 class="text-sm font-bold text-on-surface mb-2">Secure Processing</h4>
<p class="text-xs text-on-surface-variant leading-relaxed">
                                    Your data is encrypted end-to-end and purged from our servers within 24 hours of export.
                                </p>
</div>
<div class="mt-6 pt-4 border-t border-surface-container">
<a class="text-xs font-bold text-primary flex items-center gap-1 hover:underline" href="#">
                                    Read Data Policy <span class="material-symbols-outlined text-xs">arrow_forward</span>
</a>
</div>
</div>
</div>
</div>
<!-- Recent History / Empty State Hint -->
<div class="mt-20">
<div class="flex items-center justify-between mb-8">
<h2 class="text-lg font-headline font-bold text-on-surface">Recent Activity</h2>
<span class="text-xs font-medium text-on-surface-variant px-3 py-1 bg-surface-container rounded-full">Last 30 days</span>
</div>
<div class="space-y-3">
<div class="group flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer">
<div class="flex items-center gap-4">
<div class="w-10 h-10 bg-tertiary-container rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-container text-xl">description</span>
</div>
<div>
<p class="text-sm font-bold text-on-surface">hubspot_export_july.csv</p>
<p class="text-xs text-on-surface-variant">Cleaned 2,450 rows • 2 days ago</p>
</div>
</div>
<div class="flex items-center gap-4">
<span class="text-[0.6875rem] font-bold uppercase tracking-wider text-primary py-1 px-2 bg-primary-container rounded">Successful</span>
<span class="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
</div>
</div>
<div class="group flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer">
<div class="flex items-center gap-4">
<div class="w-10 h-10 bg-tertiary-container rounded-lg flex items-center justify-center">
<span class="material-symbols-outlined text-on-tertiary-container text-xl">description</span>
</div>
<div>
<p class="text-sm font-bold text-on-surface">salesforce_leads_v2.xlsx</p>
<p class="text-xs text-on-surface-variant">Cleaned 12,890 rows • 1 week ago</p>
</div>
</div>
<div class="flex items-center gap-4">
<span class="text-[0.6875rem] font-bold uppercase tracking-wider text-primary py-1 px-2 bg-primary-container rounded">Successful</span>
<span class="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
<!-- Background Decorative Elements -->
<div class="fixed top-0 right-0 -z-10 w-1/2 h-full opacity-30 pointer-events-none">
<div class="absolute top-1/4 right-0 w-96 h-96 bg-primary-container blur-[120px] rounded-full"></div>
</div>
</body></html>