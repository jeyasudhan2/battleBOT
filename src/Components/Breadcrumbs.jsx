import React, { Fragment , useEffect, useState } from "react";
import { Link, useLocation, } from "react-router-dom";

const Breadcrumbs = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Format time (e.g., HH:MM:SS)
  const formattedTime = time.toLocaleTimeString();
  const Location = useLocation();
  // console.log(Location.pathname.split('/'))

  const BreadCrumbs = Location.pathname
    .split("/")
    .filter((value) => value !== ""); // it method refer to the location like ["",/pathaname.pathname] it used to remove extra space and even split
  console.log(BreadCrumbs);
  return (
    <>
      <div className="w-full  text-amber-50  bg-black flex justify-between items-center">
        <div  className="">
          {BreadCrumbs.map((item, idx) => (
            <Link  key={idx} to={item}>
              {item} /{" "}
            </Link>
          ))}
        </div>
        <div>
          <h1 className="text-3xl bg-black text-white rounded">
            {formattedTime}
          </h1>
        </div>
      </div>
    </>
  );
};

export default Breadcrumbs;
