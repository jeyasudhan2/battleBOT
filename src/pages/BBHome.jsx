import { useEffect, useState, useRef } from "react";
import Model from "../Components/Model";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import "../index.css";
import { useNavigate } from "react-router-dom";
import World_wide_match from "./Datas/Worldwide";
import React from 'react'
import ReactPlayer from 'react-player'

const BBHome = () => {
  // login form style
  const formStyle = {
    display: "flex",
    flexDirection: "column",
    width: "330px",
    margin: "0 auto",
    gap: "10px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "white",
    color: "black",
  };
  // live Time
  const MATCH_KEY = "matchStartTime";
  const one_HOURS_MS = 1 * 60 * 60 * 1000;
  // const TWO_DAY_MATCH_MS = 96 * 60 * 60 * 1000;

  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    // Check if match start time already saved
    let matchStart = localStorage.getItem(MATCH_KEY);

    if (!matchStart) {
      // If not, set it to 3 hours from now
      matchStart = Date.now() + one_HOURS_MS;
      localStorage.setItem(MATCH_KEY, matchStart);
      // localStorage.setItem(MATCH_KEY, matchStart);
    }

    const matchStartTime = parseInt(matchStart);

    const updateCountdown = () => {
      const now = Date.now();
      const diff = Math.max(0, matchStartTime - now);
      setTimeLeft(Math.floor(diff / 1000));
    };

    updateCountdown(); // run once on load

    const timer = setInterval(() => {
      updateCountdown();
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, []);
  const FormateTime = formatTime(timeLeft);

  // useNavigae
  const navigate = useNavigate();

  //live tour section img/ asset
  // const liveTourSection =[
  //   "src/assets/91hq5zuu4l._ri_.webp",
  //   "src/assets/hq720.jpg",
  //   "src/assets/images (3).jpg",
  //   "src/assets/danny_battlebots-scaled.webp"

  // ]

  const tours = [
    {
      title: "LALIGA 2025-26",
      date: "15 Aug - 24 May, 2026",
      image: "src/assets/91hq5zuu4l._ri_.webp",
    },
    {
      title: "F1 SINGAPORE AIRLINES...",
      date: "03 Oct - 05 Oct, 2025",
      image: "src/assets/hq720.jpg",
    },
    {
      title: "Afghanistan and Bangladesh...",
      date: "02 Oct - 14 Oct, 2025",
      image: "src/assets/images (3).jpg",
    },
    {
      title: "Carabao Cup 2025-2026",
      date: "12 Aug - 12 Apr, 2026",
      image: "src/assets/danny_battlebots-scaled.webp",
    },
    {
      title: "UEFA Women's Champions...",
      date: "07 Oct - 30 May, 2026",
      image: "src/assets/danny_battlebots-scaled.webp",
    },
  ];

  // highlight video array of object
  const liveMatches = [
    {
      id: 1,
      title: "Asia Cup 2025",
      matchType: "BattleBot",
      teams: ["India", "Pakistan"],
      score: ["2", "3"],
      startTime: "Match Over",
      status: "Finished",
      isLive: false,
      image: "/src/assets/1111.jpg",
      // LiveTime: FormateTime,
    },
    {
      id: 2,
      title: "Champions League Final",
      matchType: "BattleBot",
      teams: ["Real Madrid", "Man City"],
      score: ["1", "1"],
      startTime: "Match Over",
      status: "Finished",
      isLive: true,

      image: "/src/assets/1112.jpg",
    },
    {
      id: 3,
      title: "Asia Cup Promo",
      matchType: "BattleBot",
      teams: ["America", "Mexico"],
      score: ["1", "1"],
      startTime: "Match Over",
      status: "Finished",
      isLive: false,
      image: "/src/assets/1113.jpg",
    },
    {
      id: 4,
      title: "LALIGA 2025-26",
      matchType: "BattleBot",
      teams: ["Tafe CF", "Leva"],
      score: ["1", "1"],
      startTime: "Match Over",
      status: "Finished",
      isLive: false,
      image: "/src/assets/1112.jpg",
    },
    {
      id: 5,
      title: "Premier League Matchday 3",
      matchType: "BattleBot",
      teams: ["Chelsea", "Liverpool"],
      score: ["0", "2"],
      startTime: "Match Over",
      status: "Finished",
      isLive: true,
      image: "src/assets/1112.jpg",
    },
    {
      id: 6,
      title: "Serie A Clash",
      matchType: "BattleBot",
      teams: ["AC Milan", "Juventus"],
      score: ["1", "2"],
      startTime: "Match Over",
      status: "Finished",
      isLive: true,
      image: "/src/assets/1111.jpg",
    },
    {
      id: 7,
      title: "Bundesliga Top Match",
      matchType: "BattleBot",
      teams: ["Bayern", "Dortmund"],
      score: ["3", "3"],
      startTime: "Match Over",
      status: "Finished",
      isLive: true,
      image: "/src/assets/1113.jpg",
    },
    {
      id: 8,
      title: "French Derby",
      matchType: "BattleBot",
      teams: ["PSG", "Lyon"],
      score: ["2", "0"],
      startTime: "Match Over",
      status: "Finished",
      isLive: false,
      image: "/src/assets/1112.jpg",
    },
    {
      id: 9,
      title: "MLS Showdown",
      matchType: "BattleBot",
      teams: ["LA Galaxy", "NYC FC"],
      score: ["1", "1"],
      startTime: "Match Over",
      status: "Finished",
      isLive: true,
      image: "/src/assets/1111.jpg",
    },
    {
      id: 10,
      title: "Copa America Opener",
      matchType: "BattleBot",
      teams: ["Brazil", "Argentina"],
      score: ["2", "2"],
      startTime: "Match Over",
      status: "Finished",
      isLive: true,
      image: "/src/assets/1113.jpg",
    },
    {
      id: 11,
      title: "LALIGA 2025-26",
      matchType: "BattleBot",
      teams: ["Getafe", "Levante"],
      score: ["1", "1"],
      startTime: "Match Over",
      status: "Finished",
      isLive: true,
      image: "/src/assets/1112.jpg",
    },
    {
      id: 12,
      title: "Europa League Semi-Final",
      matchType: "BattleBot",
      teams: ["Roma", "Sevilla"],
      score: ["1", "2"],
      startTime: "Match Over",
      status: "Finished",
      isLive: false,
      image: "/src/assets/1111.jpg",
    },
    {
      id: 13,
      title: "Super Cup",
      matchType: "BattleBot",
      teams: ["Man United", "Chelsea"],
      score: ["3", "2"],
      startTime: "Match Over",
      status: "Finished",
      isLive: false,
      image: "/src/assets/1112.jpg",
    },
    {
      id: 14,
      title: "Asian Games",
      matchType: "BattleBot",
      teams: ["South Korea", "Japan"],
      score: ["1", "0"],
      startTime: "Match Over",
      status: "Finished",
      isLive: true,
      image: "/src/assets/1113.jpg",
    },
    {
      id: 15,
      title: "FA Cup Final",
      matchType: "BattleBot",
      teams: ["Arsenal", "Tottenham"],
      score: ["0", "1"],
      startTime: "Match Over",
      status: "Finished",
      isLive: false,
      image: "/src/assets/1111.jpg",
    },
  ];

  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  // opem model
  const [openModel, setOpenModel] = useState(false);

  const HeroBannerImg = [
    "/src/assets/Battlebots-01-Sawblaze-01.jpg",
    "/src/assets/BattleBotsLogo.webp",
    "/src/assets/battlebots-big.avif",
    "/src/assets/f44acd5cb5ab05d3829bf6263853d39607a6179b.webp",
    "/src/assets/battle-bot-3d-editable-text-600nw-2191837605.webp",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let timer;
    let modelShow = localStorage.getItem("OpenModel");
    if (!modelShow) {
      timer = setTimeout(() => {
        setOpenModel(true);
        localStorage.setItem("OpenModel", "true");
      }, 10000);
    }
    return () => {
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const Interval = setInterval(() => {
      setCurrentIndex((pre) => (pre += 1) % HeroBannerImg.length); // it method like ah 5%5 == 0 image index(0) image show
    }, 5000);
    return () => clearInterval(Interval);
  }, []);

  return (
    <>
      <div className="bg-[#adb5bd]  rounded-bl-[30px] rounded-br-[30px] flex flex-wrap      text-black w-full min-h-screen  overflow-y-auto p-6">
        <div className="relative w-full  h-[550px]  rounded-2xl  overflow-hidden flex transition-transform duration-700 ease-in-out">
          <div
            className="flex transition-transform rounded-2xl   duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {HeroBannerImg.map((img, index) => (
              <img
                key={index}
                src={img}
                className="w-full flex-shrink-0  rounded-2xl object-fill h-[500px]"
                alt={`Slide ${index}`}
              />
            ))}
          </div>
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {HeroBannerImg.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-9 h-[3px]  ${
                  currentIndex === index ? "bg-white" : "bg-black"
                }`}
              ></button>
            ))}
          </div>
        </div>

        <section className="w-full">
          <div className="bg-black rounded p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2.5 ml-2">
                <div className="w-1 h-6 bg-orange-400"></div>
                <span className="text-xl font-bold text-white">HighLight</span>
              </div>
              <button
                onClick={() => navigate("/matchlist")}
                className="text-orange-600 text-sm font-semibold hover:underline mr-3"
              >
                SEE ALL
              </button>
            </div>

            {/* Scroll buttons */}
            <div className="relative group">
              <button
                onClick={scrollLeft}
                className="absolute w-[50px] h-[50px] skew-x-12 hover:shadow-xl/20 -left-2 top-1/2 -translate-y-1/2 text-3xl bg-white text-black shadow p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
              >
                <IoIosArrowBack />
              </button>
              <button
                onClick={scrollRight}
                className="absolute w-[50px] h-[50px] -skew-x-12 hover:shadow-xl/20 -right-2 top-1/2 -translate-y-1/2 text-3xl bg-white text-black shadow p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
              >
                <IoIosArrowForward />
              </button>

              {/* Scrollable carousel */}
              <div
                ref={scrollRef}
                className="flex items-center justify-start gap-4 overflow-x-auto scroll-smooth thin-scrollbar px-4"
              >
                {liveMatches.map((match) => (
                  <div
                    key={match.id}
                    className="min-w-[340px] bg-white rounded shadow hover:shadow-lg transition overflow-hidden"
                  >
                    <div className="relative">
                      <img
                        src={match.image}
                        alt={match.title}
                        className="w-full h-[140px] object-cover transform transition duration-300 hover:scale-105"
                      />
                      {match.isLive && (
                        <span className="-skew-x-12 absolute top-2 left-2 bg-white text-black text-xs font-semibold px-2 py-1">
                          {`WATCH IN ${match.status}`}
                        </span>
                      )}
                      <div className="-skew-x-12 absolute bottom-2 left-0 text-sm px-3 py-1 font-mono bg-black text-white">
                        {match.LiveTime}
                      </div>
                    </div>

                    <div className="p-3">
                      <p className="text-sm text-gray-600">
                        {match.matchType} • {match.title}
                      </p>
                      {match.teams?.length === 2 && (
                        <div className="my-2 flex justify-between">
                          <div>
                            <p className="font-medium">{match.teams[0]}</p>
                            <p className="font-medium">{match.teams[1]}</p>
                          </div>
                          {match.score && (
                            <div>
                              <p className="text-sm text-right text-gray-600">
                                {match.score[0]}
                              </p>
                              <p className="text-sm text-right text-gray-600">
                                {match.score[1]}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                      <p className="text-sm text-gray-600">{match.startTime}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className=" saira bg-gray-200 mt-4 py-4  px-4 ">
          <div className=" max-w-[89em] mx-auto flex">
            {/* Header */}
            <div className=" w-[250px] ml-18  mb-5 flex flex-col justify-center items-center">
              <div className="mb-5">
                <p className="text-3xl italic text-gray-600 font-semibold uppercase">
                  POPULR
                </p>
                <h2 className="text-xl ml-7 italic font-bold text-gray-600">
                  LIVE STREAMING
                </h2>
                <h2 className="text-5xl  italic font-bold text-gray-600">
                  TOUR
                </h2>
              </div>
              <button
                onClick={() => {
                  navigate("matchlist");
                }}
                className="mt-0 mr-8 bg-orange-500 hover:bg-orange-600 text-[13px] text-white font-semibold px-4 py-1 rounded"
              >
                SEE FULL SCHEDULE
              </button>
            </div>

            {/* Card Section */}
            <div className="flex gap-5 overflow-x-auto pb-4">
              {tours.map((tour, index) => (
                <div
                  key={index}
                  className="w-[250px]  bg-gray-200  overflow-hidden "
                >
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full  hover:scale-105  duration-150 h-70 object-center"
                  />
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-gray-800 truncate">
                      {tour.title}
                    </h3>
                    <p className="text-xs text-gray-500">{tour.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-gray-200 w-full min-h-[390px] mt-7 px-4 ">
          <div className="  saira  mx-auto my-10 ">
            <div className="text-[14px] lg:text-2xl  pl-6  flex items-start justify-start   ">
              {" "}
              <div className="w-1 h-7  bg-amber-700 mr-2 "></div>WORLD WIDE
              MATCH
            </div>
            <div className="grid [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))] gap-6 justify-items-center mt-2 ">
              {World_wide_match.map((item) => (
                <div
                  className=" grid place-items-center w-full max-w-[290px] min-h-[166px]  "
                  key={item.id}
                >
                  <div className=" relative transition   overflow-hidden">
                    <ReactPlayer  className="   w-[290px] h-[166px]  rounded-[5px] object-center bg-contain transform transition duration-300 hover:scale-105 "src={item.video} />
                  <span className="absolute text-amber-400  bottom-2 px-1.5 transform -skew-x-7 left-3.5 bg-black ">{item.TimeLine}</span>
                  </div>
                  <p className="mt-2 text-center text-sm font-medium">{item.Match_Title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {openModel && (
        <Model
          isopenModel={openModel}
          isCloseModel={() => {
            setOpenModel(false);
          }}
        >
          <form
            className="animate-flipX inset-shadow-sm inset-shadow-stone-500  shadow-xl/15 "
            onSubmit={(e) => {
              e.preventDefault();
              setOpenModel(false);
            }}
            style={formStyle}
          >
            <h2 className="text-2xl text-center tracking-tighter font-serif font-medium">
              LOGIN
            </h2>

            <label>Name:</label>
            <input
              className=" p-2 rounded border-2  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15"
              type="text"
              name="name"
              required
            />

            <label>Email:</label>
            <input
              className=" p-2 rounded border-2  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15"
              type="email"
              name="email"
              required
            />
            <label>Password:</label>
            <input
              className=" p-2 rounded border-2  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15"
              type="password"
              name="password"
              required
            />

            <button
              className=" px-3 py-2.5 rounded  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15 bg-black text-white"
              type="submit"
            >
              Submit
            </button>
          </form>
        </Model>
      )}
    </>
  );
};

export default BBHome;
