import { useNavigate } from "react-router-dom";
import info from "./data";
function Concepts(){
    const navigate = useNavigate();

    
    return(
        <>
           <div className="concepts">
             <h3>
                Concepts Page ! <br />
                Explore React Concepts
            </h3>
            <p>Learn the fundamentals and hooks</p>

            <div className="concepts">
                {
                info.map((i)=>(
                    <>
                        <div className="card" key={i.id}>
                        <h5>{i.id} . {i.category} </h5>
                        <h3>{i.name}</h3>
                        <p>{i.des}</p>
                        <button onClick={()=> navigate(`/concept/${i.id}`)}>View Details</button>
                    </div> <hr />
                    </>
                ))
                }
 
            </div> 
           </div>
        </>
    )
}
export default Concepts;
