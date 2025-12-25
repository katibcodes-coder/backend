const {Schema , SchemaTypes , model } = require("mongoose")

const adevertisement_catagory_schema = new Schema (
    {
        Name : {
            type : SchemaTypes.String,
            require : true ,
            minLength : 3,
            maxlength : 50
        },
        Img :{
            type : SchemaTypes.String,
            require : true
        }
    }
)

const adevertisement_catagory = model("adevertisement_catagory" , adevertisement_catagory_schema )
module.exports = {adevertisement_catagory}