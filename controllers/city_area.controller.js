const {city_area} = require('../models/city_area.model');

// post city area
exports.creatCity_area = async (req , res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }
        const City_area = city_area(req.body);
        await City_area.save();
        res.status(200).json(City_area);
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}

//get city area
exports.getCity_area = async (req , res) => {
    try {
        const City_area = await city_area.find().populate({
            path : "cityID" ,
            select : "Name"
        });
        if(!City_area){
            return res.status(404).json({error : "city area not found"})
        }
        res.status(200).json(City_area);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}

//get city area by id
exports.getCity_areabyId = async (req , res) => {
    try {
        const id = req.params.id;
        const City_area = await city_area.findById(id).populate({
              path : "cityID" ,
            select : "Name"
        })
         if(!City_area){
            return res.status(404).json({error : "city area not found"})
        }
        res.status(200).json(City_area);
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}

// update city area

exports.updatCity_area = async (req , res) => {
    try {
        const id = req.params.id;
        const {Name} = req.body;
        const City_area = await city_area.findByIdAndUpdate(id , {Name} , {new : true , upsert : false});
        if(!City_area){
            return res.status(404).json({error : "city area not found"})
        }
        res.status(200).json(City_area , {message : `city area of id ${id} updated successfuly`});
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}

// delet city area

exports.deletCity_area = async (req , res) => {
    try {
        const id = req.params.id;
        const City_area = await city_area.findByIdAndDelete(id);
        if(!City_area){
            return res.status(404).json({error : "city area not found"})
        }
        res.status(200).json( {message : `city area of id ${id} deleted successfuly`});
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}