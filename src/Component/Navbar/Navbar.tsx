import { Link } from 'react-router'
import './Navbar.css'



const Navbar = () => {
    return (
        <div className="Navbar">
            <Link to={'/'} >
                <h2 className='Navbar-Logo'>unSlopIt 🌈</h2>
            </Link>
            
            <div className='Navbar-Menu'>
                <Link to={'/'} >
                    <button>Home</button>
                </Link>
                <Link to={'/about'}>
                    <button>About me</button>
                </Link>
                <Link to={'/works'}>
                    <button>How this works</button>
                </Link>
                <Link to={'/sumissions'}>
                    <button>Submission</button>
                </Link>

            </div>
        </div>
    )
}

export default Navbar