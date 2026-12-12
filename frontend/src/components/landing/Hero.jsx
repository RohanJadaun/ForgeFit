import { motion } from "framer-motion";
import { Activity, ArrowRight, BrainCircuit, Play, Target, TrendingUp } from "lucide-react";
import Navbar from "./Navbar";

const highlights = [
  { icon: BrainCircuit, text: "Insights shaped around your training" },
  { icon: TrendingUp, text: "See your progress build week by week" },
  { icon: Target, text: "Plans that stay focused on your goals" },
];

function Hero() {
  return (
    <section className="forge-landing-hero px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-20">
      <div className="forge-landing-shell mx-auto max-w-[1440px] overflow-hidden rounded-[30px] px-5 pb-5 pt-2 sm:rounded-[38px] sm:px-8 sm:pb-8 lg:px-10 lg:pb-10">
        <Navbar />

        <div className="grid items-end gap-8 pb-8 pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-10 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
              <span className="forge-live-dot h-2 w-2 rounded-full" />
              A clearer way to train
            </p>
            <h1 className="max-w-3xl font-serif text-[3.4rem] font-medium leading-[0.98] tracking-[-0.055em] text-[#111315] sm:text-6xl lg:text-[5.35rem]">
              Train smarter.<br />
              Get stronger.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Workouts, nutrition, and progress in one place, with coaching that adapts to the habits you build.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/register" className="forge-landing-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white">
                Get started <ArrowRight size={17} />
              </a>
              <a href="#dashboard-preview" className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/55 px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-white">
                <Play size={16} /> Explore the app
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-6">
            {highlights.map(({ icon: Icon, text }, index) => (
              <motion.article
                key={text}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + index * 0.1, duration: 0.45 }}
                className="forge-highlight-card flex min-h-36 flex-col justify-between rounded-[22px] p-5 sm:min-h-44 sm:p-5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-slate-900"><Icon size={18} /></span>
                <p className="mt-7 max-w-[17rem] text-sm font-medium leading-5 text-slate-900">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.22, duration: 0.6 }}
          className="forge-landing-visual relative min-h-[370px] overflow-hidden rounded-[24px] sm:min-h-[480px] sm:rounded-[30px] lg:min-h-[560px]"
          aria-label="ForgeFit workout and progress preview"
        >
          <div className="forge-visual-glow forge-visual-glow-one" />
          <div className="forge-visual-glow forge-visual-glow-two" />
          <div className="absolute inset-0 opacity-30" aria-hidden="true">
            <svg viewBox="0 0 1440 560" preserveAspectRatio="none" className="h-full w-full">
              <path d="M0 390 C180 360 220 430 360 390 S560 290 700 340 880 430 1030 340 1240 250 1440 270" fill="none" stroke="white" strokeWidth="2" />
              <path d="M0 425 C180 395 220 465 360 425 S560 325 700 375 880 465 1030 375 1240 285 1440 305" fill="none" stroke="white" strokeWidth="1" strokeDasharray="5 10" />
            </svg>
          </div>

          <div className="relative flex min-h-[370px] flex-col justify-between p-6 sm:min-h-[480px] sm:p-9 lg:min-h-[560px] lg:p-12">
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                <Activity size={14} /> ForgeFit training overview
              </div>
              <span className="hidden rounded-full border border-white/20 bg-black/10 px-4 py-2 text-xs text-white/80 backdrop-blur-md sm:inline-flex">A little progress, every day</span>
            </div>

            <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_250px] sm:items-end lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="max-w-xl text-white">
                <p className="text-sm font-medium text-white/70">Your next session</p>
                <h2 className="mt-2 font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">Make today<br />count.</h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/75">Build momentum with a plan that brings your training and recovery together.</p>
              </div>

              <div className="rounded-[22px] border border-white/20 bg-[#101819]/55 p-5 text-white shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/60">Weekly activity</p>
                    <p className="mt-1 text-2xl font-semibold">4 <span className="text-sm font-normal text-white/65">sessions</span></p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime-300 text-slate-900"><TrendingUp size={20} /></div>
                </div>
                <div className="mt-5 flex h-14 items-end gap-2" aria-hidden="true">
                  {[38, 58, 44, 82, 61, 100, 72].map((height, index) => <span key={index} className={`flex-1 rounded-full ${index === 5 ? "bg-lime-300" : "bg-white/30"}`} style={{ height: `${height}%` }} />)}
                </div>
                <div className="mt-3 flex justify-between text-[10px] uppercase tracking-wider text-white/50"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-slate-600 sm:text-sm">
          <span>Train consistently. See what changes.</span>
          <span className="font-medium">Workouts · Nutrition · Progress · Coaching</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
