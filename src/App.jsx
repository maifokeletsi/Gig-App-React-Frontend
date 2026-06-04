import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import styles from "./components/FullPage.module.css";

import Home from "./pages/HomePage";
import LogInPage from "./pages/LoginPage";
import ContactUsPage from "./pages/ContactUsPage";
import AboutUsPage from "./pages/AboutUsPage";
import OurServicesPage from "./pages/OurServicesPage";
import Layout from "./components/Layout";


import GigList from "./components/GigList";
import GigCreate from "./components/GigCreate";
import GigEdit from "./components/GigEdit";
import GigDetails from "./components/GigDetails";
import GigDetailsAllGigs from "./components/GigDetailsAllGigs";
import UserDetails from "./components/UserDetails";
import UserEdit from "./components/UserEdit";
import UserCreate from "./components/UserCreate";
import UserList from "./components/UserList";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import GigsByUserId from "./components/GigsByUserId";
import UserListByUserId from "./components/UserListByUserId";
import ApplicationsPage from "./pages/ApplicationsPage";
 import ResetPassword from "./pages/ResetPassword";
import CreateNewPassword from "./pages/CreateNewPassword";
import ApplicationsAllPage from "./pages/ApplicationsAllPage";
import GroupedGigsWithApplicationCounts from "./components/GroupedGigsWithApplicationCounts";

function App() {
  return (
    <div className={styles.fullPage}>
      <Router>
        <Routes>
          {/* All pages inside Layout (with Navbar) */}
          <Route element={<Layout />}>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LogInPage />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/our-services" element={<OurServicesPage />} /> 

            {/* Advertised Gig CRUD */}
            <Route path="/gigs" element={<GigList />} />
            <Route path="/gigs/create" element={<GigCreate />} />
            <Route path="/gigs/edit/:id" element={<GigEdit />} />
            <Route path="/gigs/:id" element={<GigDetails />} />
            <Route path="/gigs/userid/:id" element={<GigsByUserId />} />
            <Route path="/gigs-to-apply/:id" element={<GigDetailsAllGigs />} /> 
    
            <Route path="/users" element={<UserList />} />
            <Route path="/users/create" element={<UserCreate />} />
            <Route path="/users/edit/:id" element={<UserEdit />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="/users/userid/:id" element={<UserListByUserId/>} />
            <Route path="/applications/applications-page" element={<ApplicationsPage/>} />
            <Route path="/applications/applications-all-page/:id" element={<ApplicationsAllPage/>} />
            <Route path="/grouped-gigs-with-application-counts" element={<GroupedGigsWithApplicationCounts/>} />
            <Route path="/signup" element={<UserCreate/>} />

            <Route path="/reset-password" element={<ResetPassword/>} />

            <Route path="/create-new-password/:id" element={<CreateNewPassword/>} />

            

            <Route
              path="/dashboard"
              element={
                <PrivateRoute allowedRoles={["ROLE_ADMIN", "ROLE_USER", "ROLE_SERVICE_PROVIDER"]}>
                  <Dashboard />
                </PrivateRoute>
              }
            />

          

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
