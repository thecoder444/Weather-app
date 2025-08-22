import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"

export default function WeatherApp () {
    let [weatherInfo, setWeatherInfo] = useState(null)

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
   return(
        <div style={{textAlign: "center"}}>
            <h2>Weather App By Ujjwal Mishra</h2>
            <SearchBox updateInfo={updateInfo} />
            {/* <InfoBox info={weatherInfo} /> */}
            {weatherInfo && <InfoBox info={weatherInfo} />}
        </div>
    )
}