const {Schema , SchemaTypes , model } = require("mongoose")

const user_schema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            require : true ,
            minLength : 3,
            maxLength : 50
        },
        user_Id : {
            type : SchemaTypes.ObjectId ,
            required : false ,
            ref : "user"
        },
        Email : {
            type : SchemaTypes.String,
            required : true 
        },
        Password : {
            type : SchemaTypes.String,
            minLength : 6 ,
            require : true
        },
        DOB : {
            type : SchemaTypes.Date,
            require : true
        },
        ContactNo : {
            type : SchemaTypes.String,
            require : true,
        },
        User_img : {
            type : SchemaTypes.String,
            require : true 
        },
        isVerified: { type: Boolean, default: false }
    }
)

const user = model("user" ,user_schema )
module.exports = {user}