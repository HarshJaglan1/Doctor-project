import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../Context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

function AddDoctors() {

const [docImg,setDocImg]=useState(false);
const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [pass,setPass]=useState("");
const [experience,setExperience]=useState("1 Year");
const [fees,setFee]=useState("");
const [about,setAbout]=useState("");
const [Speciality,setSpeciality]=useState("General Physician");
const [degree,setDegree]=useState("");
const [address1,setAddress1]=useState("");
const [address2,setAddress2]=useState("");

const {backendUrl,aToken}=useContext(AdminContext)



const onSubmitHandler = async (e) => {
  e.preventDefault();
  try {
    if (!docImg) {
      return toast.error("Please upload an image of the doctor.");
    }

    const formData = new FormData();
    formData.append("image", docImg);
    formData.append("name", name);
    formData.append("email", email);
    formData.append("pass", pass);
    formData.append("experience", experience);
    formData.append("fee", Number(fees));
    formData.append("about", about);
    formData.append("speciality", Speciality);
    formData.append("degree", degree);
    formData.append(
      "address",
      JSON.stringify({ line1: address1, line2: address2 })
    );

    const response = await axios.post(`${backendUrl}/api/admin/add-doctor`, formData, {
      headers: { aToken },
    });

    const { data } = response;

    if (data?.success) {
      toast.success(data.message || "Doctor added successfully!", {
        className: "bg-green-500 text-white",
      });
    } else {
      toast.error(data.message || "Something went wrong!");
    }
  } catch (error) {
    console.error("Error:", error);
    toast.error("An unexpected error occurred.");
  }
};


  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full ">
      <p className="mb-3 text-lg font-medium">Add Doctor</p>
      <div className=" bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll web ">
        <div className="flex items-center gap-4 mb-8">
          <label htmlFor="doc-img">
            <img className=" w-16 rounded-full bg-gray-100 cursor-pointer " src={docImg? URL.createObjectURL(docImg) :assets.upload_area} alt="" />
          </label>
          <input onChange={(e)=>setDocImg(e.target.files[0])} type="file" id="doc-img" hidden />
          <p>
            Upload Doctor <br /> Picture
          </p>
        </div>
        <div className="flex flex-col lg:flex-row items-start  gap-10 text-gray-600">
          <div className="w-full lg:flex-1 flex flex-col gap-4">
          
            <div className="flex-1 flex flex-col gap-1  ">
              <p>Doctor Name</p>
              <input onChange={(e)=>setName(e.target.value)} value={name} className="border rounded p-2" type="text" placeholder="Name" required />
            </div>
            <div className="flex-1 flex flex-col gap-1  ">
              <p>Doctor Email</p>
              <input onChange={(e)=>setEmail(e.target.value)} value={email} className="border rounded p-2" type="text" placeholder="Name" required />
            </div>
            <div className="flex-1 flex flex-col gap-1  ">
              <p>Doctor Password</p>
              <input onChange={(e)=>setPass(e.target.value)} value={pass} className="border rounded p-2" type="password" placeholder="Name" required />
            </div>
            <div className="flex-1 flex flex-col gap-1  ">
              <p>Doctor Experience</p>
              <select onChange={(e)=>setExperience(e.target.value)} value={experience} className="border rounded p-2" name="" id="">
                <option value="1 Year">1 Year</option>
                <option value="2 Year">2 Year</option>
                <option value="3 Year">3 Year</option>
                <option value="4 Year">4 Year</option>
                <option value="5 Year">5 Year</option>
                <option value="6 Year">6 Year</option>
                <option value="7 Year">7 Year</option>
                <option value="8 Year">8 Year</option>
                <option value="9 Year">9 Year</option>
                <option value="10 Year">10 Year</option>
              </select>
            </div>
          
          <div className="flex-1 flex flex-col gap-1  ">
            <p>Fees</p>
            <input onChange={(e)=>setFee(e.target.value)} value={fees} className="border rounded p-2" type="number" placeholder="fees" required />
          </div>
        </div>
        <div className="w-full lg:flex-1 flex flex-col gap-4">
          <div className="flex-1 flex flex-col gap-1  ">
            <p>Speciality</p>
            <select onChange={(e)=>setSpeciality(e.target.value)} value={Speciality} className="border rounded p-2" name="" id="">
              <option value="General Physician">General Physician</option>
              <option value="Gynecologist">Gynecologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="pediatricians">pediatricians</option>
              <option value="Neurologist">Neurologist</option>
              <option value="Gastroenterologist">Gastroenterologist</option>
            </select>
          </div>
          <div className="flex-1 flex flex-col gap-1  ">
            <p>Education</p>
            <input onChange={(e)=>setDegree(e.target.value)} value={degree} className="border rounded p-2" type="text" placeholder="Education" />
          </div>
          <div className="flex-1 flex flex-col gap-1  ">
            <p>Address</p>
            <input onChange={(e)=>setAddress1(e.target.value)} value={address1} className="border rounded p-2" type="text" placeholder="Address 1" required />
            <input onChange={(e)=>setAddress2(e.target.value)} value={address2} className="border rounded p-2" type="text" placeholder="Address 2" required />
          </div>
        </div>
      </div>
      <div >
            <p className="mt-4 mb-2 "> About Doctor</p>
            <textarea onChange={(e)=>setAbout(e.target.value)} value={about} className="w-full px-4 pt-2  border rounded" placeholder="Write about doctor" rows={5} required />
          </div>
          <button type="submit" className="bg-primary px-10 mt-2 py-3 text-white rounded-full">Add Doctor</button>
      </div>
      <div>
      
      </div>
    </form>
  );
}

export default AddDoctors;
