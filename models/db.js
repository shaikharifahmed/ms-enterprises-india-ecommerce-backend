const mongoose = require ("mongoose")
 
mongoose.connect("mongodb://localhost:27017/test")
 
.then ( () => console.log ("Sucessfully Connected"))
.catch(err => {
    console.error("MongoDB Failed to connect")
    console.error(err)
})
 
module.exports = mongoose