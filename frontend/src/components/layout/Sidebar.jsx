import { Link, NavLink } from "react-router-dom";
import {
  Home,
  Dumbbell,
  Apple,
  BarChart3,
  Bot,
  User,
  Activity,
} from "lucide-react";

function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/dashboard", icon: Home },
    { name: "Workouts", path: "/workouts", icon: Dumbbell },
    { name: "Nutrition", path: "/nutrition", icon: Apple },
    { name: "Progress", path: "/progress", icon: BarChart3 },
    { name: "AI Coach", path: "/ai-coach", icon: Bot },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <>
    <aside className="forge-sidebar sticky top-6 hidden w-64 shrink-0 self-start md:block">
      <div
        className="
        forge-sidebar-panel
        rounded-[30px]
        p-5
        "
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="forge-brand-mark flex h-10 w-10 items-center justify-center rounded-full">
            <Activity
              size={20}
              className="text-white"
            />
          </div>

          <div>
            <h1 className="text-xl font-semibold tracking-tight text-white">
              ForgeFit
            </h1>

            <p className="text-xs text-white/55">
              Train smarter.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-8 space-y-2">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `forge-nav-link flex items-center gap-3 px-3 h-11 rounded-full transition-all duration-300 text-sm font-medium ${
                    isActive
                      ? "is-active text-white"
                      : "text-white/60 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Daily Goal */}
        <div className="mt-8">
          <div className="forge-goal-panel rounded-3xl p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white">
                Daily Goal
              </h3>

              <span className="forge-accent-text font-bold">
                80%
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="forge-goal-progress h-full w-4/5 rounded-full"></div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between text-sm">
              <span className="text-white/55">
                  Calories
                </span>

              <span className="font-medium text-white">
                  2150
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
              <span className="text-white/55">
                  Workout
                </span>

              <span className="font-medium text-white">
                  45 min
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
              <span className="text-white/55">
                  Water
                </span>

              <span className="font-medium text-white">
                  6 / 8
                </span>
              </div>
            </div>

            <Link
              to="/progress"
              className="
              mt-4
              flex
              h-11
              w-full
              items-center
              justify-center
              rounded-xl
              forge-goal-button
              text-white
              font-medium
              hover:bg-blue-700
              transition
              "
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </aside>
    <nav aria-label="Main navigation" className="forge-mobile-nav fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t px-1 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            aria-label={item.name}
            className={({ isActive }) => `flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg py-1 text-[10px] font-medium leading-tight transition ${isActive ? "forge-accent-text" : "text-slate-500"}`}
          >
            <Icon size={19} aria-hidden="true" />
            <span className="truncate">{item.name}</span>
          </NavLink>
        );
      })}
    </nav>
    </>
  );
}

export default Sidebar;
