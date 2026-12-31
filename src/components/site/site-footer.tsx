import Link from "next/link";
import { config, TEMPLATE_CREDIT } from "@/data/config";

export default function SiteFooter() {
  return (
    <footer className="mt-28 border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-foreground">&copy; 2026 Patrick Scallon</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/" className="no-underline hover:underline">Home</Link>
            <Link href="/contact" className="no-underline hover:underline">Contact</Link>
            <a href={config.linkedin} target="_blank" rel="noopener noreferrer" className="no-underline hover:underline">LinkedIn</a>
            <a href={config.instagram} target="_blank" rel="noopener noreferrer" className="no-underline hover:underline">Instagram</a>
          </nav>
        </div>
        <p className="max-w-md">
          Built from the open-source 3D Portfolio template by{" "}
          <a href={TEMPLATE_CREDIT.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Naresh Khatri
          </a>{" "}
          (MIT).
        </p>
      </div>
    </footer>
  );
}
