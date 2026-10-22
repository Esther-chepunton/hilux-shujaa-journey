import { site } from "@/data/site";
import { vehicleSource } from "@/data/vehicles";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 py-12 text-paper/70 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 border-t border-line-dark pt-10 md:grid-cols-2">
        <div>
          <p className="font-display text-3xl text-paper">{site.wordmark}</p>
          <p className="mt-4 max-w-md text-sm leading-6">{site.disclaimer}</p>
        </div>
        <div className="text-sm leading-6 md:text-right">
          <p>{site.campaign}</p>
          <p className="mt-3">
            Grade figures transcribed from the {vehicleSource.publisher} Hilux page on {vehicleSource.reviewed}.
          </p>
          <p className="mt-3">No personal information is collected in this prototype.</p>
        </div>
      </div>
    </footer>
  );
}
