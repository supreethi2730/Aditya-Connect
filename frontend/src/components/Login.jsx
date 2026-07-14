axios.post("http://localhost:5000/login", {
    email,
    password
})
.then((response)=>{
    console.log(response.data);
})
.catch((error)=>{
    console.log(error);
});