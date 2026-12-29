import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { auditPath, onSiteUrl } from "@/lib/contractor-services";

export default function ContractorServices() {
  const linkStyle = "inline-flex items-center gap-2 py-2 font-semibold text-cyan-300 hover:underline underline-offset-4";
  return (
    <section aria-labelledby="contractor-title" className="relative z-[1] border-y border-cyan-400/20 bg-[#0d182b] px-6 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">New · On-Site AI for businesses</p>
          <h2 id="contractor-title" className="font-heading text-3xl font-bold leading-tight text-white md:text-4xl">
            Your own AI, built around your business.
          </h2>
          <p className="mt-5 leading-7 text-slate-300">
            You buy and own the computer and keep control of your data. We install AI at your business,
            tailor its training to your work and connect it to the software you use. No subscription required.
          </p>
          <p className="mt-4 leading-7 text-slate-300">
            Start with a free AI opportunity audit. Pick one task and we’ll show you a demo using sample records
            with private details removed.
          </p>
          <Link to={auditPath} className="mt-6 inline-flex items-center gap-3 rounded-lg bg-cyan-300 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-200">
            Request a free audit and demo <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="divide-y divide-white/15">
          <div className="pb-4">
            <a href={onSiteUrl} className={linkStyle}>On-Site AI <ArrowRight size={16} aria-hidden="true" /></a>
            <p className="leading-relaxed text-slate-300">Turn notes into estimates, draft customer follow-ups and check invoices on your own computer.</p>
          </div>
          <div className="py-4">
            <Link to={auditPath} className={linkStyle}>Custom automation <ArrowRight size={16} aria-hidden="true" /></Link>
            <p className="leading-relaxed text-slate-300">Connect two tools you already use. For example, copy approved ticket totals into your billing spreadsheet.</p>
          </div>
          <div className="pt-4">
            <a href="https://www.contractorpass.net/" className={linkStyle}>ContractorPass <ArrowRight size={16} aria-hidden="true" /></a>
            <p className="leading-relaxed text-slate-300">For contractors who need compliance tracking, keep crew credentials, insurance certificates and renewal dates together in the cloud.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
