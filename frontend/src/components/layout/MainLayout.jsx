import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function MainLayout({ children }) {
  return (
    
    
    <div className="forge-app min-h-screen px-3 pb-24 pt-3 sm:px-5 sm:pt-5 md:pb-5 lg:p-6">
      <div
        className="mx-auto flex max-w-[1750px] flex-col items-start gap-4 md:flex-row md:gap-5"
      >
        <Sidebar />

        <main className="forge-canvas w-full min-w-0 flex-1 md:w-auto">
          <Navbar />

          <div className="forge-page mt-4">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
