const {advertisement_types} = require('../models/advertisement_types.model');

//creat advertisemet type
exports.creatAdvertisement_type = async (req , res) => {
     try {
         if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }

        const type = new advertisement_types(req.body);
        await type.save();
        res.status(200).json(type);
     } catch (e) {
         res.status(400).json({ error: e.message });
     }
}

// get advertisement type
exports.getAdvertisement_type = async (req , res) => {
    try {
          const type = await advertisement_types.find();
        if(!type){
           return res.status(404).json({error : "advertisement type not found"})
        }
        res.status(200).json(type);
    } catch (e) {
         res.status(400).json({ error: e.message });
    }
}
// get advertisement type by id
exports.getAdvertisement_typebyId = async (req , res) => {
     try {
        const id = req.params.id;
        const type = await advertisement_types.findById(id);
        if(!type){
             return   res.status(404).json({error : 'advertisement type not found'});
        }
        res.status(200).json(type);
    } catch (e) {
        res.status(400).json(e.message)
    }
}
// update advertisement type 
exports.updateAdvertisement_type = async (req , res) => {
    try {
        const id = req.params.id;
        const {Name} = req.body;
      const type = await advertisement_types.findByIdAndUpdate(id , {Name} , {new : true , upsert : false});
       if(!type){
             return   res.status(404).json({error : 'advertisement type not found'})
        }
        res.status(200).json(type)
      } catch (e) {
         res.status(400).json(e.message)
      }
}

// delet advertisment type 
exports.deletAdvertisemetn_type = async (req , res) => {
    try {
        const id = req.params.id;
        const type = await advertisement_types.findByIdAndDelete(id);
        if(!type){
             return   res.status(404).json({error : 'advertisement type not found'})
        }
         res.status(200).json({message : `advertisement type with id ${id} deletd successfuly`});
    } catch (e) {
         res.status(400).json(e.message)
    }
}