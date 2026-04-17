import axios from "axios"

export const getNews = async (req,res) =>{
    try{
       const { city } = req.query;

const query = city
  ? `${city} weather`
  : "weather climate rainfall";

const response = await axios.get(
  `https://newsapi.org/v2/everything?q=${encodeURIComponent(
    query
  )}&language=en&sortBy=publishedAt&apiKey=${process.env.NEWS_API_KEY}`
);
        

        //send only articles
        res.json(response.data);
    }catch(error){
        console.error(error.message);

        res.status(500).json({
            error: "Failed to fetch news",
        });
    }
};