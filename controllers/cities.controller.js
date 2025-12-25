const {cities} = require("../models/cities.model")

// creat city
exports.creatCity = async (req , res) => {
    try {
         if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }
        const city = new cities(req.body);
        await city.save();
        res.status(200).json(city);
        
    } catch (e) {
            res.status(400).json({ error: e.message });
    }
}

// get city 

exports.getCity = async (req , res) => {
    try {
        const city = await cities.find().populate({
            path : "provinceID",
            select : "Name"
        })
        if(!city){
            return res.status(404).json({error : "city not found"});
        }
        res.status(200).json(city);
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}

// get city by id 

exports.getcityByid = async (req , res) => {
    try {
        const id = req.params.id;
         const city = await cities.findById(id).populate({
            path : "provinceID",
            select : "Name"
        })
          if(!city){
            return res.status(404).json({error : "city not found"});
        }
        res.status(200).json(city);
    } catch (e) {
          res.status(400).json({ error: e.message });
    }
}

// get by id and update 

exports.updateCity = async (req , res) => {
    try {
        const id = req.params.id;
        const {Name} = req.body;
        const city = await cities.findByIdAndUpdate(id ,{Name} , {new : true , upsert : false});
        if(!city){
            return res.status(404).json({error : "city not found"});
        }
        res.status(200).json(city , {message : "city updated succesfuly"});

    } catch (e) {
           res.status(400).json({ error: e.message });
    }
}

// delet city

exports.deletCity = async (req , res) => {
    try {
        const id = req.params.id;
        const city = await cities.findByIdAndDelete(id);
        if(!city){
            return res.status(404).json({error : "city not found"});
        }
        res.status(200).json({message : `city with id ${id} deleted successfuly`})
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}