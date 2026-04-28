<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Export Screen | Purist CRM</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet"/>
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
        body { font-family: 'Inter', sans-serif; background-color: #f7f9fb; }
        .font-headline { font-family: 'Manrope', sans-serif; }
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
<body class="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
<!-- TopAppBar from Shared Components JSON -->
<header class="bg-[#f7f9fb]/80 dark:bg-slate-950/80 backdrop-blur-md shadow-[0px_20px_40px_rgba(42,52,57,0.06)] sticky top-0 z-50 w-full">
<div class="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
<div class="flex items-center gap-3 cursor-pointer active:opacity-70 transition-opacity">
<span class="material-symbols-outlined text-[#0053db] dark:text-blue-500" data-icon="clean_hands">clean_hands</span>
<h1 class="text-lg font-bold text-[#2a3439] dark:text-slate-100 font-['Manrope'] tracking-tight">Purist CRM</h1>
</div>
<nav class="hidden md:flex items-center gap-8">
<span class="text-[#2a3439]/60 dark:text-slate-400 font-medium hover:text-[#0053db] dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer">Upload</span>
<span class="text-[#2a3439]/60 dark:text-slate-400 font-medium hover:text-[#0053db] dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer">Processing</span>
<span class="text-[#2a3439]/60 dark:text-slate-400 font-medium hover:text-[#0053db] dark:hover:text-blue-400 transition-colors duration-200 cursor-pointer">Review</span>
<!-- Active Navigation mapping "Export" from NavigationDrawer logic -->
<span class="text-[#0053db] dark:text-blue-400 font-semibold border-b-2 border-[#0053db] cursor-pointer">Export</span>
</nav>
<div class="flex items-center gap-4">
<span class="material-symbols-outlined text-[#2a3439]/60 hover:text-[#0053db] cursor-pointer transition-colors" data-icon="account_circle">account_circle</span>
</div>
</div>
</header>
<main class="min-h-[calc(100vh-76px)] flex flex-col items-center justify-center px-6 py-12 md:py-24">
<!-- Asymmetric Layout Container -->
<div class="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
<!-- Content Side: Editorial Precision -->
<div class="lg:col-span-7 space-y-8">
<div class="space-y-4">
<span class="inline-block px-3 py-1 bg-tertiary-container text-on-tertiary-container text-[0.6875rem] font-semibold tracking-wider rounded-full">PROCESS COMPLETE</span>
<h2 class="text-4xl md:text-5xl lg:text-6xl font-extrabold font-headline text-on-surface tracking-tighter leading-tight">
                        Export Screen
                    </h2>
<p class="text-on-surface-variant text-lg max-w-lg leading-relaxed">
                        Your data has been scrubbed, verified, and normalized. Select the delivery format below to finalize your workflow.
                    </p>
</div>
<!-- Tonal Depth Box (Surface Container Low) -->
<div class="bg-surface-container-low rounded-xl p-8 space-y-6">
<div class="flex items-center gap-4">
<div class="w-12 h-12 rounded-xl bg-surface-container-lowest flex items-center justify-center shadow-sm">
<span class="material-symbols-outlined text-primary" data-icon="fact_check">fact_check</span>
</div>
<div>
<p class="text-sm font-medium text-on-surface">Data Integrity Check</p>
<p class="text-xs text-on-surface-variant">4,281 records processed successfully.</p>
</div>
</div>
<!-- Progress Visualization -->
<div class="space-y-2">
<div class="flex justify-between text-[10px] font-bold text-on-surface-variant tracking-widest uppercase">
<span>Ready for export</span>
<span>100%</span>
</div>
<div class="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div class="h-full bg-gradient-to-r from-primary to-primary-dim w-full"></div>
</div>
</div>
</div>
<!-- Buttons: Surgical Precision -->
<div class="flex flex-col sm:flex-row gap-4 pt-4">
<button class="px-8 py-4 bg-primary text-on-primary rounded-xl font-semibold shadow-sm hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
<span class="material-symbols-outlined text-lg" data-icon="cloud_download">cloud_download</span>
                        Download cleaned dataset
                    </button>
<button class="px-8 py-4 bg-secondary-container text-on-secondary-container rounded-xl font-semibold hover:bg-secondary-container/80 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-lg" data-icon="content_copy">content_copy</span>
                        Download duplicate pairs
                    </button>
</div>
</div>
<!-- Visual Anchor Side: The Digital Purist Aesthetic -->
<div class="lg:col-span-5 hidden lg:block">
<div class="relative">
<!-- Glassmorphism Card Stack -->
<div class="absolute -top-12 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
<div class="relative bg-surface-container-lowest rounded-2xl shadow-[0px_20px_40px_rgba(42,52,57,0.06)] p-2 aspect-square flex items-center justify-center border border-white/50">
<div class="w-full h-full rounded-xl overflow-hidden relative">
<img alt="Clean data abstraction" class="w-full h-full object-cover grayscale opacity-20" data-alt="abstract geometric composition of floating crystalline structures and data points in a minimalist white space with soft blue accents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6z-HRHpl0NxqziY3euTIlLvHRPOB2h7ZB4kNfqXUr4jFJf52pX925vw_QCCATzYg68XSPkJJvHjy85O6CY0vJ2r0u0cP0di8yNq8gguV2U76_Oz4VyGxeqg7bsqbe31S-811kxnMPb-e9QW64y47dowCjLwGW4zBPUOWn-JebDV16xNBdkeNz0nyNgS6YEqbjFWJUzqRPrJ220ydaqhxdExB__VznWVd7BzPb3LwOfcbrUlO_x9LbmOHjdMiCrUb44raBpHJuEC73"/>
<div class="absolute inset-0 flex items-center justify-center">
<div class="bg-white/80 backdrop-blur-xl p-8 rounded-full shadow-2xl scale-110">
<span class="material-symbols-outlined text-primary text-5xl" data-icon="ios_share" data-weight="fill" style="font-variation-settings: 'FILL' 1;">ios_share</span>
</div>
</div>
</div>
</div>
<!-- Floating Detail Chip -->
<div class="absolute -bottom-6 -right-6 bg-surface-container-highest/90 backdrop-blur-md p-4 rounded-xl border border-white/40 shadow-xl max-w-[180px]">
<p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Security Hash</p>
<p class="text-xs font-mono text-on-surface truncate">8f2k-90xm-L29z-001x</p>
</div>
</div>
</div>
</div>
</main>
<!-- Navigation Drawer (SideNav) Suppressed as per Task-Focused Page suppression rule -->
<!-- But if we wanted it on desktop, it would be here. For a "Confirmation Screen", we hide global shell to focus intent. -->
<footer class="w-full max-w-screen-2xl mx-auto px-6 py-12 border-t border-surface-container-high flex flex-col md:flex-row justify-between items-center gap-6">
<p class="text-sm text-on-surface-variant font-medium">© 2024 Purist CRM. Precision Data Services.</p>
<div class="flex items-center gap-8 text-sm font-medium text-on-surface-variant/70">
<a class="hover:text-primary transition-colors" href="#">Privacy Protocol</a>
<a class="hover:text-primary transition-colors" href="#">System Status</a>
<a class="hover:text-primary transition-colors" href="#">Documentation</a>
</div>
</footer>
</body></html>