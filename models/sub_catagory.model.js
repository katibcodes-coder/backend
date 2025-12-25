const {Schema , SchemaTypes , model } = require("mongoose")

const sub_catagory_schema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            require : true,
            minLength : 3 ,
            maxLength : 50
        },
        Description : {
            type : SchemaTypes.String,
            require : true,
            minLength : 10,
            maxLength : 200
        },
        Img : {
            type : SchemaTypes.String,
            require : true
        },
        adevertisement_catagory_id : {
            type : SchemaTypes.ObjectId,
            require : true ,
            ref : "adevertisement_catagory"
        }
    }
)

const sub_catagory = model("sub_catagory" , sub_catagory_schema )
module.exports = {sub_catagory}