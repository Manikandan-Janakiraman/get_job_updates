import { Route, Routes } from "react-router-dom"
import Find from "./Pages/Find"
import MainLayout from "./layouts/Mainlayout"
import Home from "./Home"
import Dashboard from "./Pages/Dashboard"
import EmployeeDashboard from "./Pages/EmployeeDashboard"
import Profile from "./Pages/Profile"
import NewJob from "./Pages/NewJob"
import ManageJob from "./Pages/ManageJob"
import SubPage from "./context/SubPage"
import Contact from "./Pages/Contact"

const AppRoute = () => {
    return (

        <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
            <Route path="/" element={<MainLayout />} >
             <Route index element={<Home />} />
             <Route path="find" element={<Find />} />
             <Route path="contact" element={<Contact />} />
             <Route path="subpage/:id" element={<SubPage />} />
             <Route path="newjob" element={<NewJob />} />
             <Route path="manage-jobs" element={<ManageJob />} />
            </Route>        
          </Routes >

    )
}
export default AppRoute