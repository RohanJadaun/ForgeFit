import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";

import MainLayout from "../components/layout/MainLayout";
import WeeklyActivity from "../components/dashboard/WeeklyActivity";
import WorkoutStreak from "../components/dashboard/WorkoutStreak";
import RecentWorkouts from "../components/dashboard/RecentWorkouts";
import NutritionSummary from "../components/dashboard/NutritionSummary";
import CoachChat from "../components/aiCoach/CoachChat";

import { fetchDashboard } from "../store/slices/dashboardSlice";
import { fetchLatestProgress } from "../store/slices/progressSlice";

function Dashboard() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.dashboard);
  const { latestProgress } = useSelector((state) => state.progress);
  const { stats, recentWorkouts, todayNutrition } = data || {};

  useEffect(() => {
    dispatch(fetchDashboard());
    dispatch(fetchLatestProgress());
  }, [dispatch]);

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.92fr)]">
          <section className="flex min-h-[380px] flex-col justify-between rounded-[30px] bg-[#f1f0ee] p-6 sm:p-8">
            <div>
              <p className="text-sm font-medium text-slate-500">Your fitness, in focus</p>
              <h1 className="mt-3 max-w-xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl">
                Let’s get<br className="hidden sm:block" /> stronger.
              </h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
                A clear view of your training, recovery, and daily progress.
              </p>
            </div>

            {loading && <p className="mt-4 text-sm text-slate-500" role="status">Loading your latest activity...</p>}
            {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600" role="alert">{error}</p>}

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 rounded-[24px] bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.13em] text-slate-500">This week</p>
                  <h2 className="mt-1 text-lg font-semibold text-slate-900">Your training summary</h2>
                </div>
                <span className="forge-summary-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"><Flame size={20} /></span>
              </div>
              <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100">
                <div className="pr-3">
                  <p className="text-xs text-slate-500">Calories</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">{stats?.weeklyCalories ?? "--"}</p>
                </div>
                <div className="px-3">
                  <p className="text-xs text-slate-500">Workouts</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">{stats?.totalWorkouts ?? "--"}</p>
                </div>
                <div className="pl-3">
                  <p className="text-xs text-slate-500">Weight</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">{latestProgress?.weight ?? "--"}</p>
                </div>
              </div>
            </motion.div>
          </section>

          <CoachChat />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <WeeklyActivity activity={data?.weeklyActivity || []} />
          </div>
          <WorkoutStreak stats={stats} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentWorkouts workouts={recentWorkouts || []} />
          <NutritionSummary nutrition={todayNutrition} />
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
