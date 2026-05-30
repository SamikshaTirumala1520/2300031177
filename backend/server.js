const express=require("express");
const cors=require("cors");
const app=express();
app.use(cors());
app.use(express.json());
let notifications =[
    { id:'230', name:"sam"},
    {id : '23', name: "sai"},
];
app.get("/notifications",(req,res)=>
{
    res.json(notifications);
});

app.post("/notification",(req,res)=>
{
    const notification = 
      
        {
        id:notifications.length+1,
        name:req.body.name
        };

        notifications.push(notification);
        res.json(notifications);
});
app.put("/notifications/:id",(req,res)=>
{
    const id= parseInt(req.params.id);
    notifications=
        notification.map(notification=>
        {
            notification.id < 10
            ? {  ...notification}
            : notification
        });
        res.json({message:"10 botifications displayed"});

});
app.listen(3000,()=>
{
    res.json(notifications);
});

