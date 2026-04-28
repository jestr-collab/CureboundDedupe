export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6 text-center">
      <div className="max-w-md">
        <h1 className="font-display text-2xl font-bold tracking-display text-on-surface">
          CRM Dedupe
        </h1>
        <p className="mt-2 text-sm text-on-surface-variant">
          Open the upload page to begin.
        </p>
        <a
          href="./upload"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-[linear-gradient(145deg,#0053db_0%,#0048c1_100%)] px-6 py-3 text-sm font-semibold text-on-primary shadow-lg shadow-primary/10"
        >
          Go to upload
        </a>
      </div>
    </main>
  );
}
