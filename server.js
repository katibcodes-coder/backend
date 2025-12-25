const mongoose = require('mongoose');
const express = require('express');
const connectDB = require('./common/db.utls');
const roles = require("./models/roles.model");
const {user} = require('./models/user.model');
const {countries} = require('./models/countries.model');
const {province} = require('./models/province.model');
const {cities} = require('./models/cities.model');
const {city_area} = require('./models/city_area.model');
const {advertisement_status} = require('./models/advertisement_status.model');
const {advertisement_types} = require('./models/advertisement_types.model');
const {sub_catagory} = require('./models/sub_catagory.model');
const {advertisement} = require('./models/advertisement.model');
const contactRoutes = require("./routes/contact.route");
const path = require('path');



const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
connectDB();

const app =express();
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));


app.use('/api/role' , require('./routes/roles.routes'));
app.use('/api/user' , require('./routes/user.routes'));
app.use('/api/country', require('./routes/countries.routes'));
app.use('/api/province', require('./routes/province.routes'));
app.use('/api/city', require('./routes/cities.routes'));
app.use('/api/city_area' , require('./routes/city_area.routes'));
app.use('/api/status' , require('./routes/advertisement_status.routes'));
app.use('/api/types' , require('./routes/advertisement_types.routes'));
app.use('/api/catagory' , require('./routes/adevertisement_catagory.routes'));
app.use('/api/subCatagory' , require('./routes/sub_catagory.routes'));
app.use('/api/advertisment' , require('./routes/advertisement.routes'));
app.use("/api/contact", contactRoutes);
// app.use("/api/contact", require('./routes/contact.route'));


app.listen(process.env.PORT , ()=>{
    console.log(`app is listen at port ${process.env.PORT}`)
})
