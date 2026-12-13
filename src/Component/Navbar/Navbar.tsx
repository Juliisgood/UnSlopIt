import './Navbar.css'



const Navbar = () => {
    return (
        <div className="Navbar">
            <h2>unSlopIt </h2>
            <div className='Navbar-Menu'>
                <button>Home</button>
                <button>About me</button>
                <button>How this works</button>
                <button>Need Help?</button>
            </div>
        </div>
    )
}

export default Navbar