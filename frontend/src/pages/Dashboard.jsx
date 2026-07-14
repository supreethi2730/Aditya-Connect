import Navbar from "../components/Navbar";
import Notices from "../components/Notices";
import AddNotice from "../components/AddNotice";
import Placements from "../components/Placements";
import Profile from "../components/Profile";
import "../styles/dashboard.css";


function Dashboard(){

    return(
        <>

            <Navbar />


            <div className="dashboard-container">


                <h1>
                    Welcome to Aditya Connect
                </h1>


                {/* Student Profile */}
                <Profile />


                {/* Add New Notice */}
                <AddNotice />


                {/* College Notices */}
                <Notices />


                {/* Placement Updates */}
                <Placements />


            </div>


        </>
    );

}


export default Dashboard;