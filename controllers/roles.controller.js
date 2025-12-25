const roles = require('../models/roles.model')

exports.creatRole = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'Request body is empty' });
        }

        const role = new roles(req.body);
        await role.save();
        res.status(200).json(role);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};


exports.findeRole = async(req , res) =>{
    try {
        const Roles = await roles.find();
        if(!Roles){
           return res.status(404).json({error : "Role not found"})
        }
        res.status(200).json(Roles);
    } catch (e) {
         res.status(400).json(e.message)
    }
}

exports.findroleByid = async (req , res) => {
    try {
        const id = req.params.id;
        const role = await roles.findById(id);
        if(!role){
             return   res.status(404).json({error : 'role not found'})
        }
        res.status(200).json(role)
    } catch (e) {
        res.status(400).json(e.message)
    }
}

exports.findeRoleandUPdatebyid = async (req , res) => {
      try {
        const id = req.params.id;
        const {Name} = req.body;
      const role = await roles.findByIdAndUpdate(id , {Name} , {new : true , upsert : false});
       if(!role){
             return   res.status(404).json({error : 'role not found'})
        }
        res.status(200).json(role)
      } catch (e) {
         res.status(400).json(e.message)
      }
}

exports.deletRole = async(req , res)=>{
    try {
        const id = req.params.id;
        const role = await roles.findByIdAndDelete(id);
        if(!role){
             return   res.status(404).json({error : 'role not found'})
        }
         res.status(200).json(`${role} role deleted successfuly`)
    } catch (e) {
         res.status(400).json(e.message)
    }
}