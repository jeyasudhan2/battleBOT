import Model from "../Components/Model";
import React, { useState } from "react";
import { BiLayerPlus } from "react-icons/bi";


const BBNews = () => {
  const [openModel,setOpenModel]=useState(false); 
  
const isModel = ()=>{
  setOpenModel(true)
}
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }

    console.log('Form submitted:', formData);

    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };


  

  
  const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  width: '330px',
  margin: '0 auto',
  gap: '10px',
  padding:"20px",
  borderRadius:"10px",
  backgroundColor:"white",
  color:"black"


};

  return (
    <>
     <div className="bg-[#adb5bd] rounded-bl-[30px] rounded-br-[30px] flex flex-wrap overflow-x-hidden   text-black w-full min-h-screen  p-6">
      <div>
        <h1>NEWS</h1>
       
        <br/>
        <button className=" fixed right-4 bottom-4  bg-amber-50 rounded-[8px] border-2  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15p-1.54 shadow-xl/15 py-2 px-5  text-black text-2xl " onClick={isModel}><span><BiLayerPlus /></span></button>
      </div>
     { openModel&&(<Model isopenModel={openModel}  isCloseModel={()=>{setOpenModel(false)}} >
         <form className="animate-flipX inset-shadow-sm inset-shadow-stone-500  shadow-xl/15 " onSubmit={handleSubmit} style={formStyle}>
      <h2 className="text-2xl font-bold">MODEL</h2>
      
      <label>Name:</label>
      <input  className=" p-2 rounded border-2  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label>Email:</label>
      <input className=" p-2 rounded border-2  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label htmlFor="tarea">Message:</label>
      <textarea id="tarea" className=" p-2 rounded border-2  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15"
        name="message"
        value={formData.message}
        onChange={handleChange}
        required
      />

      <button className=" px-3 py-2.5 rounded  inset-shadow-sm inset-shadow-stone-500  shadow-xl/15 bg-black text-white" type="submit">Submit</button>
    </form>
      </Model>)}
      </div>
    </>
  );
};

export default BBNews;
