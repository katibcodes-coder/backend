const {adevertisement_catagory} = require('../models/advertisemetn_catagory.model');

//creat adevertisement_catagory

exports.creatAdevertisement_catagory = async (req , res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }

        const catagory = new adevertisement_catagory(req.body);
        await catagory.save();
        res.status(200).json(catagory);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}

//get advertisement_catagory

exports.getAdevertisement_catagory = async (req , res) => {
     try {
        const catagory = await adevertisement_catagory.find();
        if(!catagory){
           return res.status(404).json({error : "Advertisement catagory not found"})
        }
        res.status(200).json(catagory);
    } catch (e) {
         res.status(400).json(e.message)
    }
}

// get advertisement_catagory by id

exports.getAdevertisement_catagorybyId = async (req , res) => {
     try {
        const id = req.params.id;
        const catagory = await adevertisement_catagory.findById(id);
        if(!catagory){
             return   res.status(404).json({error : 'Advertisement catagory not found'})
        }
        res.status(200).json(catagory);
    } catch (e) {
        res.status(400).json(e.message)
    }
}

// update advertisemet catagory 

exports.getAdevertisement_catagorybyIdUpdate = async (req , res) => {
    try {
        const id = req.params.id;
        const {Name} = req.body;
      const catagory = await adevertisement_catagory.findByIdAndUpdate(id , {Name} , {new : true , upsert : false});
       if(!catagory){
             return   res.status(404).json({error : 'Advertisement catagory not found'})
        }
        res.status(200).json(catagory)
      } catch (e) {
         res.status(400).json(e.message)
      }
}

// delet advertisemetn catagory

exports.deletCatagory = async (req , res) => {
    try {
        const id = req.params.id;
        const catagory = await adevertisement_catagory.findByIdAndDelete(id);
        if(!catagory){
             return   res.status(404).json({error : 'Advertisement catagory not found'})
        }
         res.status(200).json({message : `advertisemetn catagory with id ${id} `})
    } catch (e) {
         res.status(400).json(e.message)
    }
}