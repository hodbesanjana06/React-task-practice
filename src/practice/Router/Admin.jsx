import { Link, Outlet } from "react-router-dom";

function Admin(){
    return(
        <>
            <h3>Admin Page !</h3>
            <Link to="/admin/overview">Overview</Link> <br />
            <Link to="/admin/users">Users</Link> <br />
            <Link to="/admin/reports">Report</Link> <br />

            <Outlet/>
        </>
    )
}
export default Admin;
