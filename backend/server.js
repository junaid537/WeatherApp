//const mongoose=require('mongoose')
//const { MongoClient, ServerApiVersion } = require('mongodb');
//const uri = "mongodb+srv://mkhalidijunaid100:helloMom@clusterjunaid.9ck73.mongodb.net/?retryWrites=true&w=majority&appName=ClusterJunaid";
const express = require('express');
require('dotenv').config();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const app = express();
//const { MongoClient } = require("mongodb");
const Favourite = require('./model/favourite.js');
const mongoose=require('mongoose')
app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname,'build')));
app.use(bodyParser.json({ type: 'application/json' }));
const axios = require('axios');
// Define constants
const MONGODB_URI = "mongodb+srv://mkhalidijunaid100:helloMom@clusterjunaid.9ck73.mongodb.net/MJIK?retryWrites=true&w=majority&tls=true&tlsInsecure=true"; //add DB name
const PORT = process.env.PORT || 9000;

/*console.log("hello")
MongoClient.connect(MONGODB_URI)
  .then((client) => {
    console.log("hi")
    db = client.db("JKhalidiDatabase"); // Junaid's database name
    favouritesCollection = db.collection("ClusterJunaid"); // Collection name
    console.log("Connected to MongoDB Atlas");
  })
  .catch((err) => console.error("MongoDB connection error:", err));*/
// Enable Mongoose debug mode for detailed connection logging

// MongoDB connection function using Mongoose
const connectDB = async () => {
  try {
    console.log('heyyyyy')
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB Atlas");
    //672942a04fdaf642b705ac4b

  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // Exit if MongoDB connection fails
  }
};
/*const favouriteSchema = new mongoose.Schema({
    // Define your schema fields here, e.g.:
    city: String,
    state: String,
  },
  { collection : 'Favourites' }
);
  
 const Favourite = mongoose.model('Favourites', favouriteSchema);*/
  const fetchAllFavourites = async () => {
    try {
      const favourites = await Favourite.find(); // Fetch all documents
      console.log("All Favourites:", favourites);
      return favourites;
    } catch (error) {
      console.error("Error fetching favourites:", error);
    }
  };
  connectDB()
  // Connect to the database and fetch data
  

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
if (!GOOGLE_API_KEY) {
  console.error("Missing GOOGLE_API_KEY environment variable. Set it in a .env file or your environment.");
  process.exit(1);
}
//const uri = "mongodb+srv://mkhalidijunaid100:helloMom@clusterjunaid.9ck73.mongodb.net/JKhalidiDatabase?retryWrites=true&w=majority&appName=ClusterJunaid";




// Call the function to connect to MongoDB Atlas
//connectDB();
app.get('/', (req, res) => {
    res.send('Server is running!');
    //connectDB().then(fetchAllFavourites);
});
app.get('/favourites', async (req, res) => {
    const favourites = await fetchAllFavourites();
    res.json(favourites);
});
app.delete('/favourites', async (req, res) => {
    try {
      const { city, state } = req.query;  // Get city and state from query params
      
      if (!city || !state) {
        return res.status(400).json({ message: 'City and state are required' });
      }
  
      // Find and delete the row by city and state
      const result = await Favourite.findOneAndDelete({ city, state });
  
      if (result) {
        res.status(200).json({ message: 'Row deleted successfully' });
      } else {
        res.status(404).json({ message: 'Row not found with the provided city and state' });
      }
    } catch (err) {
      res.status(500).json({ message: 'Error deleting row', error: err });
    }
  });
  app.post('/favourites', async (req, res) => {
    const { city, state } = req.body;
  
    if (!city || !state) {
      return res.status(400).json({ message: 'City and State are required.' });
    }
  
    try {
      const newFavourite = new Favourite({ city, state });
      await newFavourite.save();
      res.status(201).json({ message: 'City and State added successfully!' });
    } catch (err) {
      res.status(500).json({ message: 'Error adding city and state.', error: err.message });
    }
  });
app.get('/autocomplete', async (req, res) => {
    console.log(req.query.input);
    const input = req.query.input;
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${input}&types=(cities)&key=${GOOGLE_API_KEY}`;

    try {
        const response = await axios.get(url);
        console.log("res", response);
        res.send(response.data);
    } catch (error) {
        console.error('Error fetching data from Google Places API:', error);
        res.status(500).send({ error: 'Error fetching suggestions' });
    }
});




app.get('/api/v2/tomorrow', async (req, res) => {

    const FIELDS = "temperature,sunriseTime,sunsetTime,temperatureApparent,temperatureMin,temperatureMax,windSpeed,windDirection,pressureSeaLevel,weatherCode,precipitationProbability,precipitationType,visibility,moonPhase,cloudCover,humidity,uvIndex";
    const UNITS = "imperial";
    const TIMESTEPS = "1d,1h";
    const TIMEZONE = "America/Los_Angeles";
    API_KEY = "XOqfWek85TE1R2UOftXMwodhVfThI98F" 
    const LAT = req.query.lat;
    const LONG = req.query.long;
    console.log(LAT);

    if (!LAT || !LONG) {
        return res.status(400).send("Missing latitude or longitude");
    }
    const LOCATION_LAT_LONG = `${LAT},${LONG}`;
    const url = `https://api.tomorrow.io/v4/timelines?location=${LOCATION_LAT_LONG}&fields=${FIELDS}&units=${UNITS}&timesteps=${TIMESTEPS}&startTime=now&timezone=${TIMEZONE}&apikey=${API_KEY}`;

    try {
        const response = await axios.get(url);
        res.send(response.data);  // Send the response data back to the client
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Error fetching data from Tomorrow.io');
    }
});
 app.get('*', (req,res) => {
     res.sendFile(path.resolve(__dirname,'build','index.html'))
   });
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
