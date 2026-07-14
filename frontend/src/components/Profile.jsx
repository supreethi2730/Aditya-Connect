import React from "react";


function Profile(){

    const student = JSON.parse(
        localStorage.getItem("student")
    );


    return(

        <div className="profile-card">

            <h2>👤 My Profile</h2>


            {
                student ? (

                    <>
                        <p>
                            Name: {student.name}
                        </p>

                        <p>
                            Email: {student.email}
                        </p>

                        <p>
                            Role: {student.role}
                        </p>
                    </>

                ) : (

                    <p>
                        No user data found
                    </p>

                )
            }


        </div>

    );

}


export default Profile;