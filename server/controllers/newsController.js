import axios from "axios"

export const getNews = async (req,res) =>{
    try{
        const response = await axios.get(
            `https://newsapi.org/v2/everything?q=weather OR climate OR rainfall OR strom&from=2026-03-16&sortBy=publishedAt&apiKey=${process.env.NEWS_API_KEY}`
        );

        //send only articles
        res.json(response.data.articles);
    }catch(error){
        console.error(error.message);

        res.status(500).json({
            error: "Failed to fetch news",
        });
    }
};