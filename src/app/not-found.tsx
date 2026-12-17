import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center max-w-xl space-y-5">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF1E8A]">404 · Page Not Found</p>
      <h1 className="text-4xl font-display font-extrabold text-[#0A0A0A]">
        This Balloon Guide Popped or Moved
      </h1>
      <p className="text-sm text-[#575752]">
        Jump back to our interactive Balloon Arch Calculator or browse our 8 verified equipment and pricing hubs.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="rounded-full bg-[#0A0A0A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0028D8] transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/#calculator"
          className="rounded-full border border-[#d6d6d0] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]"
        >
          Open Calculator
        </Link>
      </div>
    </div>
  );
}
