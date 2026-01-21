import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

import rainSound from "../assets/rain.mp3";
import snowSound from "../assets/snow.mp3";
import clearSound from "../assets/clear.mp3";

const Temperature = () => {
    const [city, setCity] = useState("");
    const [temp, setTemp] = useState(null);
    const [bgClass, setBgClass] = useState("");
    const [overlay, setOverlay] = useState("");
    const [sound, setSound] = useState(null);

    const playSound = (src) => {
        if (sound) sound.pause();
        const audio = new Audio(src);
        audio.loop = true;
        audio.volume = 0.4;
        audio.play();
        setSound(audio);
    };

    const setBackgroundByTime = (lon, timezone) => {
        const localHour = new Date().toLocaleString("en-US", {
            timeZone: timezone,
            hour: "numeric",
            hour12: false
        });

        if (lon > 0 && localHour < 12) setBgClass("east-morning");
        else if (lon > 0) setBgClass("east-evening");
        else if (localHour < 12) setBgClass("west-morning");
        else setBgClass("west-evening");
    };

    const getWeather = () => {
        if (!city) return;

        axios.get(
            "https://geocoding-api.open-meteo.com/v1/search",
            { params: { name: city, count: 1 } }
        )
        .then(res => {
            const { latitude, longitude } = res.data.results[0];

            return axios.get(
                "https://api.open-meteo.com/v1/forecast",
                {
                    params: {
                        latitude,
                        longitude,
                        current_weather: true,
                        timezone: "auto"
                    }
                }
            ).then(weatherRes => {
                const data = weatherRes.data;
                setTemp(data.current_weather.temperature);
                setBackgroundByTime(longitude, data.timezone);

                const code = data.current_weather.weathercode;

                if (code >= 70) {
                    setOverlay("snow");
                    playSound(snowSound);
                } else if (code >= 60) {
                    setOverlay("rain");
                    playSound(rainSound);
                } else {
                    setOverlay("");
                    playSound(clearSound);
                }
            });
        })
        .catch(err => console.error(err));
    };

    return (
        <div className={`weather-app ${bgClass}`}>
            {overlay && <div className={overlay}></div>}

            {/* 🏙️ City skyline */}
            <div className="skyline"></div>

            <div className="content">
                <div className="head">
                    <Link to="/">Main Page</Link>
                    <Link to="/temperature">Weather Page</Link>
                </div>

                <h2>🌍 Smart Atmos Weather</h2>

                <input
                    type="text"
                    placeholder="Enter city name"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="search-box"
                />

                <br /><br />

                <button onClick={getWeather} className="btn">
                    Get Weather
                </button>

                {temp !== null && (
                    <h1 className="temp">{temp} °C</h1>
                )}
            </div>
        </div>
    );
};

export default Temperature;
