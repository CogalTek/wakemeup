const express = require("express")
const router = express.Router()
const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const getEphemeride = async () => {
    let config = {
        method: 'get',
        maxBodyLength: Infinity,
        url: `https://api.meteo-concept.com/api/ephemeride/0?token=${process.env.API_KEY}`,
        headers: { }
    };

    try {
        const response = await axios.request(config);
        return response.data;
    } catch (error) {
        console.error('Error fetching ephemeride:', error);
        throw error;
    }
}

const getMeteo = async () => {
    let config = {
        method: 'get',
        maxBodyLength: Infinity,
        url: `https://api.meteo-concept.com/api/forecast/daily/0?token=${process.env.API_KEY}`,
        headers: { }
    };

    try {
        const response = await axios.request(config);
        return response.data;
    } catch (error) {
        console.error('Error fetching meteo:', error);
        throw error;
    }
}

router.get("/", async (req, res) => {
    try {
        const [ephemerideData, meteoData] = await Promise.all([
            getEphemeride(),
            getMeteo()
        ]);

        if (!ephemerideData || !meteoData) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch data from external APIs"
            });
        }
        res.status(200).json({
            success: true,
            message: "Données météo récupérées avec succès",
            ephemeride: ephemerideData,
            meteo: meteoData
        })
    } catch (error) {
        console.error('Error in /wakeup route:', error);
        return res.status(500).json({
            success: false,
            message: "An error occurred while fetching data",
            error: error.message
        });
    }
});

module.exports = router;