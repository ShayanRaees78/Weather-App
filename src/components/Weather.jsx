import './Weather.css'
import search_icon from '../assets/search.icon.png'
import clear_icon from '../assets/Sun.svg'
import drizzle_icon from '../assets/drizzle.svg'
 import rain_icon from '../assets/Rain.png.svg'
 import snow_icon from '../assets/snow.png.svg'
import wind_icon from '../assets/wind.png.svg'
import humidity_icon from '../assets/Humidity.svg'
import { useEffect, useState, useRef, useCallback, useMemo } from 'react'
const apiKey = import.meta.env.VITE_API_KEY;
const Weather = () => {
  const inputRef = useRef()
  const [weatherData, setWeatherData] = useState(false);
  const allIcons = useMemo(() => ({
    "01d":clear_icon,
    "01n":clear_icon,
    "02d":drizzle_icon,
    "02n":drizzle_icon,
    "03d":rain_icon,
    "03n":rain_icon,
    "04d":snow_icon,
    "04n":snow_icon,
    "09d":wind_icon,
    "09n":wind_icon
  }), []);

  const search  = useCallback(async(city)=>{
    if(city===""){
      alert("Enter City or Country Name");
      return;
    }
    try{
      const url =  `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
      const response = await fetch(url);
      const data = await response.json();

if(!response.ok){
  alert(data.message);
  return;
}

      console.log(data);
      const icon = allIcons[data.weather[0].icon] || clear_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed:data.wind.speed,
        temperature:Math.floor(data.main.temp),
        location:data.name,
        icon:icon
      })
    } catch (error) {
      console.error('Weather fetch failed:', error);
    }
  }, [allIcons]);

  useEffect(() => {
    ("London");
  }, [search]);
  return (
    <div className='weather'>
      <div className='search-bar'>
        <input ref={inputRef} type="text" placeholder='Search' />
        <img src={search_icon} alt='' onClick={()=>search(inputRef.current.value)}/>
      </div>
      <img src={weatherData.icon} alt="" className='weather-icon'/>
      <p className='temperature'>{weatherData.temperature}°C</p>
      <p className='location'>{weatherData.location}</p>

      <div className="weather-data">
      <div className="col"><img src={humidity_icon} alt="" /></div>
      <div>
        <p>{weatherData.humidity} %</p>
        <span>Humidity</span>
      </div>
      <div className="col"><img src={wind_icon} alt="" /></div>
      <div>
        <p>{weatherData.windSpeed}Km/h</p>
        <span>Wind speed</span>
      </div>
      </div>
    </div>
  )
}

export default Weather
