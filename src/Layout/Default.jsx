import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AnnouncementBar from "../Components/AnnouncementBar";

const Default = () => {
    return (
        <>
            <AnnouncementBar />
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default Default;