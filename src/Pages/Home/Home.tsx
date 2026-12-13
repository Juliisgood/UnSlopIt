import Card from "../../Component/Card/Card"
import Navbar from "../../Component/Navbar/Navbar"
import './Home.css'


const Home = () => {
    return (
        <div className="Home">
            <Navbar />
            <h3 className="Home-Info">Hello HackClub, <br /> Welcome to unslop it 🧝</h3>
            <Card />
        </div>

    )
}

export default Home