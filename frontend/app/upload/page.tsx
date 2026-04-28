import { AppChrome } from "@/components/layout/AppChrome";
import { CsvUploadCard } from "@/components/upload/CsvUploadCard";

export default function UploadPage() {
  return (
    <AppChrome>
      <div className="flex min-h-[calc(100dvh-72px)] flex-col px-4 py-10 sm:px-6 md:px-10 md:py-14 lg:px-12">
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
          <CsvUploadCard />
        </div>
      </div>
    </AppChrome>
  );
}
