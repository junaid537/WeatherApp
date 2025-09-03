import React, { useEffect, useState } from 'react';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Button from 'react-bootstrap/Button';
import Tabular from './Tabular';
import ChartOne from './ChartOne';
import { useNavigate } from 'react-router-dom';
import { SlowBuffer } from 'buffer';
import {Row} from '../App';
import axios from 'axios';
import ChartTwo from './ChartTwo';
import { Detail } from '../App';
import { weatherCodeMapping } from './Details';
interface Coordinates {
  lat: number;
  lng: number;
}
interface ResultsProps {
    isFetched: boolean;
    dataReceived: any[];
    city: string;
    state: string;
    isStarClicked: boolean;
    setIsStarClicked: React.Dispatch<React.SetStateAction<boolean>>;
    favouritesData: Row[];
    setFavouritesData: React.Dispatch<React.SetStateAction<Row[]>>;
    chartData:any[];
    coordinates:Coordinates;
    detailsData:Detail[],
    setDetailsData:React.Dispatch<React.SetStateAction<Detail[]>>,
    setDateHeader:React.Dispatch<React.SetStateAction<string>>;
  }
  interface Location {
    city: string;
    state: string;
  }
function Results({ isFetched,dataReceived,city,state,isStarClicked,setIsStarClicked,favouritesData,setFavouritesData, chartData,coordinates , detailsData,setDetailsData,setDateHeader}: ResultsProps) {
  const [key, setKey] = useState<string>('home');
  const navigate = useNavigate();
  console.log('Data Received at results:', dataReceived);
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch('/favourites');//http
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data: Row[] = await response.json();
        console.log(data);
        setFavouritesData(data);
        // Check if city and state match any entry in the fetched data
        //const newCity=city.split(',');
        const isMatchFound = data.some(
          (row) => row.city.toLowerCase() === city.toLowerCase() && row.state.toLowerCase() === state.toLowerCase()
        );

        // Set isStarClicked to true if match is found, false otherwise
        setIsStarClicked(isMatchFound);
      } catch (error: any) {
        
      } finally {
        //setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const handleStarClick = async() => {
      // Toggle the state between true and false   
      
      //const newCity=city.split(',')[0];
    if(!isStarClicked){
      
        try {
          // Send a POST request using Axios
          const locationData = { city, state };
          const response = await axios.post('/favourites', locationData);//http
    
          // Handle the response
          if (response.status === 200) {
            console.log('Added successfully in favs')
          } 
        } catch (error) {
          
        }
      
    }else{
      try {
        //http
        const response = await fetch(`/favourites?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}`, {
          method: 'DELETE',
        });
  
        if (!response.ok) {
          throw new Error('Failed to delete item');
        }
  
        // Update the state to remove the deleted row
        //setRows(rows.filter(row => row.city !== city || row.state !== state));
      } catch (error: any) {
        //setError(error.message);
      }
    }
    setIsStarClicked(!isStarClicked);
    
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
  const handleDetailClick = () => {
    let newdetailsData = [
      { label: 'Status', value: `${weatherCodeMapping[dataReceived[0]?.values?.weatherCode]?.status}` },
      { label: 'Max Temperature', value: `${dataReceived[0]?.values?.temperatureMax}°F` },
      { label: 'Min Temperature', value: `${dataReceived[0]?.values?.temperatureMin}°F` },
      { label: 'Apparent Temperature', value: `${dataReceived[0]?.values?.temperatureApparent}°F` },
      { label: 'Sun Rise Time', value: `${convertToAmPmTime(dataReceived[0]?.values?.sunriseTime)}` },
      { label: 'Sun Set Time', value: `${convertToAmPmTime(dataReceived[0]?.values?.sunsetTime)}` },
      { label: 'Humidity', value: `${dataReceived[0]?.values?.humidity}%` },
      { label: 'Wind Speed', value: `${dataReceived[0]?.values?.windSpeed}mph` },
      { label: 'Visibility', value: `${dataReceived[0]?.values?.visibility}mi` },
      { label: 'Cloud Cover', value: `${dataReceived[0]?.values?.cloudCover}%` },
    ];
    setDetailsData(newdetailsData);
    setDateHeader(dataReceived[0]?.startTime);
    navigate('/details');
  }
  return (
    <>
    {isFetched && 
    <div style={{ width: '85%', margin: '0 auto' }}> {/* Center and set width */}
    <h3 style={{ display: 'flex', justifyContent: 'center',marginTop:'50px'}}>Forecast at {city.split(',')[0]}, {state}</h3>
    <div style={{ display: 'flex', justifyContent: 'flex-end'}}>
      <Button 
        variant="light" // Using 'light' variant for a light grey background
        onClick={handleStarClick}
        style={{
          cursor: "pointer",
          display: 'flex', 
          alignItems: 'center', 
          backgroundColor: '#f8f9fa', // Light grey background
          color: 'black', // Black text color
          border: '1px solid #ccc', // Optional: adding a border for better visibility
          height: '45px', // Keeping button height consistent
          
        }}
        
      >
        <i 
          className={`bi ${isStarClicked ? 'bi-star-fill' : 'bi-star'}`} 
          style={{
            marginRight: '5px',
            
            fontSize: '2rem', // Increased size for the star icon
            color: isStarClicked ? 'yellow' : 'black' ,// Ensure the icon is black
            //fill: isStarClicked ? 'yellow' : 'white',
          }} 
        ></i>

      </Button>
      <div onClick={handleDetailClick} style={{display:'flex'}}><h5 style={{color:'grey',fontWeight:600,paddingTop:'10px',cursor: "pointer"}}>Details </h5><span className='rotated'>&gt;</span></div>
    </div>
    <Tabs
      id="controlled-tab-example"
      activeKey={key}
      onSelect={(k: string | null) => setKey(k || 'home')}
      className="mb-3 ms-auto"  // Right-aligns the tabs
      style={{ display: 'flex', justifyContent: 'flex-end' }} // Align tabs to the right
    >
      <Tab eventKey="home" title="Day View">
      
        <Tabular  dataReceived={dataReceived} detailsData ={detailsData} setDetailsData={setDetailsData} setDateHeader={setDateHeader}/>
      </Tab>
      <Tab eventKey="profile" title="Daily Temp. Chart">
       
        <ChartOne dataReceived={dataReceived} isFetched={isFetched}/>
      </Tab>
      <Tab eventKey="contact" title="Meteogram" >
          <ChartTwo chartData={chartData} coordinates={coordinates}/>
      </Tab>
    </Tabs>
    </div>}
    </>
  );
}

export default Results;
