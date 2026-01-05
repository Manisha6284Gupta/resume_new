




// import React, { useState } from "react";
// import { Inputs } from "./Inputs";
// import { useNavigate } from "react-router-dom";
// import axiosInstance from "../utils/axiosInstance";
// import { API_PATHS } from "../utils/apiPaths";
// import axios from "axios";

// function CreateResumeForm() {
//   const [title, setTitle] = useState("");
//   const [error, setError] = useState(null);
//   const navigate = useNavigate()

//   const handleCreateResume = async (e) => {
//     e.preventDefault();
//     console.log("Form submitted with title:", title);


//     if (!title) {
//       setError("Please enter a resume title");
//       return;
//     }
//     setError("")

//    try{console.log(API_PATHS.RESUME.CREATE);

//     const response = await axiosInstance.post(API_PATHS.RESUME.CREATE,{
//       title,
      
//     })
//     console.log("Full Axios response:", response);

//     console.log("Resume creation response:", response.data);

//     if(response.data?._id){
//       console.log("Navigating to resume ID:", response.data._id);
//       navigate(`/resume/${response.data?._id}`)
//     }
//    }catch(error){

//     if(error.response && error.response.data.message){
//       setError(error.response.data.message)
//     }
//     else{
//       setError('Something went wrong. Please try again.')
//     }
//    }
//   }

//   return (
//     <div className="w-full max-w-md p-8 bg-white rounded-2xl border border-gray-100 shadow-lg">
//       <h3 className="text-2xl font-bold text-gray-900 mb-2">Create New Resume</h3>
//       <p className="text-gray-600 mb-6">
//         Give your resume a title to get started. You can customize it later.
//       </p>

//       <form onSubmit={handleCreateResume}>
//         <Inputs
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           label="Resume Title"
//           placeholder="e.g. John Doe - Software Engineer"
//           type="text"
//         />

//         {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

//         <button
//           type="submit"
//           className="mt-6 w-full py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold rounded-2xl hover:scale-105 hover:shadow-xl transition-all duration-200"
//         >
//           Create Resume
//         </button>
//       </form>
//     </div>
//   );
// }

// export default CreateResumeForm;




import React, { useState } from "react";
import { Inputs } from "./Inputs";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

function CreateVisitingForm() {
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleCreateResume = async (e) => {
    e.preventDefault();
    console.log("Form submitted with title:", title);

    if (!title) {
      setError("Please enter a resume title");
      return;
    }

    setError("");

    try {
      console.log("Sending POST request to:", API_PATHS.RESUME.CREATE);

      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, {
        title,
      });

      console.log("Full Axios response:", response);
      console.log("Resume creation response:", response.data);

      const resume = response.data?.newResume;

      if (resume && resume._id) {
        console.log("Navigating to resume ID:", resume._id);
        navigate(`/resume/${resume._id}`);
      } else {
        setError("Resume created but ID not returned.");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl border border-gray-100 shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Create New Resume</h3>
      <p className="text-gray-600 mb-6">
        Give your resume a title to get started. You can customize it later.
      </p>

      <form onSubmit={handleCreateResume}>
        <Inputs
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          label="Resume Title"
          placeholder="e.g. John Doe - Software Engineer"
          type="text"
        />

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        <button
          type="submit"
          className="mt-6 w-full py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold rounded-2xl hover:scale-105 hover:shadow-xl transition-all duration-200"
        >
          Create Visiting Card
        </button>
      </form>
    </div>
  );
}

export default CreateVisitingForm;
