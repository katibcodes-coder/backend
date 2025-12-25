const {advertisement_status} = require('../models/advertisement_status.model');

//post advertisement status
exports.creatAdvertisement_status = async (req , res) => {
    try {
         if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }
        const status = new advertisement_status(req.body);
        await status.save();
        res.status(200).json(status);
    } catch (e) {
          res.status(400).json({ error: e.message });
    }
}

//get advertisement status 
exports.getAdvertisement_status = async (req , res) => {
    try {
        const status = await advertisement_status.find();
        if(!status){
            return res.status(404).json({error : "advertisement status not found"});
        }
        res.status(200).json(status);
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}

//get advertisement status by id

exports.getAdvertisement_statusByid = async (req , res) => {
    try {
        const id = req.params.id;
        const status = await advertisement_status.findById(id);
        if(!status){
            return res.status(404).json({error : "advertisement status not found"});
        }
        res.status(200).json(status);
    } catch (e) {
           res.status(400).json({ error: e.message });
    }
}

// update advertisement status 
exports.updateAdvertisement_status = async (req , res) => {
    try {
        const id = req.params.id;
        const {Name} = req.body;
        const status = await advertisement_status.findByIdAndUpdate(id , {Name} , {new : true , upsert : false})
        if(!status){
            return res.status(404).json({error : "advertisement status not found"});
        }
        res.status(200).json({
             status,
             message : "advertisement status updated succesfuly"});
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
}

//delet advertisement status 
exports.deletAdvertisement_status = async (req , res) => {
    try {
        const id = req.params.id;
        const status = await advertisement_status.findByIdAndDelete(id);
        if(!status){
            return res.status(404).json({error : "advertisement status not found"});
        }
        res.status(200).json({message : `advertisement status of id ${id} deleted successful`})
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}