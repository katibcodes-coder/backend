const {Schema , SchemaTypes , model } = require("mongoose")

const countriesSchema = new Schema(
    {
        Name : {
           type : SchemaTypes.String,
           require : true ,
           minLength : 3,
           maxLength : 50
        },
        Code :{
            type : SchemaTypes.String,
            require : true
        }
    }
)

const countries = model("countries" ,countriesSchema)
module.exports = {countries}