import { NavLink , Link} from "react-router-dom";

function Navbar(){
    return(
        <>
            {/* <nav>
                <Link to="/">Home</Link>    
                <Link to="/about">About</Link>    
                <Link to="/contact">Contact</Link>    

            </nav>  <br /> */}

            <nav>
                <NavLink to="/" style={({isActive})=>(
                    {color : isActive ? "green" : "black"}
                )}>Home</NavLink>  

                <NavLink to="/about" style={({isActive})=>(
                    {color : isActive ? "green" : "black"}
                )}>About</NavLink>  

                <NavLink to="/contact" style={({isActive})=>(
                    {color : isActive ? "green" : "black"}
                )}>Contact</NavLink>  

                <NavLink to="/studentList" style={({isActive})=>(
                    {color : isActive ? "green": "black"}
                )}>Students</NavLink>  

                <NavLink to="/admin" style={({isActive})=>(
                    {color : isActive ? "green": "black"}
                )}>Admin</NavLink>  
            </nav>      
        </> 
    )
}
export default Navbar;
