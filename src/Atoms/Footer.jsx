import React from "react";




const Footer = () => {
  const copyRightDate = new Date();
    let dates = copyRightDate.getUTCFullYear();
  

 

 



 
  return (
    <>
      <div className=" p-10 selection:bg-black selection:text-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4 ">Battle Bot Hub</h2>
              <p className="text-gray-400">Action-Entertaiment-Exsitement</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-stone-800 transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-stone-800 transition">
                    Menu
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-stone-800 transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-stone-800 transition">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-blue-500 transition">
                  Facebook
                </a>
                <a href="#" className="hover:text-pink-400 transition">
                  Instagram
                </a>
                <a href="#" className="hover:text-blue-300 transition">
                  Twitter
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
            © {dates} Battle Bot Hub. All rights reserved
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
