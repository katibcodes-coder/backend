const {Schema , SchemaTypes , model } = require("mongoose")

const city_area_Schema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            require : true ,
            minLength : 3,
            maxLength : 50
        },
        cityID : {
            type : SchemaTypes.ObjectId,
            require : true,
            ref : "cities"
        }
    }
)

const city_area = model("city_area" , city_area_Schema)
module.exports = {city_area}