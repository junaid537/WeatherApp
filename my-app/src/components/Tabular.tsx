import React from 'react';
import styled from 'styled-components';
import { Container, Row, Col, Table } from 'react-bootstrap';
import { Detail } from '../App';
import {  useNavigate } from 'react-router-dom';

interface TabularProps {
    dataReceived:any[];
    detailsData:Detail[],
    setDetailsData:React.Dispatch<React.SetStateAction<Detail[]>>,
    setDateHeader:React.Dispatch<React.SetStateAction<string>>;
}


  interface WeatherCodeInfo {
    status: string;
    image: any;
}

// Define the mapping object with the correct types
const weatherCodeMapping: { [key: number]: WeatherCodeInfo } = {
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


const formatDateString = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };
  
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', options).format(date);
  };
const Tabular: React.FC<TabularProps>= ({ dataReceived , detailsData,setDetailsData,setDateHeader}) => {
  const navigate = useNavigate();

    console.log('Data Received at Tabular:', dataReceived);
    const handleDataRowClick = (row: any) => {
      console.log('Row clicked:', row);
      let newdetailsData = [
        { label: 'Status', value: `${weatherCodeMapping[row?.values?.weatherCode]['status']}` },
        { label: 'Max Temperature', value: `${row?.values?.temperatureMax}°F` },
        { label: 'Min Temperature', value: `${row?.values?.temperatureMin}°F` },
        { label: 'Apparent Temperature',value: `${row?.values?.temperatureApparent}°F` },
        { label: 'Sun Rise Time', value: `${convertToAmPmTime(row?.values?.sunriseTime)}` },
        { label: 'Sun Set Time', value: `${convertToAmPmTime(row?.values?.sunsetTime)}` },
        { label: 'Humidity', value: `${row?.values?.humidity}%` },
        { label: 'Wind Speed', value: `${row?.values?.windSpeed}mph` },
        { label: 'Visibility', value: `${row?.values?.windSpeed}mi` },
        { label: 'Cloud Cover', value: `${row?.values?.windSpeed}%` },
      ];
      setDetailsData(newdetailsData);
      setDateHeader(row?.startTime);
      navigate('/details');
  
  }
  return (
    
    <Table   responsive style={{ margin: '0 auto' }}>
    <thead>
      <tr>
        <th>#</th>
        <th>Date</th>
        <th>Status</th>
        <th>Temp. High(°F)</th>
        <th>Temp. Low(°F)</th>
        <th>Wind Speed(mph)</th>
      </tr>
    </thead>
    <tbody>
      {dataReceived?.length === 0 ? (
        <tr>
          <td colSpan={6} style={{ textAlign: 'center' }}>No data available</td>
        </tr>
      ) : (
        dataReceived?.map((row,ind) => (
         
        <tr key={ind} onClick={() => handleDataRowClick(row)}>
          <td style={{ color: 'black', fontWeight: 'bold' }}>{ind+1}</td>
          <td style={{ color: 'blue', textDecoration: 'underline' }}>{formatDateString(row?.startTime)}</td>
          <td><img src={weatherCodeMapping[row?.values?.weatherCode].image} style={{width: "40px", height: "40px",marginRight:'px'}} alt="" /><span>{weatherCodeMapping[row?.values?.weatherCode].status}</span></td>
          <td>{row?.values?.temperatureMax}</td>
          <td>{row?.values?.temperatureMin}</td>
          <td>{row?.values?.windSpeed}</td>
        </tr>
        
      )))}
    </tbody>
  </Table>
   
  );
};

export default Tabular;
//{weatherCodeMapping[row?.values?.weatherCode].image}
