import "./SearchBox.css"
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState } from "react";

export default function SearchBox ({updateInfo}) {
    let[city, setCity] = useState("")
    let[error, setError] = useState(false)

    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = "099138885f8566d949887d44b1d0f130";

    let getWeatherInfo = async() => {
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonResponse = await response.json();
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            };
            console.log(result);
            return result;
        }catch(err){
            throw err;
        }
        
    }


    let handleChange = (evt) => {
        setCity(evt.target.value)
    };
    let handleSubmit = async(evt) => {
        try{
        evt.preventDefault();
        setCity("")
        console.log(city)
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        }catch(err){
            setError(true)
        }
    }
    
    return(
        <div className='SearchBox'>
            <form onSubmit={handleSubmit} action="">
                <TextField id="city" label="City Name" variant="outlined"
                value={city} required onChange={handleChange} />
                <br /><br />
                <Button variant="contained" type='submit' >Search</Button>
                {error && <p style={{color:"red"}}>No such place exists!</p>}
            </form>
        </div>
    )
    }
