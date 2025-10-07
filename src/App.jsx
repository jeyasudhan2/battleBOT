import React from "react";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import BBHome from "./pages/BBHome";
import BBLive from "./pages/BBLive";
import BBMatchLISt from "./pages/BBMatchLISt";
import BBNews from "./pages/BBNews";
import BBScoreBoards from "./pages/BBScoreBoards";
import BBUpcomming from "./pages/BBUpcomming";
import BBFeaturedMatch from "./pages/BBFeaturedMatch";
import Navbar from "./Atoms/Navbar";
import Footer from "./Atoms/Footer";
import UserLayout from "./layout/UserLayout";
import BBtournamentScore from "./pages/BBtournamentScore";
import BBchampionTournament from "./pages/BBchampionTournament";
import BB404Page from "./pages/BB404Page";
import { lazy, Suspense } from "react";

const App = () => {
    const BBLive = lazy(() => import('./pages/BBLive'));
  const BBNews = lazy(() => import('./pages/BBNews'));
  const BBMatchLISt = lazy(() => import('./pages/BBMatchLISt'));
  const BBHome = lazy(() => import("./pages/BBHome"));
  const BBUpcomming = lazy(() => import("./pages/BBUpcomming"));
  
  return (
    <>
      <Suspense fallback={<div className="h-screen flex justify-center items-center ">
       <div className="w-10 h-10 border-4 border-blue-500 border-dashed rounded-full animate-spin border-t-transparent"></div>
      </div>}>
        <Routes>
          <Route element={<UserLayout />}>
            <Route path="/" element={<BBHome />} />
            <Route path="/live" element={<BBLive />} />
            <Route path="/news" element={<BBNews />} />
            <Route path="/matchlist" element={<BBMatchLISt />} />
            <Route path="/upcomming" element={<BBUpcomming />} />
            <Route path="/scoreboard" element={<BBScoreBoards />}>
              <Route
                path="/scoreboard/tournament"
                element={<BBtournamentScore />}
              />
              <Route
                path="/scoreboard/championship"
                element={<BBchampionTournament />}
              />
            </Route>
            <Route path="/featurematch" element={<BBFeaturedMatch />} />
          </Route>
          <Route  path="*" element={<BB404Page />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
