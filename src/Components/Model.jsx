import React from 'react'
import { BiWindowClose } from "react-icons/bi";


const Model = ({children ,isCloseModel,isopenModel}) => {
  return (
    <>
       {isopenModel && (
        <section className= "   text-amber-50 fixed flex items-center justify-center top-0 left-0 z-50 min-h-screen w-full  backdrop-brightness-25">
          <button
            className="p-2 scale-y-250   scale-x-250 text-white absolute right-5 top-5 cursor-pointer"
            onClick={isCloseModel}
          >
            <span>
              <BiWindowClose />
            </span>
          </button>
          {children}
        </section>
      )}
    </>
  )
}

export default Model