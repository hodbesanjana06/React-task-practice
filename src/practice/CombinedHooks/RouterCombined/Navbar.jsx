import { NavLink } from "react-router-dom";

function Navbar(){
    return(
        <>
            <nav>
                <NavLink to="/" style={({isActive})=>(
                    {color : isActive ? "blue" : "black"}
                )}><b>Home</b></NavLink>


                <NavLink to="/concept" style={({isActive})=>(
                    {color : isActive ? "blue" : "black"}
                )}><b>Concepts</b></NavLink>


                <NavLink to="/feedback" style={({isActive})=>(
                    {color : isActive ? "blue" : "black"}
                )}><b>Feedback</b></NavLink>
            </nav>
        </>
    )
}
export default Navbar;
