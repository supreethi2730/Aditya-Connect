const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fs = require("fs");

const app = express();
const PORT = 5000;

const JWT_SECRET = "aditya_connect_secret_key";


// Middleware
app.use(cors());
app.use(express.json());


// ======================
// File Database
// ======================

const USERS_FILE = "./users.json";
const NOTICES_FILE = "./notices.json";
const PLACEMENT_FILE = "./placements.json";


// Create files if not exists

if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, "[]");
}

if (!fs.existsSync(NOTICES_FILE)) {
    fs.writeFileSync(NOTICES_FILE, "[]");
}

if (!fs.existsSync(PLACEMENT_FILE)) {
    fs.writeFileSync(PLACEMENT_FILE, "[]");
}



// ======================
// Home Route
// ======================

app.get("/", (req, res) => {

    res.send("Aditya Connect Backend Running 🚀");

});




// ======================
// Register API
// ======================

app.post("/register", async (req, res) => {


    const { name, email, password, role } = req.body;


    let users = JSON.parse(
        fs.readFileSync(USERS_FILE)
    );


    const existingUser = users.find(
        user => user.email === email
    );


    if(existingUser){

        return res.status(400).json({

            message:"User already exists"

        });

    }



    const hashedPassword = await bcrypt.hash(
        password,
        10
    );


    const newUser = {

        id: Date.now(),

        name,

        email,

        password: hashedPassword,

        role: role || "student"

    };


    users.push(newUser);


    fs.writeFileSync(
        USERS_FILE,
        JSON.stringify(users,null,2)
    );



    res.json({

        message:"Registration successful"

    });


});





// ======================
// Login API
// ======================

app.post("/login", async(req,res)=>{


    const {email,password}=req.body;


    let users = JSON.parse(
        fs.readFileSync(USERS_FILE)
    );



    const user = users.find(
        user=>user.email===email
    );



    if(!user){

        return res.status(400).json({

            message:"User not found"

        });

    }



    const validPassword = await bcrypt.compare(
        password,
        user.password
    );



    if(!validPassword){

        return res.status(400).json({

            message:"Invalid password"

        });

    }



    const token = jwt.sign(

        {
            id:user.id,
            role:user.role
        },

        JWT_SECRET,

        {
            expiresIn:"1h"
        }

    );



    res.json({

        message:"Login successful",

        token,

        user:{

            id:user.id,

            name:user.name,

            email:user.email,

            role:user.role

        }

    });



});






// ======================
// Notice Board APIs
// ======================



// Get Notices

app.get("/notices",(req,res)=>{


    const notices = JSON.parse(

        fs.readFileSync(NOTICES_FILE)

    );


    res.json(notices);


});




// Add Notice

app.post("/notices",(req,res)=>{


    const {title,description}=req.body;


    let notices = JSON.parse(

        fs.readFileSync(NOTICES_FILE)

    );



    const newNotice={


        id:Date.now(),

        title,

        description,

        date:new Date().toLocaleDateString()


    };



    notices.push(newNotice);



    fs.writeFileSync(

        NOTICES_FILE,

        JSON.stringify(notices,null,2)

    );



    res.json({

        message:"Notice added successfully",

        notice:newNotice

    });


});





// Delete Notice

app.delete("/notices/:id",(req,res)=>{


    let notices = JSON.parse(

        fs.readFileSync(NOTICES_FILE)

    );



    notices = notices.filter(

        notice => notice.id != req.params.id

    );



    fs.writeFileSync(

        NOTICES_FILE,

        JSON.stringify(notices,null,2)

    );



    res.json({

        message:"Notice deleted"

    });


});







// ======================
// Placement APIs
// ======================



// Get Placements

app.get("/placements",(req,res)=>{


    const placements = JSON.parse(

        fs.readFileSync(PLACEMENT_FILE)

    );


    res.json(placements);


});




// Add Placement

app.post("/placements",(req,res)=>{


    const {
        company,
        role,
        package,
        date
    } = req.body;



    let placements = JSON.parse(

        fs.readFileSync(PLACEMENT_FILE)

    );



    const newPlacement={


        id:Date.now(),

        company,

        role,

        package,

        date


    };



    placements.push(newPlacement);



    fs.writeFileSync(

        PLACEMENT_FILE,

        JSON.stringify(placements,null,2)

    );



    res.json({

        message:"Placement added successfully",

        placement:newPlacement

    });



});







// ======================
// Start Server
// ======================


app.listen(PORT,()=>{


    console.log(
        `Aditya Connect Server running on port ${PORT}`
    );


});