const {advertisement} = require('../models/advertisement.model');

//creat advertisemetn

exports.creatAdvertisement = async (req, res) => {
  try {
    const { Name, User_ID , Price, Description, Feature, starts_on, Ends_on, Catagory_ID, City_area_ID, Type_ID } = req.body;

    const newAd = new advertisement({
      Name,
      Price,
      User_ID,
      Description,
      Feature,
      starts_on,
      Ends_on,
      Catagory_ID,
      City_area_ID,
      Type_ID,
      Img: req.file ? `/uploads/${req.file.filename}` : null
    });

    await newAd.save();
    res.status(200).json({ message: "Advertisement created successfully", data: newAd });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


//get Advertisement

exports.getAdvertisement = async (req, res) => {
    try {
        const Advertisement = await advertisement.find().populate([
            
            
            {
                path: "Type_ID",
                select: "Name"
            },
            {
                path: "Catagory_ID",
                select: "Name"
            },
            {
                path: "City_area_ID",
                select: "Name"
            }
        ]);

        if (!Advertisement) {
            return res.status(404).json({ error: "Advertisement not found" });
        }

        res.status(200).json(Advertisement);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};


// get Advertisemtn by id
// Controller
exports.getAdvertisementsByCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;


    const ads = await advertisement
      .find({ Catagory_ID: categoryId }) 
     .populate({
        path: 'City_area_ID',
        select: 'Name cityID',
        populate: {
          path: 'cityID',
          model: 'cities', 
          select: 'Name'
        }
      }).populate({
        path: 'Catagory_ID',   
        model: 'adevertisement_catagory',   
        select: 'Name'         
      });
      

    res.status(200).json(ads);
  } catch (e) {
    console.log(e)
    res.status(400).json({ error: e.message });
  }
};

exports.getAdvertisementbyuserId = async (req , res) => {
  try {
     const adv = await advertisement.find({User_ID : req.params.userId}).populate({
        path: 'City_area_ID',
        select: 'Name cityID',
        populate: {
          path: 'cityID',
          model: 'cities', // collection name for cities
          select: 'Name'
        }
      });
     
     res.json(adv);
  } catch (e) {
      console.log(e.message)
      res.status(400).json({error : e.message});
  }
}

// update Advertisement

exports.UpdateAdvertisement = async (req, res) => {
  try {
    const id = req.params.id;

    // Build the update object from request body
    const updatedFields = {
      Name: req.body.Name,
      Price: req.body.Price,
      Description: req.body.Description,
      Feature: req.body.Feature,
      starts_on: req.body.starts_on,
      Ends_on: req.body.Ends_on,
      Catagory_ID: req.body.Catagory_ID,
      City_area_ID: req.body.City_area_ID,
      Type_ID: req.body.Type_ID,
    };

    // If new image uploaded, update Img field
    if (req.file) {
      updatedFields.Img = `/uploads/${req.file.filename}`;
    }

    const AdvertisementDoc = await advertisement.findByIdAndUpdate(
      id,
      updatedFields,
      { new: true, runValidators: true }
    );

    if (!AdvertisementDoc) {
      return res.status(404).json({ error: "Advertisement not found" });
    }

    res.status(200).json({
      message: "Advertisement updated successfully",
      data: AdvertisementDoc
    });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};


// delet Advertisment

exports.deletAdvertisment = async (req , res) => {
    try {
        const id = req.params.id;
        const Advertisement = await advertisement.findByIdAndDelete(id);
        if(!Advertisement){
             return   res.status(404).json({error : 'Advertisment not found'})
        }
         res.status(200).json({message : `Advertisment with id ${id} `})
    } catch (e) {
         res.status(400).json(e.message)
    }
}

exports.geLatesAdv = async (req, res) => {
  try {
    const ads = await advertisement
      .find()
      .sort({ createdAt: -1 })
      .limit(4)
      .populate({
        path: 'City_area_ID',
        select: 'Name cityID',
        populate: {
          path: 'cityID',
          model: 'cities', 
          select: 'Name'
        }
      });

    res.status(200).json(ads);
  } catch (error) {
    console.error("Error in getLatestAdv:", error);
    res.status(500).json({ message: "Server error while fetching latest ads" });
  }
};

// Search advertisements by filters: keyword, category, city area
exports.searchAdvertisements = async (req, res) => {
  try {
    const { keyword, categoryId, cityAreaId } = req.query;

    // Build filter object dynamically
    const filter = {};

    if (keyword) {
      filter.Name = { $regex: keyword, $options: 'i' }; // case-insensitive search
    }

    if (categoryId) {
      filter.Catagory_ID = categoryId;
    }

    if (cityAreaId) {
      filter.City_area_ID = cityAreaId;
    }

    // Fetch ads with populated city area name
    const ads = await advertisement.find(filter)
      .populate({
        path: 'City_area_ID',
        select: 'Name',
        populate: {
          path: 'cityID',
          model: 'cities',
          select: 'Name'
        }
      })
      .populate({
        path: 'Catagory_ID',
        select: 'Name'
      })
      

    res.status(200).json(ads);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Server error while searching advertisements" });
  }
};

