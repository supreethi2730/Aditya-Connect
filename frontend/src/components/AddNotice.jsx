import { useState } from "react";
import API from "../services/api";

function AddNotice() {

    const [notice, setNotice] = useState({
        title: "",
        description: ""
    });


    const handleChange = (e) => {

        setNotice({
            ...notice,
            [e.target.name]: e.target.value
        });

    };


    const addNotice = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post(
                "/notices",
                notice
            );

            alert(response.data.message);


            setNotice({
                title: "",
                description: ""
            });


        } catch(error) {

            console.log(error);

            alert("Failed to add notice");

        }

    };


    return (

        <div className="notice-form">

            <h2>➕ Add Notice</h2>


            <form onSubmit={addNotice}>


                <input

                    type="text"

                    name="title"

                    placeholder="Notice Title"

                    value={notice.title}

                    onChange={handleChange}

                    required

                />


                <textarea

                    name="description"

                    placeholder="Notice Description"

                    value={notice.description}

                    onChange={handleChange}

                    required

                />


                <button type="submit">

                    Add Notice

                </button>


            </form>


        </div>

    );

}


export default AddNotice;