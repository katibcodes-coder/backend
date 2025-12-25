const {Schema , SchemaTypes , model } = require("mongoose")

const advertisement_status_schema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            require : true,
            minLength : 3,
            maxLength : 50
        }
    }
)
const advertisement_status = model("advertisement_status" , advertisement_status_schema)
module.exports = {advertisement_status}