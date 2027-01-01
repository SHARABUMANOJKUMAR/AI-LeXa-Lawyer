import React from "react";
import { Link } from "react-router-dom";
import { Scale, MessageSquare, FileText, Shield, ArrowRight, CheckCircle, AlertTriangle, Phone, Landmark, Smartphone, HeartHandshake, Wallet, SearchCheck, FolderCheck, ListChecks, Sparkles, BadgeIndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/Layout";

const problems = [
  { icon: Wallet, title: "UPI / Online Money Fraud", telugu: "Money poyinda?", desc: "1930 ki call, cybercrime complaint, bank steps — clear checklist.", color: "from-orange-500 to-rose-500", bg: "bg-orange-50" },
  { icon: Shield, title: "Harassment / Threats", telugu: "Bediristunnara?", desc: "Messages save cheyandi, evidence list, complaint draft ready.", color: "from-violet-500 to-fuchsia-500", bg: "bg-violet-50" },
  { icon: Smartphone, title: "Theft / Lost Phone", telugu: "Phone poyinda?", desc: "IMEI, bill, last location — police complaint format simple ga.", color: "from-sky-500 to-blue-600", bg: "bg-sky-50" },
  { icon: SearchCheck, title: "Money Not Returned", telugu: "Dabbulu ivvatleda?", desc: "Proofs organize chesi, notice / complaint next step telusukondi.", color: "from-emerald-500 to-teal-500", bg: "bg-emerald-50" },
  { icon: HeartHandshake, title: "Family Safety", telugu: "Safety first", desc: "Danger unte mundu 112. Tarvata legal-aid route clear ga.", color: "from-pink-500 to-red-500", bg: "bg-pink-50" },
];

const steps = [
  { n: "1", title: "Mee problem cheppandi", desc: "Telugu leda English lo, simple words lo story cheppandi.", color: "from-orange-500 to-amber-400" },
  { n: "2", title: "Evidence checklist", desc: "Em save cheyali, em teesukellali — okka clear list.", color: "from-violet-500 to-purple-500" },
  { n: "3", title: "FIR / Complaint draft", desc: "Mee facts tho matrame draft. Sections police / advocate decide chestaru.", color: "from-sky-500 to-cyan-400" },
  { n: "4", title: "Correct route", desc: "112, 1930, cybercrime.gov.in, police station, Tele-Law 14454.", color: "from-emerald-500 to-green-400" },
];

const packs = [
  { name: "Free", price: "₹0", items: ["Legal information", "1 basic checklist", "Emergency routes"], color: "border-emerald-300 bg-emerald-50" },
  { name: "FIR Draft Pack", price: "₹49", items: ["Complaint draft PDF", "Evidence list", "Station steps"], color: "border-orange-400 bg-orange-50 ring-2 ring-orange-200", tag: "Most useful" },
  { name: "Draft + Follow-up", price: "₹99", items: ["Draft pack anni", "Follow-up diary", "Reminders"], color: "border-violet-300 bg-violet-50" },
];

const Index: React.FC = () => (
  <Layout>
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-rose-50 to-violet-100" />
      <div className="blob w-96 h-96 bg-orange-300/50 -top-24 -left-24" />
      <div className="blob w-96 h-96 bg-violet-300/50 top-40 -right-24" />
      <div className="blob w-72 h-72 bg-sky-300/50 bottom-0 left-1/3" />
      <div className="container mx-auto px-4 relative pt-14 pb-16 md:pt-24 md:pb-24 text-center">
        <Badge className="mb-5 rounded-full bg-white text-violet-700 border border-violet-200 px-4 py-1.5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 mr-1" /> FIR-first • Telugu-first • Evidence-first
        </Badge>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-slate-900 max-w-4xl mx-auto">
          Police station ki velle mundu,
          <span className="block bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600 bg-clip-text text-transparent">mee complaint ready.</span>
        </h1>
        <p className="mt-6 text-base md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          AI LeXa Lawyer common people ki legal information simple ga cheptundi — evidence checklist, FIR / complaint draft, correct next step. Lawyer ni replace cheyadu.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/chat"><Button size="xl" className="w-full sm:w-auto rounded-2xl h-14 px-8 bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-300 hover:scale-[1.02] transition-transform font-bold"><MessageSquare className="w-5 h-5 mr-2" /> Problem cheppandi<ArrowRight className="w-5 h-5 ml-2" /></Button></Link>
          <Link to="/case-intake"><Button size="xl" variant="outline" className="w-full sm:w-auto rounded-2xl h-14 px-8 bg-white border-violet-300 text-violet-700 hover:bg-violet-50 font-bold"><FileText className="w-5 h-5 mr-2" /> FIR draft start cheyi</Button></Link>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2 text-sm font-semibold">
          <a href="tel:112" className="inline-flex items-center gap-1.5 rounded-full bg-red-500 text-white px-4 py-2 shadow"><Phone className="w-4 h-4" /> Danger: 112</a>
          <a href="tel:1930" className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 text-white px-4 py-2 shadow"><Wallet className="w-4 h-4" /> Money fraud: 1930</a>
          <a href="tel:14454" className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 text-white px-4 py-2 shadow"><Landmark className="w-4 h-4" /> Tele-Law: 14454</a>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge className="mb-3 rounded-full bg-orange-100 text-orange-700 border-0">Mundu 5 problems matrame</Badge>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-slate-900">Mee problem <span className="bg-gradient-to-r from-violet-600 to-sky-500 bg-clip-text text-transparent">edi?</span></h2>
          <p className="text-slate-500 mt-3">Narrow ga start chesthe answers correct ga, trust strong ga untundi.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((p) => { const Icon = p.icon; return (
            <Link key={p.title} to="/chat" className={`group rounded-3xl ${p.bg} border border-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all p-6`}>
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}><Icon className="w-7 h-7 text-white" /></div>
              <p className="mt-4 text-sm font-bold text-slate-500">{p.telugu}</p>
              <h3 className="font-display text-xl font-bold text-slate-900">{p.title}</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">{p.desc}</p>
              <span className="inline-flex items-center mt-4 text-sm font-bold text-violet-700">Start cheyi <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" /></span>
            </Link>); })}
          <Link to="/resources" className="group rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-sky-500 text-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all p-6">
            <Scale className="w-12 h-12" />
            <h3 className="font-display text-xl font-bold mt-4">Legal Resources</h3>
            <p className="text-white/85 text-sm mt-2">BNS, BNSS, Constitution — official sources tho telusukondi.</p>
            <span className="inline-flex items-center mt-4 text-sm font-bold">Chudandi <ArrowRight className="w-4 h-4 ml-1" /></span>
          </Link>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 bg-gradient-to-br from-violet-50 via-white to-sky-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <Badge className="mb-3 rounded-full bg-violet-100 text-violet-700 border-0">10 minutes lo ready</Badge>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-slate-900">Ela work avutundi?</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <div key={s.n} className="rounded-3xl bg-white border border-slate-100 shadow-md p-6 hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.color} text-white font-display font-extrabold text-xl flex items-center justify-center shadow-lg`}>{s.n}</div>
              <h3 className="font-display text-lg font-bold text-slate-900 mt-4">{s.title}</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">{s.desc}</p>
            </div>))}
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-4 text-sm font-semibold text-slate-700">
          {["True facts matrame ivvandi", "Draft sign chese mundu full ga chadavandi", "Sections final ga police / advocate decide chestaru"].map((t) => (
            <div key={t} className="flex items-center gap-2 rounded-2xl bg-white border border-emerald-100 px-4 py-3 shadow-sm"><CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />{t}</div>))}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-10">
          <Badge className="mb-3 rounded-full bg-emerald-100 text-emerald-700 border-0"><BadgeIndianRupee className="w-3.5 h-3.5 mr-1" /> Simple pricing test</Badge>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-slate-900">Free ga start cheyi</h2>
          <p className="text-slate-500 mt-3">Emergency guidance ki eppudu charge cheyam. FIR registration / money return guarantee ledu.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {packs.map((p) => (
            <div key={p.name} className={`relative rounded-3xl border-2 ${p.color} p-6 shadow-md`}>
              {p.tag && <span className="absolute -top-3 right-5 rounded-full bg-orange-500 text-white text-xs font-bold px-3 py-1">{p.tag}</span>}
              <h3 className="font-bold text-slate-700">{p.name}</h3>
              <p className="font-display text-4xl font-extrabold text-slate-900 mt-2">{p.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">{p.items.map((i) => <li key={i} className="flex gap-2"><ListChecks className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
            </div>))}
        </div>
      </div>
    </section>

    <section className="pb-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto rounded-3xl border border-amber-200 bg-amber-50 p-6 flex gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
          <p className="text-sm text-amber-900 leading-relaxed"><strong>Legal Disclaimer:</strong> AI LeXa legal information matrame istundi, legal advice kaadu. Advocate tho attorney-client relationship ledu. Mee case kosam qualified advocate ni consult cheyandi. Immediate danger unte 112 ki call cheyandi.</p>
        </div>
        <div className="relative overflow-hidden max-w-5xl mx-auto mt-10 rounded-[2rem] bg-gradient-to-br from-orange-500 via-rose-500 to-violet-600 p-10 md:p-14 text-center text-white shadow-2xl">
          <FolderCheck className="w-12 h-12 mx-auto mb-4" />
          <h2 className="font-display text-3xl md:text-5xl font-extrabold">Bayapadakandi. Mundu ready avvandi.</h2>
          <p className="text-white/90 mt-3 max-w-xl mx-auto">Mee story, evidence, draft, next step — anni okka chota clear ga.</p>
          <Link to="/chat"><Button size="xl" className="mt-7 rounded-2xl h-14 px-8 bg-white text-rose-600 hover:bg-white/95 font-extrabold shadow-lg">Ippude start cheyi<ArrowRight className="w-5 h-5 ml-2" /></Button></Link>
        </div>
      </div>
    </section>
  </Layout>
);
export default Index;
