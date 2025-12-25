const {Schema , SchemaTypes , model } = require("mongoose")

const advertisement_types_schema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            require : true,
            minLength : 3,
            maxLength : 50
        }
    }
)
const advertisement_types = model("advertisement_types" , advertisement_types_schema)
module.exports = {advertisement_types}