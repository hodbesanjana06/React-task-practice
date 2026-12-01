function Concepts(){
    const info = [
        {
            id : "01" ,
            name : "JSX",
            category : "Fundamentals",
            des : "Writing HTML-like syntax inside JavaScript"
        },

        {
            id : "02" ,
            name : "Components",
            category : "Fundamentals",
            des : "Creating reusable UI parts"
        },

        {
            id : "03" ,
            name : "Props",
            category : "Fundamentals",
            des : "Passing data from parent to child"
        },

        {
            id : "04" ,
            name : "useState",
            category : "Hooks",
            des : "Managing component state"
        },

        {
            id : "05" ,
            name : "useContext",
            category : "Hooks",
            des : "Writing HTML-like syntax inside JavaScript"
        },

        {
            id : "06" ,
            name : "useEffect",
            category : "Hooks",
            des : "Sharing data between components."
        },

    ]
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
                    <div className="card" key={i.id}>
                        <h5>{i.id} . {i.category} </h5>
                        <h3>{i.name}</h3>
                        <p>{i.des}</p>
                        <button>View Details</button>
                    </div>
                ))
            }

            </div>
            
           </div>
        </>
    )
}
export default Concepts;
