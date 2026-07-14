import React, {useEffect,useState} from "react";
import API from "../services/api";


function Placements(){

    const [placements,setPlacements] = useState([]);

    const [search,setSearch] = useState("");



    useEffect(()=>{

        API.get("/placements")
        .then((response)=>{

            setPlacements(response.data);

        });


    },[]);



    const filtered = placements.filter((item)=>

        item.company
        .toLowerCase()
        .includes(search.toLowerCase())

    );



    return(

        <div className="placements">


            <h2>
                💼 Placement Updates
            </h2>


            <input

                placeholder="Search company..."

                value={search}

                onChange={(e)=>setSearch(e.target.value)}

            />



            {
                filtered.map((item)=>(


                    <div 
                    className="placement-card"
                    key={item.id}
                    >

                        <h3>
                            {item.company}
                        </h3>

                        <p>
                            Role: {item.role}
                        </p>

                        <p>
                            Package: {item.package}
                        </p>

                        <p>
                            Interview Date: {item.date}
                        </p>


                    </div>


                ))
            }


        </div>

    );

}


export default Placements;