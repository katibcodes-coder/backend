const {sub_catagory} = require('../models/sub_catagory.model');

//creat sub_catagory

exports.creatSub_catagory = async (req , res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }

        const subCatagory = new sub_catagory(req.body);
        await subCatagory.save();
        res.status(200).json(subCatagory);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}

//get sub_catagory

exports.getSub_catagory = async (req , res) => {
     try {
        const subCatagory = await sub_catagory.find().populate({
            path : "adevertisement_catagory_id",
            select : "Name"
        });
        if(!subCatagory){
           return res.status(404).json({error : "Sub catagory not found"});
        }
        res.status(200).json(subCatagory);
    } catch (e) {
         res.status(400).json(e.message)
    }
}

// get sub_catagory by id

exports.getSub_catagorybyId = async (req , res) => {
     try {
        const id = req.params.id;
        const subCatagory = await sub_catagory.findById(id).populate({
            path : "adevertisement_catagory_id",
            select : "Name"
        });
        if(!subCatagory){
             return   res.status(404).json({error : 'Sub catagory not found'})
        }
        res.status(200).json(subCatagory);
    } catch (e) {
        res.status(400).json(e.message)
    }
}

// update sub catagory 

exports.getSub_catagorybyIdUpdate = async (req , res) => {
    try {
        const id = req.params.id;
        const {Name , Description , Img , adevertisement_catagory_id} = req.body;
      const subCatagory = await sub_catagory.findByIdAndUpdate(id , {Name , Description , Img , adevertisement_catagory_id} , {new : true , upsert : false});
       if(!subCatagory){
             return   res.status(404).json({error : 'Sub catagory not found'})
        }
        res.status(200).json(subCatagory)
      } catch (e) {
         res.status(400).json(e.message)
      }
}

// delet sub catagory

exports.deletSubCatagory = async (req , res) => {
    try {
        const id = req.params.id;
        const subCatagory = await sub_catagory.findByIdAndDelete(id);
        if(!subCatagory){
             return   res.status(404).json({error : 'Sub catagory not found'})
        }
         res.status(200).json({message : `Sub catagory with id ${id} `})
    } catch (e) {
         res.status(400).json(e.message)
    }
}