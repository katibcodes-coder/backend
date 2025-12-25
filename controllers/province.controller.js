const {province} = require("../models/province.model");

exports.creatProvince = async (req , res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }
        const Province = new province(req.body);
        await Province.save();
        res.status(200).json(Province)
    } catch (e) {
          res.status(400).json({ error: e.message });
    }
}

// get province 
exports.findProvince = async (req , res) => {
    try {
        const Province = await province.find().populate({
            path : "CountryID",
            select : "Name"
        });
        if(!Province){
          return  res.status(404).json({error : "Province not found"})
        }
        res.status(200).json(Province);
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}
// get province by id 

exports.findProvinceByid = async (req , res) => {
    try {
        const id = req.params.id;
        const Province = await province.findById(id).populate({
             path : "CountryID",
            select : "Name"
        });
        if(!Province){
           return  res.status(404).json({error : "Province not found"})
        }
        res.status(200).json(Province);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}

// update province 

exports.updateProvince = async (req , res) => {
    try {
        const id = req.params.id;
        const {Name} = req.body;
        const Province = await province.findByIdAndUpdate(id , {Name} , {new : true , upsert : false})
           if(!Province){
           return  res.status(404).json({error : "Province not found"})
        }
        res.status(200).json(Province);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}

//delet province 

exports.deletProvince = async (req , res) => {
    try {
        const id = req.params.id;
        const Province = await province.findByIdAndDelete(id);
          if(!Province){
           return  res.status(404).json({error : "Province not found"})
        }
        res.status(200).json({massage : `province with id ${id} deleted succesfuly`});
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}