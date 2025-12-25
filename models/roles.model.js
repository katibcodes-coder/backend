const {Schema , SchemaTypes , model } = require("mongoose")

const roles_schema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            require : true,
            minLength : 3,
            maxLength : 50
        },
        Rank : {
            type : SchemaTypes.Number,
            require : true
        }
    }
)
const roles = model("roles" , roles_schema)
module.exports = roles