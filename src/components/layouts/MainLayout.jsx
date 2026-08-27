import Navbar from "../global/Navbar"
import Sidebar from "../global/Sidebar"
import Content from "../global/Content"
import Footer from "../global/Footer"

const MainLayout = () => {
  return (
    <div className="app-wrapper">
        <Navbar />
        <Sidebar />
        <Content />
        <Footer />
    </div>
  )
}

export default MainLayout