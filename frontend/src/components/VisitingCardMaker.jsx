





import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from './Navbar'

export default function VisitingCardMaker() {
  const [formData, setFormData] = useState({
    fullName: "",
    jobTitle: "",
    companyName: "",
    email: "",
    phone: "",
    website: "",
    linkedin: "",
    github: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.post("/api/visiting-card", formData, {
        withCredentials: true, // Ensure cookies/token are sent
      });
      alert("✅ Visiting Card saved successfully!");
    } catch (error) {
      console.error("❌ Error submitting visiting card:", error.response?.data || error.message);
      alert("Failed to save Visiting Card.");
    } finally {
      setLoading(false);
    }
  };

  const fetchMyCard = async () => {
    try {
      const res = await axios.get("/api/visiting-card", {
        withCredentials: true,
      });
      if (res.data) {
        if (res.data) {
        setFormData({
        fullName: res.data.fullName || "",
        jobTitle: res.data.jobTitle || "",
        companyName: res.data.companyName || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
        website: res.data.website || "",
        linkedin: res.data.linkedin || "",
        github: res.data.github || "",


        //  user: {
        //       type: mongoose.Schema.Types.ObjectId,
        //       ref: "user",
        //       required: true,
        //       unique: true, // one card per user
        //     },
        //     fullName: String,
        //     jobTitle: String,
        //     companyName: String,
        //     email: String,
        //     phone: String,
        //     website: String,
        //     linkedin: String,
        //     github: String,
  });
}
      }
    } catch (err) {
      console.error("Error fetching existing visiting card:", err.message);
    }
  };

  useEffect(() => {
    fetchMyCard();
  }, []);

  return (


    <div>
      <Navbar/>
      {/* <CreateVisitingForm/> */}
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white py-10 px-4">
      
      <h2 className="text-4xl font-bold text-center text-purple-700 mb-12">
        Visiting Card Maker
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Form Section */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-5 border border-purple-100"
        >
          {[
            { label: "Full Name", name: "fullName" },
            { label: "Job Title", name: "jobTitle" },
            { label: "Company Name", name: "companyName" },
            { label: "Email", name: "email", type: "email" },
            { label: "Phone", name: "phone", type: "tel" },
            { label: "Website", name: "website" },
            { label: "LinkedIn", name: "linkedin" },
            { label: "GitHub", name: "github" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {field.label}
              </label>
              <input
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-300 focus:outline-none transition duration-200"
                required={["fullName", "jobTitle", "companyName", "email", "phone"].includes(field.name)}
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold py-3 rounded-md transition duration-200 shadow"
          >
            {loading ? "Saving..." : "➕ Save Visiting Card"}
          </button>
        </form>

        {/* Preview Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-dashed border-purple-300 flex flex-col items-center text-center">
          <h3 className="text-2xl font-semibold text-purple-700 mb-4">
            Live Preview
          </h3>

          <div className="w-full bg-gray-50 border border-gray-200 p-6 rounded-xl space-y-2 shadow-inner text-gray-700">
            <p className="text-xl font-bold">{formData.fullName || "Your Name"}</p>
            <p className="text-purple-500">{formData.jobTitle || "Your Job Title"}</p>
            <p className="text-sm">{formData.companyName || "Company Name"}</p>
            <p className="text-sm">{formData.email || "your@email.com"}</p>
            <p className="text-sm">{formData.phone || "+91 XXXXXXXXXX"}</p>
            <p className="text-sm">{formData.website || "yourwebsite.com"}</p>
            <p className="text-sm">{formData.linkedin || "linkedin.com/your-profile"}</p>
            <p className="text-sm">{formData.github || "github.com/your-profile"}</p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}


