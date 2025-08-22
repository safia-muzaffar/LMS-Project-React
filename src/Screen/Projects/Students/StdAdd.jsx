import React, { useState } from "react";
import CustomDrawer from "../../Drawer";
import { db } from "../../../config/firebase";
import { addDoc, collection } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const StdAdd = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    class: "",
    gender: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "student"), formData);
      toast.success("Student added successfully!"); // show success toast
      setTimeout(() => {
        navigate("/std/list"); // navigate back to student list
      }, 1500); // wait 1.5s to show toast
    } catch (error) {
      console.error(error);
      toast.error("Failed to add student!");
    }
  };

  return (
    <>
      <CustomDrawer />
      <ToastContainer position="top-right" autoClose={3000} />

      <div style={{ marginTop: "2.5rem" }}>
        <h1
          className="text-[2.5rem] p-[2rem]"
          style={{ textAlign: "center" }}
        >
          Student Registration Form
        </h1>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          {/* First Name */}
          <div className="grid md:grid-cols-2 md:gap-6">
            <div className="relative z-0 w-full mb-5 group">
              <input
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
                type="text"
                name="floating_first_name"
                id="floating_first_name"
                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                placeholder=" "
                required
              />
              <label
                htmlFor="floating_first_name"
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600"
              >
                First name
              </label>
            </div>

            {/* Last Name */}
            <div className="relative z-0 w-full mb-5 group">
              <input
                onChange={(e) =>
                  setFormData({ ...formData, lastName: e.target.value })
                }
                type="text"
                name="floating_last_name"
                id="floating_last_name"
                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                placeholder=" "
                required
              />
              <label
                htmlFor="floating_last_name"
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600"
              >
                Last name
              </label>
            </div>
          </div>

          {/* Email */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              type="email"
              name="floating_email"
              id="floating_email"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
              required
            />
            <label
              htmlFor="floating_email"
              className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600"
            >
              Email address
            </label>
          </div>

          {/* Class */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              onChange={(e) =>
                setFormData({ ...formData, class: e.target.value })
              }
              type="text"
              name="Class"
              id="Class"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" "
              required
            />
            <label
              htmlFor="Class"
              className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:text-blue-600"
            >
              Class
            </label>
          </div>

          {/* Gender */}
          <div className="flex items-center mb-4">
            <input
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value })
              }
              id="default-radio-1"
              type="radio"
              value="male"
              name="gender"
              className="w-4 h-4 accent-[#2a9b42]"
            />
            <label
              htmlFor="default-radio-1"
              className="ms-2 text-sm font-medium text-gray-900"
            >
              Male
            </label>
          </div>

          <div className="flex items-center mb-4">
            <input
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value })
              }
              id="default-radio-2"
              type="radio"
              value="female"
              name="gender"
              className="w-4 h-4 accent-[#2a9b42]"
            />
            <label
              htmlFor="default-radio-2"
              className="ms-2 text-sm font-medium text-gray-900"
            >
              Female
            </label>
          </div>

          <button
            type="submit"
            className="mt-5 text-white bg-[#2a9b42] hover:bg-[#1f7a32] font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default StdAdd;
