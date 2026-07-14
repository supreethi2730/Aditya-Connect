import React, { useEffect, useState } from "react";
import API from "../services/api";


function Notices(){

    const [notices,setNotices] = useState([]);

    const [search,setSearch] = useState("");



    useEffect(()=>{

        API.get("/notices")
        .then((response)=>{

            setNotices(response.data);

        });


    },[]);



    const filteredNotices = notices.filter((notice)=>

        notice.title
        .toLowerCase()
        .includes(search.toLowerCase())

    );



    return(

        <div className="notices">


            <h2>
                📢 College Notices
            </h2>


            <input

                type="text"

                placeholder="Search notices..."

                value={search}

                onChange={(e)=>setSearch(e.target.value)}

            />



            {
                filteredNotices.map((notice)=>(


                    <div 
                    className="notice-card"
                    key={notice.id}
                    >


                        <h3>
                            {notice.title}
                        </h3>


                        <p>
                            {notice.description}
                        </p>


                        <small>
                            Date: {notice.date}
                        </small>


                    </div>


                ))
            }


        </div>

    );

}


export default Notices;