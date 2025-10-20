import React, { useState, useEffect } from 'react'
import { Route, BrowserRouter, Routes } from 'react-router-dom'
import OverviewPage from './pages/OverviewPage.js'
import ProfileSettingsPage from './pages/ProfileSettingsPage'
import ProjectsPage from './pages/ProjectsPage'
import Layout from './components/Layout.js'
import defaultProfile from './components/images/depositphotos_639712656-stock-illustration-add-profile-picture-icon-vector.jpg'

const App = () => {

  const [showSidebar, setShowSidebar] = useState(false);

  // projects array
  const projects = [
    {
      projectType: "Web App",
      projectName: "MealMate",
      description: "A smart meal planner and food expiry tracker that helps users plan meals and reduce food waste.",
      progress: "78",
      dateCreated: "2025-03-12",
      amountMade: "$1,200"
    },
    {
      projectType: "E-commerce",
      projectName: "FreshCart",
      description: "A modern grocery eCommerce website with product filtering, cart management, and secure checkout.",
      progress: "23",
      dateCreated: "2024-11-25",
      amountMade: "$3,500"
    },
    {
      projectType: "Dashboard",
      projectName: "Smart Productivity Hub",
      description: "An interactive productivity dashboard that tracks daily habits, goals, and time spent across tasks.",
      progress: "100",
      dateCreated: "2025-07-15",
      amountMade: "$800"
    },
    {
      projectType: "Mobile App UI",
      projectName: "FitJourney",
      description: "A mobile fitness tracking interface with progress charts, workout plans, and motivational streaks.",
      progress: "64",
      dateCreated: "2025-06-10",
      amountMade: "$600"
    },
    {
      projectType: "Portfolio Website",
      projectName: "MyDevSpace",
      description: "A sleek personal portfolio showcasing projects, skills, and contact info with smooth animations.",
      progress: "100",
      dateCreated: "2024-09-30",
      amountMade: "$1,000"
    },
    {
      projectType: "Quiz App",
      projectName: "BrainBuzz",
      description: "A React-based quiz app that displays results with correct and incorrect answers and score tracking.",
      progress: "100",
      dateCreated: "2024-12-10",
      amountMade: "$450"
    },
    {
      projectType: "Travel Planner",
      projectName: "CityExplorer",
      description: "A travel planning app that shows maps, weather forecasts, and local attractions for chosen destinations.",
      progress: "12",
      dateCreated: "2025-05-18",
      amountMade: "$700"
    },
    {
      projectType: "Fashion Customizer",
      projectName: "StyleStudio",
      description: "A web tool that lets users design outfits on a mannequin by mixing clothing, colors, and patterns.",
      progress: "50",
      dateCreated: "2025-02-05",
      amountMade: "$2,200"
    }
  ];


  const [formDetails, setFormDetails] = useState(() => {
    const saved = localStorage.getItem("formDetails");
    return saved
      ? JSON.parse(saved)
      : {
          profileImage: defaultProfile,
          fullName: "",
          email: "",
          phoneNumber: "",
          location: "",
          bio: "",
          hourlyRate: "",
          skills: "",
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        };
  });

  // new state just for "saved" version (what Slidebar uses)
  const [savedDetails, setSavedDetails] = useState(formDetails);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updatedDetails = { ...formDetails, profileImage: reader.result };
        setFormDetails(updatedDetails);
        localStorage.setItem("formDetails", JSON.stringify(updatedDetails));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveDetails = (newDetails) => {
    setFormDetails(newDetails);
    setSavedDetails(newDetails);
    localStorage.setItem("formDetails", JSON.stringify(newDetails));
  };

  useEffect(() => {
    const stored = localStorage.getItem("formDetails");
    if (stored) {
      setSavedDetails(JSON.parse(stored));
    }
  }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout
              profilePic={savedDetails.profileImage}
              formDetails={savedDetails}
              projects={projects}
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        >
          <Route index element={
            <OverviewPage
              projects={projects}
            />}/>
          <Route
            path="profile-settings"
            element={
              <ProfileSettingsPage
                profilePic={formDetails.profileImage}
                formDetails={formDetails}
                handleImageChange={handleImageChange}
                setFormDetails={setFormDetails}
                onSave={handleSaveDetails}
              />
            }
          />
          <Route path="projects" element={
            <ProjectsPage 
              projects={projects}
              />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
