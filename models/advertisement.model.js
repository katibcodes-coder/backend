const {Schema , SchemaTypes , model } = require("mongoose")

const advertisement_sechema = new Schema(
    {
        Name : {
            type : SchemaTypes.String,
            required : true ,
            minLength : 3 ,
            maxLength : 50
        },
        User_ID : {
            type : SchemaTypes.ObjectId,
            ref : 'user',
            required : true
        },
        Price : {
            type : SchemaTypes.Number,
            required : true 
        },
        Description : {
            type : SchemaTypes.String,
            required : true ,
            minLength : 10 
            
        },
        Feature : {
            type : SchemaTypes.String,
            required : true ,
            minLength : 10 
        },
        starts_on : {
            type : SchemaTypes.Date,
            required : true
        },
        Ends_on : {
            type : SchemaTypes.Date,
            required : true
        },
        
        Catagory_ID : {
            type : SchemaTypes.ObjectId,
            required : true,
            ref : "adevertisement_catagory"
        },
         
        City_area_ID : {
            type : SchemaTypes.ObjectId,
            required : true,
            ref : "city_area"
        },
        Type_ID : {
            type : SchemaTypes.ObjectId,
            required : true,
            ref : "advertisement_types"
        },
        Img : {
            type : SchemaTypes.String,
            required : true
        }

    }
)

const advertisement = model("advertisement" , advertisement_sechema )
module.exports = {advertisement}