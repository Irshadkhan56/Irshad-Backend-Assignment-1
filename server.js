const express =require("express")

const app = express()

app.use((req ,res, next)=>{
    console.log("Request Recived");
    
    next()
})







const users = [
    {
        id: 1,
        name: "Ali"
    },
    {
        id: 2,
        name: "Ahmed"
    },
    {
        id: 3,
        name: "Usman"
    }
];










app.get("/" , (req ,res)=>{
    res.send({
        messsage:"welocome to the backend Assignment 1"
    })
        
    
})


app.get("/about" , (req , res)=>{
    res.json({
        messsage :"This is the about page"
    })
})

app.get("/contact" , (req ,res) =>{
    res.send({
        messsage:"This  is the contact page"
    })
})



app.get("/users" , (req  ,res)=>{
    res.send(users)

})

app.get("/users/:id", (req, res) => {

    const userId = parseInt(req.params.id);

    const user = users.find((u) => u.id === userId);

    if (!user) {
        return res.json({
            message: "User not found"
        });
    }

    res.json(user);
});



app.get("/search", (req, res) => {

    const name = req.query.name;

    res.json({
        message: `Searching for ${name}`
    });
});








app.listen(5000 , ()=>{
    console.log
    ("Server is running on PORT")
})










