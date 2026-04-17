import axios from "axios";

export const getForecast = async (req, res) => {
  try {
    const { city } = req.params;   // ✅ FIXED
   
    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }
    console.log(req.params);
    
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&APPID=${process.env.WEATHER_API_KEY}&units=metric`
    );

    res.json(response.data);
  } catch (err) {
    console.error("Forecast Error:", err.message);

    res.status(500).json({
      error: "Failed to fetch forecast data",
    });
  }
};