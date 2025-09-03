import React, { useEffect } from 'react'
import {  useNavigate } from 'react-router-dom';
import {Detail} from '../App';
import { Button, Table } from 'react-bootstrap';
import GoogleMapComponent from './GoogleMapComponent';
interface Coordinates {
  lat: number;
  lng: number;
}
interface ResultsProps {
  isFetched: boolean;
  dataReceived: any[];
  city:string;
  state:string;
  coordinates:Coordinates,
  setCoordinates: React.Dispatch<React.SetStateAction<Coordinates>>;
  dateHeader:string,
  detailsData:Detail[],
  setDetailsData:React.Dispatch<React.SetStateAction<Detail[]>>,
}
interface WeatherCodeInfo {
  status: string;
  image: any;
}

// Define the mapping object with the correct types
export const weatherCodeMapping: { [key: number]: WeatherCodeInfo } = {
  1000: {
      status: "Clear",
      image: "/Images/WeatherSymbolsForWeatherCodes/clear_day.svg"
  },
  1100: {
      status: "Mostly Clear",
      image: "/Images/WeatherSymbolsForWeatherCodes/mostly_clear_day.svg"
  },
  1101: {
      status: "Partly Cloudy",
      image: "/Images/WeatherSymbolsForWeatherCodes/partly_cloudy_day.svg"
  },
  1102: {
      status: "Mostly Cloudy",
      image: "/Images/WeatherSymbolsForWeatherCodes/mostly_cloudy.svg"
  },
  1001: {
      status: "Cloudy",
      image: "/Images/WeatherSymbolsForWeatherCodes/cloudy.svg"
  },
  2000: {
      status: "Fog",
      image: "/Images/WeatherSymbolsForWeatherCodes/fog.svg"
  },
  2100: {
      status: "Light Fog",
      image: "/Images/WeatherSymbolsForWeatherCodes/fog_light.svg"
  },
  8000: {
      status: "Thunderstorm",
      image: "/Images/WeatherSymbolsForWeatherCodes/tstorm.svg"
  },
  5001: {
      status: "Flurries",
      image: "/Images/WeatherSymbolsForWeatherCodes/flurries.svg"
  },
  5100: {
      status: "Light Snow",
      image: "/Images/WeatherSymbolsForWeatherCodes/snow_light.svg"
  },
  5000: {
      status: "Snow",
      image: "/Images/WeatherSymbolsForWeatherCodes/snow.svg"
  },
  5101: {
      status: "Heavy Snow",
      image: "/Images/WeatherSymbolsForWeatherCodes/snow_heavy.svg"
  },
  7102: {
      status: "Light Ice Pellets",
      image: "/Images/WeatherSymbolsForWeatherCodes/ice_pellets_light.svg"
  },
  7000: {
      status: "Ice pellets",
      image: "/Images/WeatherSymbolsForWeatherCodes/ice_pellets.svg"
  },
  7101: {
      status: "Heavy Ice Pellets",
      image: "/Images/WeatherSymbolsForWeatherCodes/ice_pellets_heavy.svg"
  },
  4000: {
      status: "Drizzle",
      image: "/Images/WeatherSymbolsForWeatherCodes/drizzle.svg"
  },
  6000: {
      status: "Freezing Drizzle",
      image: "/Images/WeatherSymbolsForWeatherCodes/freezing_drizzle.svg"
  },
  6200: {
      status: "Light Freezing Rain",
      image: "/Images/WeatherSymbolsForWeatherCodes/freezing_light_rain.svg"
  },
  6001: {
      status: "Freezing Rain",
      image: "/Images/WeatherSymbolsForWeatherCodes/freezing_rain.svg"
  },
  6201: {
      status: "Heavy Freezing Rain",
      image: "/Images/WeatherSymbolsForWeatherCodes/freezing_rain_heavy.svg"
  },
  4200: {
      status: "Light Rain",
      image: "/Images/WeatherSymbolsForWeatherCodes/rain_light.svg"
  },
  4001: {
      status: "Rain",
      image: "/Images/WeatherSymbolsForWeatherCodes/rain.svg"
  },
  4201: {
      status: "Heavy Rain",
      image: "/Images/WeatherSymbolsForWeatherCodes/rain_heavy.svg"
  },
};
function convertToAmPmTime(isoString: string): string {
  // Create a Date object from the ISO string
  const date = new Date(isoString);

  // Extract hours and minutes
  let hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();

  // Determine AM/PM and adjust hours to 12-hour format
  const amPm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; // Convert 0 or 12 to 12 in 12-hour format

  // Format minutes with leading zero if needed
  const minutesStr = minutes < 10 ? `0${minutes}` : minutes.toString();

  // Construct the formatted time
  return `${hours}:${minutesStr} ${amPm}`;
}
function Details ({isFetched,dataReceived,city,state,coordinates,setCoordinates,dateHeader, detailsData,setDetailsData}: ResultsProps) {
  const navigate = useNavigate();
  // useEffect(() => {
  //   if (dataReceived.length > 0) {
  //     const detailsData1 = [
  //       { label: 'Status', value: `${weatherCodeMapping[dataReceived[0]?.values?.weatherCode]?.status}` },
  //       { label: 'Max Temperature', value: `${dataReceived[0]?.values?.temperatureMax}°F` },
  //       { label: 'Min Temperature', value: `${dataReceived[0]?.values?.temperatureMin}°F` },
  //       { label: 'Apparent Temperature', value: `${dataReceived[0]?.values?.temperatureApparent}°F` },
  //       { label: 'Sun Rise Time', value: `${convertToAmPmTime(dataReceived[0]?.values?.sunriseTime)}` },
  //       { label: 'Sun Set Time', value: `${convertToAmPmTime(dataReceived[0]?.values?.sunsetTime)}` },
  //       { label: 'Humidity', value: `${dataReceived[0]?.values?.humidity}%` },
  //       { label: 'Wind Speed', value: `${dataReceived[0]?.values?.windSpeed}mph` },
  //       { label: 'Visibility', value: `${dataReceived[0]?.values?.visibility}mi` },
  //       { label: 'Cloud Cover', value: `${dataReceived[0]?.values?.cloudCover}%` },
  //     ];
  //     setDetailsData(detailsData1);
  //   }
  // }, [dataReceived, setDetailsData]);
  let detailsData1:any=[], rowClickedDetailsData:any=[];
  const formatDateString = (dateString: string): string => {
    // Validate the dateString before using it
    if (!dateString || isNaN(Date.parse(dateString))) {
      return "Invalid Date";
    }
  
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };
  
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', options).format(date);
  };
  
  const openTwitter = () => {
    const message = encodeURIComponent(`Hi, The Temperatue in ${city}, ${state} on ${formatDateString(dataReceived[0]?.startTime)} is ${dataReceived[0]?.values?.temperatureApparent}°F and the conditions are  ${weatherCodeMapping[dataReceived[0]?.values?.weatherCode]['status']} #CSCI571WeatherSearch`);
    const twitterUrl = `https://twitter.com/intent/tweet?text=${message}`;
    window.open(twitterUrl, "_blank");
  };
  // if(dataReceived.length>0){
  // detailsData1 = [
  //   { label: 'Status', value: `${weatherCodeMapping[dataReceived[0]?.values?.weatherCode]['status']}` },
  //   { label: 'Max Temperature', value: `${dataReceived[0]?.values?.temperatureMax}°F` },
  //   { label: 'Min Temperature', value: `${dataReceived[0]?.values?.temperatureMin}°F` },
  //   { label: 'Apparent Temperature', value: `${dataReceived[0]?.values?.temperatureApparent}°F` },
  //   { label: 'Sun Rise Time', value: `${convertToAmPmTime(dataReceived[0]?.values?.sunriseTime)}` },
  //   { label: 'Sun Set Time', value: `${convertToAmPmTime(dataReceived[0]?.values?.sunsetTime)}` },
  //   { label: 'Humidity', value: `${dataReceived[0]?.values?.humidity}%` },
  //   { label: 'Wind Speed', value: `${dataReceived[0]?.values?.windSpeed}mph` },
  //   { label: 'Visibility', value: `${dataReceived[0]?.values?.windSpeed}mi` },
  //   { label: 'Cloud Cover', value: `${dataReceived[0]?.values?.windSpeed}%` },
  // ];
  // setDetailsData(detailsData1);
  // }
  return (
    <div style={{ width: '85%', margin: '0 auto',marginTop:'50px' }}> {/* Center and set width */}
    { isFetched && <>
   
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
  <Button
    variant="light" 
    onClick={()=>navigate('/results')}
    style={{
      border: '1px solid black',
      padding: '0.5rem',
      fontSize: '1.5rem',
      width:'89px',
      height:'45px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',

    }}
  >
    	&lt; <span style={{color:'grey',fontWeight:'bold'}}>List</span>
  </Button>

  <h3>{formatDateString(dateHeader)}</h3>
  <Button
    variant="light" 
    onClick={openTwitter}
    style={{
      backgroundColor: 'white',
      border: '1px solid black',
      padding: '0.5rem',
      fontSize: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      fill="currentColor" 
      viewBox="0 0 16 16"
      style={{ color: 'black' }}
    >
      <path d="M9.5,6.8l5.8-6.2h-1.4l-5,5.4l-4-5.4H0l6.2,8.2L0,15.5h1.4l5.4-5.9l4.4,5.9H16L9.5,6.8z M2.1,1.6h2.2l9.7,12.9h-2.2L2.1,1.6z"/>
    </svg>
  </Button>
</div>
      <Table 
      striped 
      borderless 
      style={{ width: '100%'}}
    >
      <tbody>
        {detailsData.map((row:any,index:number) => (
          <tr key={index}>
            <td style={{ fontWeight: 'bold', color: 'black' ,paddingRight: '0px',marginRight:'0px',width: '30%', whiteSpace: 'nowrap',}}>{row.label}</td>
            <td style={{ width: '70%' }}>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </Table>
   
    <GoogleMapComponent coordinates={coordinates}/>
    </>}
    </div>
    
  );
}

export default Details