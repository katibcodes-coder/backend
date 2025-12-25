const {Schema , SchemaTypes , model } = require("mongoose")

const provinceSchema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            require : true ,
            minLength : 3,
            maxLength : 50
        },
        CountryID : {
            type : SchemaTypes.ObjectId,
            require : true,
            ref : "countries"
        }
    }
)

const province = model("province" , provinceSchema)
module.exports = {province}