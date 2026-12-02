import { Link, useNavigate } from "react-router-dom";

function Home(){
    const navigate = useNavigate()
    
    return(
        <>
            <div className="container">

                <h2>Welcome to My Reading Space 📚</h2>
                <p>Discover books, organize your library and track your reading journey.</p>

                <div className="explor">
                    <button onClick={()=> navigate("/explorebook")}>Explore Books</button>
                    <button>My Dashboard</button>
                </div>

                <div className="statistics">
                    <h3>Your Reading Statistics</h3>

                    <div className="stat">
                        <h4>📚 12</h4>
                        <p>Total Books</p>
                    </div>

                    <div className="stat">
                        <h4>📖 3</h4>
                        <p>Currently Reading</p>
                    </div>

                    <div className="stat">
                        <h4>✅ 5</h4>
                        <p>Completed</p>
                    </div>

                    <div className="stat">
                        <h4>❤️ 4</h4>
                        <p>Favourites</p>
                    </div>

                </div>

                <div className="features">
                    <h3>Featured Books</h3>

                    <div className="featurescard-container">
                        <div className="featuresCard">
                            <img src="" alt="" />
                            <h5>Atomic Habits</h5>
                            <p>James Clear</p>
                        </div>

                        <div className="featuresCard">
                            <img src="" alt="" />
                            <h5>The Alchemist</h5>
                            <p>Paulo Coelho</p>
                        </div>

                        <div className="featuresCard">
                            <img src="" alt="" />
                            <h5>Deep Work</h5>
                            <p>Cal Newport</p>
                        </div>

                    </div>

                </div>


                <div className="actions">
                    <Link to="/explorebook">📚 Explore Books</Link> <br />
                    <Link to="/addbook">➕ Add New Book</Link> <br />
                    <Link to="/">📊 View Dashboard</Link> <br />

                </div>


            </div>
        </>
    )
}
export default Home;
