import { Link } from 'react-router'
import './Navbar.css'
import { useState } from 'react'



const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => {
        setMenuOpen(false)
    }

    return (
        <div className="Navbar">
            <Link to={'/'} onClick={closeMenu} >
                <h2 className='Navbar-Logo'>unSlopIt 🌈</h2>
            </Link>

            
            
            <div className={`Navbar-Menu ${menuOpen ? 'Navbar-Menu-Open' : ''}`}>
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
            <button className='Navbar-Toggle' onClick={() => setMenuOpen(!menuOpen)}  >{menuOpen ? 'x' : '☰'}</button>
        </div>
    )
}

export default Navbar