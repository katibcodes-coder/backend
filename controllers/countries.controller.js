const {countries} = require('../models/countries.model');

exports.creatCountry = async (req , res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }
        const country = new countries(req.body);
        await country.save();
        res.status(200).json(country);
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}

exports.findCountry = async (req , res) => {
    try {
        const country = await countries.find();
        if(!country){
            return res.status(404).json({error : "Country not found"})
        }
        res.status(200).json(country)
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}

exports.findCountryByid = async (req , res) => {
    try {
        const id = req.params.id;
        const country = await countries.findById(id);
        if(!country){
            return res.status(404).json({error : "country not found"})
        }
        res.status(200).json(country);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}

//find and update 
exports.findCountryByidUpdate = async (req , res) => {
    try {
        const id = req.params.id;
        const {Name} = req.body;
        const country = await countries.findByIdAndUpdate(id , {Name} , {new : true , upsert : false});
        if(!country){
             return   res.status(404).json({error : 'country not found'})
        }
        res.status(200).json(country);
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}
//find by id and delet country 

exports.deletCountry = async (req , res ) => {
    try {
        const id = req.params.id;
        const country = await countries.findByIdAndDelete(id);
        if(!country){
            return res.status(404).json({error : "country not found"})
        }
        res.status(200).json(`${country} country deletd susscessfyl of id ${id}`);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}