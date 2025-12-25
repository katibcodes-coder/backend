const {Schema , SchemaTypes , model } = require("mongoose")

const citiesSchema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            required : true ,
            minLength : 3,
            maxLength : 50
        }
    }
)

const cities = model("cities" , citiesSchema)
module.exports = {cities}