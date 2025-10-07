import React, { useState, useRef, useEffect } from "react";

const DropdownMenu = ({ label = "Menu ▾", children }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={menuRef} className="relative inline-block text-left">
      <div>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex justify-center w-full rounded-md"
          aria-haspopup="true"
          aria-expanded={open}
        >
          {label}
        </button>
      </div>

      {open && (
        <div className="origin-top-right absolute right-[2] mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
          <div className=" flex flex-col" onClick={() => setOpen(false)}>
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;
