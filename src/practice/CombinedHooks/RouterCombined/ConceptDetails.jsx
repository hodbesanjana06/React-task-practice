import { useNavigate, useParams } from "react-router-dom";
import info from "./data";

function ConceptDetails(){

    const {id} = useParams();
    const navigate = useNavigate();


    const concept = info.find((i)=> i.id === id);

    return(
        <>
            <div className="conceptCard">
                <h3>Concept {concept.id} <br />  {concept.category} </h3>
                <h2> {concept.name} </h2>

                <h4>What is it?</h4>
                <p>{concept.des}</p>

                <h4>Why do we use it??</h4>
                <p>{concept.des}</p>

                <h4>Example</h4>
                <p>
                    <h5> JavaSCript</h5>
                    const [count, setCount] = useState(0);
                </p>

                <button onClick={()=> navigate(-1)}>Back to concept</button>
            </div>
        </>
    )
}
export default ConceptDetails;
