import React, { useEffect, useState } from 'react'
import {  useNavigate } from 'react-router-dom';
import { Row as CustomRow} from '../App';
import {  Col, Container, Row,Dropdown, ProgressBar, Alert } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import ErrorAlert from './ErrorAlert';
import Results from './Results';
interface Coordinates {
  lat: number;
  lng: number;
}

interface Props {
  isFetched: boolean;
  setIsFetched: React.Dispatch<React.SetStateAction<boolean>>;
  dataReceived: any[];
  setDataReceived: React.Dispatch<React.SetStateAction<any[]>>;
  city: string;
  setCity: React.Dispatch<React.SetStateAction<string>>;
  state: string;
  setState: React.Dispatch<React.SetStateAction<string>>;
  coordinates:Coordinates,
  setCoordinates: React.Dispatch<React.SetStateAction<Coordinates>>;
  setDateHeader:React.Dispatch<React.SetStateAction<string>>;
  chartData:any[];
  setChartData:React.Dispatch<React.SetStateAction<any[]>>;
  rows: CustomRow[];
setRows: React.Dispatch<React.SetStateAction<CustomRow[]>>;
}
// Google Places Autocomplete
interface PlacePrediction {
  description: string;
  place_id: string;
}
const GOOGLE_API_KEY: string | undefined = process.env.REACT_APP_GOOGLE_API_KEY;
const flag:boolean=true;
let LAT:string='';
let LONG:string='';
const stateDictionary : { [key: string]: string } = {
  "Alabama": "AL",
  "Alaska": "AK",
  "Arizona": "AZ",
  "Arkansas": "AR",
  "California": "CA",
  "Colorado": "CO",
  "Connecticut": "CT",
  "Delaware": "DE",
  "District Of Columbia": "DC",
  "Florida": "FL",
  "Georgia": "GA",
  "Hawaii": "HI",
  "Idaho": "ID",
  "Illinois": "IL",
  "Indiana": "IN",
  "Iowa": "IA",
  "Kansas": "KS",
  "Kentucky": "KY",
  "Louisiana": "LA",
  "Maine": "ME",
  "Maryland": "MD",
  "Massachusetts": "MA",
  "Michigan": "MI",
  "Minnesota": "MN",
  "Mississippi": "MS",
  "Missouri": "MO",
  "Montana": "MT",
  "Nebraska": "NE",
  "Nevada": "NV",
  "New Hampshire": "NH",
  "New Jersey": "NJ",
  "New Mexico": "NM",
  "New York": "NY",
  "North Carolina": "NC",
  "North Dakota": "ND",
  "Ohio": "OH",
  "Oklahoma": "OK",
  "Oregon": "OR",
  "Pennsylvania": "PA",
  "Rhode Island": "RI",
  "South Carolina": "SC",
  "South Dakota": "SD",
  "Tennessee": "TN",
  "Texas": "TX",
  "Utah": "UT",
  "Vermont": "VT",
  "Virginia": "VA",
  "Washington": "WA",
  "West Virginia": "WV",
  "Wisconsin": "WI",
  "Wyoming": "WY"
};
const statesArr: string[] = Object.keys(stateDictionary);

const Formi = ({ isFetched, setIsFetched,dataReceived,setDataReceived ,city,setCity,state,setState,coordinates,setCoordinates,setDateHeader,chartData,setChartData,rows,setRows}: Props) => {
  const [street, setStreet] = useState<string>('');  
  const [data, setData] = useState<any>(null);//autocomplete
  const [loading, setLoading] = useState<boolean>(false);
  //const [error, setError] = useState<string | null>(null);//error in fetching
  const navigate = useNavigate();
  
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [suggestions, setSuggestions] = useState<PlacePrediction[]>([]);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const [streetError, setStreetError] = useState<boolean>(false);
  const [cityError, setCityError] = useState<boolean>(false);
  const [stateError, setStateError] = useState<boolean>(false);
  const[stateDropdown,setStateDropdown]=useState<boolean>(false);
  const [isLocationChecked, setIsLocationChecked] = useState<boolean>(false);
  const [alertshow, setAlertShow] = useState<boolean>(false);
  //for tomorrow api data
  useEffect(() => {
    if (city) {
      fetchSuggestions(city);
    } else {
      setShowDropdown(false);
    }
  }, [city]);
  // useEffect(() => {
  //   if (city && showDropdown) {
  //     fetchSuggestions(city);
  //   } else {
  //     setShowDropdown(false);
  //   }
  // }, [city, showDropdown]);
  

  //console.log(state);
const fetchSuggestions = async (input: string) => {
    if (!input) return;
    console.log(input);//http
    const url = `/autocomplete?input=${input}`;
    
    try {
      const response = await fetch(url);
      const data = await response?.json();
      setData(data);
      if (data.predictions) {
        let arr=[];
        for(let obj of data.predictions){
          arr.push({"description":obj.description,"place_id":obj.place_id});
        }
        setSuggestions(arr);
        setShowDropdown(true);
      }
    } catch (error:any) {
      console.error('Error fetching suggestions:', error);
      
    }
  };
  const handleSubmit = async (): Promise<void> => {
    setLoading(true);setIsFetched(false);setAlertShow(false);setShowDropdown(false);
    if(isLocationChecked){
      try{
        const ipinfoURL:string=`https://ipinfo.io/?token=e88658ecaf5d2e`;
      const ipinfoResponse = await fetch(ipinfoURL);
      const ipinfoData = await ipinfoResponse.json();
    console.log('IP info data:', ipinfoData);
    const ipinfoLoc = ipinfoData.loc.split(',');
    LAT = ipinfoLoc[0];
    LONG = ipinfoLoc[1];
    console.log({ "lat": parseInt(LAT), "lng": parseInt(LONG) });
    //setCoordinates({ "lat": LAT, "lng": LONG });
    setCity(ipinfoData.city);
    setState(ipinfoData.region);//http
    const response = await fetch(`/api/v2/tomorrow?lat=${LAT}&long=${LONG}`);
    if (!response.ok) {
      const errorBody = await response.text().catch(() => '');
      console.error('Tomorrow API error', response.status, errorBody);
      setAlertShow(true);
      throw new Error('Network response from tomorrow API was not ok');
  }

  const tomorrowAPIdata = await response.json(); // Assuming your backend returns JSON

  console.log('Data received:', tomorrowAPIdata);
  setLoading(false);
  setIsFetched(true);
  setDataReceived(tomorrowAPIdata?.['data']?.['timelines']?.[0]?.['intervals']);
  setChartData(tomorrowAPIdata?.['data']?.['timelines']?.[1]?.['intervals']);
  
  //setDateHeader(tomorrowAPIdata?.['data']?.['timelines']?.[0]?.['intervals']?.[0]?.['startTime']);
  console.log('New data set in Formi:', tomorrowAPIdata?.['timelines']?.[0]?.['intervals']);
  console.log('chartData',tomorrowAPIdata?.['data']?.['timelines']?.[1]?.['intervals']);
  navigate('/results');
      }catch (error) {
        console.error('Error fetching data:', error);
        setAlertShow(true);
        setIsFetched(false);
    }finally {
      setLoading(false);
    }
      

    }else{
    try {
        const apiKey: string = process.env.REACT_APP_GOOGLE_API_KEY || '';
        const GeocodeUrl: string = `https://maps.googleapis.com/maps/api/geocode/json?address=${street}+${city}+${state}&key=${apiKey}`;
        
        // Fetch latitude and longitude
        const geocodeResponse = await fetch(GeocodeUrl);
        if (!geocodeResponse.ok) {
            throw new Error('Network response from Geocode was not ok');
        }

        const geocodeData = await geocodeResponse.json();
        if (geocodeData.status === 'OK') {
            LAT = geocodeData.results[0].geometry.location.lat;
            LONG= geocodeData.results[0].geometry.location.lng; // Change 'long' to 'lng'
            console.log({ "lat": LAT, "lng": LONG });
            //setCoordinates({ "lat": LAT, "lng": LONG });
            // Fetch data from your local Node.js server
            const response = await fetch(`/api/v2/tomorrow?lat=${LAT}&long=${LONG}`);//http

            if (!response.ok) {
                const errorBody = await response.text().catch(() => '');
                console.error('Tomorrow API error', response.status, errorBody);
                setAlertShow(true);
                throw new Error('Network response from tomorrow API was not ok');
            }

            const tomorrowAPIdata = await response.json(); // Assuming your backend returns JSON
          
            console.log('Data received:', tomorrowAPIdata);
            setLoading(false);setAlertShow(false);
            setIsFetched(true);
            setDataReceived(tomorrowAPIdata?.['data']?.['timelines']?.[0]?.['intervals']);
            setChartData(tomorrowAPIdata?.['data']?.['timelines']?.[1]?.['intervals']);
            //setDateHeader(tomorrowAPIdata?.['data']?.['timelines']?.[0]?.['intervals']?.[0]?.['startTime']);
            console.log('New data set in Formi:', tomorrowAPIdata?.['timelines']?.[0]?.['intervals']);
            navigate('/results');
            
        } else {
            console.error('Geocode was not successful for the following reason:', geocodeData.status);
            setAlertShow(true);
        }
    } catch (error) {
        console.error('Error fetching data:', error);
        setAlertShow(true);
        setIsFetched(false);
    }finally {
      setLoading(false);
    }
  }
  setCoordinates({ "lat": parseFloat(LAT), "lng": parseFloat(LONG) });
};

  const handleSelectSuggestion = (suggestion: string) => {
    console.log('junaid',suggestion.split(',')[0]);
    const cityName = suggestion.split(',')[0];
    setShowDropdown(false);
    setCity(cityName);
    
    setCityError(false);
  };
  const handleSelectState = (suggestion: string) => {
    setState(suggestion);
    setStateDropdown(false);
    setStateError(false);
  };
  const handleBlur = (field: string) => {
    switch (field) {
      case 'street':
        setStreetError(street.trim() === '');
        break;
      case 'city':
        setCityError(city.trim() === '');
        break;
      case 'state':
        setStateError(state.trim() === '');
        break;
      default:
        break;
    }
  };
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsLocationChecked(e.target.checked);
    setStreet('');
    setCity('');
    setState('');
  };
  const handleCancel=()=>{
    setStreet('');
    setCity('');
    setState('');
    setStreetError(false);
    setIsLocationChecked(false);
    setCityError(false);
    setStateError(false);
    setIsFetched(false);
    setDataReceived([]);
    setCoordinates({ lat: 0.00, lng: 0.00 });
    setDateHeader('');
    navigate('/');
    
  }
  const handleNavigateToPage1 = () => {
    if(isFetched)navigate('/results'); // Replace with your desired route
    else{
      navigate('/'); 
    }
    
  };

  const handleNavigateToPage2 = () => {
    if(rows)navigate('/favorites'); // Replace with your desired route
    else{
      return (
        <div style={{ width: '85%', margin: '0 auto' }}>
          <Alert variant="warning" className="mb-3">
            No records found!
          </Alert>
        </div>
      )
    }
  };
  return (
    <>
    {/* <div style={{margin:0 auto}}> */}
    <Container
      fluid
      className="d-flex justify-content-center"
      style={{ backgroundColor: "lightGrey", width: '87%'}}
    >
      
      <Form style={{ width: '100%', maxWidth: '600px' }} onSubmit={handleSubmit}>
      <Form.Group as={Row} className="mb-3 text-center">
          <Col>
            <h3>Weather Search ⛅</h3>
          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" controlId="formHorizontalStreet">
          <Form.Label column xs={12} sm={3} className="text-sm-right">
            Street<span style={{ color: "red" }}>*</span>
          </Form.Label>
          <Col xs={12} sm={9}>
            <Form.Control type="text"
              value={!isLocationChecked ? street : ''} 
              onChange={(e)=>setStreet(e.target.value)} 
              name="street"
              onBlur={() => handleBlur('street')} 
              isInvalid={streetError}
              disabled={isLocationChecked}
            />
            {streetError && <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>Please fill street first.</Form.Control.Feedback>}

          </Col>
        </Form.Group>
        <Form.Group as={Row} className="mb-3" controlId="formHorizontalCity">
  <Form.Label column xs={12} sm={3} className="text-sm-right">
    City<span style={{ color: "red" }}>*</span>
  </Form.Label>
  <Col xs={12} sm={9} style={{ position: 'relative' }}>
    <Form.Control
      type="text"
      value={!isLocationChecked ? city : ''}
      onChange={(e) => {
        setCity(e.target.value);
        setShowDropdown(e.target.value.length > 0); // Show dropdown only if there's input
      }}
      onFocus={() => {
        if (!isLocationChecked && city.length > 0) {
          setShowDropdown(true); // Show dropdown on focus only if there's input
        }
      }}
      onBlur={() => {
        setTimeout(() => setShowDropdown(false), 200); // Delay to allow click to register
        handleBlur('city');
      }}
      isInvalid={cityError}
      disabled={isLocationChecked}
    />
    {cityError && (
      <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>
        Please fill city first.
      </Form.Control.Feedback>
    )}
    {showDropdown && !isLocationChecked && city.length > 0 && (
      <Dropdown.Menu show style={{ width: '98%', position: 'absolute' }}>
        {suggestions.map((suggestion) => (
          <Dropdown.Item
            key={suggestion.place_id}
            onMouseDown={() => {
              handleSelectSuggestion(suggestion.description);
              setShowDropdown(false); // Hide dropdown after selection
            }}
          >
            {suggestion.description}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    )}
  </Col>
</Form.Group>



        {/* <Form.Group as={Row} className="mb-3" controlId="formHorizontalCity">
          <Form.Label column xs={12} sm={3} className="text-sm-right">
            City<span style={{ color: "red" }}>*</span>
          </Form.Label>
          <Col xs={12} sm={9} style={{ position: 'relative' }}>
            <Form.Control type="text" value={!isLocationChecked ? city : ''} onChange={(e) => setCity(e.target.value)} onFocus={() => setShowDropdown(true)} onBlur={() => { setTimeout(() => setShowDropdown(false), 200);handleBlur('city');}} isInvalid={cityError} disabled={isLocationChecked}/>
            {cityError && <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>Please fill city first.</Form.Control.Feedback>}
            {showDropdown && (
          <Dropdown.Menu show style={{ width: '98%', position: 'absolute' }} >
            {!isLocationChecked && suggestions.map((suggestion) => (
              <Dropdown.Item
                key={suggestion.place_id}
                onMouseDown={() => handleSelectSuggestion(suggestion.description)}
              >
                {suggestion.description}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        )}
          </Col>
        </Form.Group> */}

        <Form.Group as={Row} className="mb-3" controlId="formHorizontalState">
          <Form.Label column xs={12} sm={3} className="text-sm-right">
            State<span style={{ color: "red" }}>*</span>
          </Form.Label>
          <Col xs={12} sm={9} style={{ position: 'relative' }}>
            <Form.Control type="text" value={!isLocationChecked ? state : ''}   onChange={(e:React.ChangeEvent<HTMLInputElement>) => setState(e.target.value)} onFocus={() => setStateDropdown(true)} onBlur={() => {
        setStateDropdown(false);  // Removed setTimeout here for immediate closure
        handleBlur('state');
      }} isInvalid={stateError} disabled={isLocationChecked}/>
            {stateError && <Form.Control.Feedback type="invalid" style={{ display: 'block' }}>Please select state first.</Form.Control.Feedback>}
            {stateDropdown && (
          <Dropdown.Menu show style={{ width: '98%', position: 'absolute' }} >
            {statesArr.map((suggestion) => (
              <Dropdown.Item
                key={suggestion}
                onMouseDown={() => {  // Changed from onClick to onMouseDown
                  handleSelectState(suggestion);  // Select state immediately
                  setStateDropdown(false);  // Close dropdown on selection
                }}
              >
                {suggestion}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        )}
          </Col>
        </Form.Group>

        <Form.Group as={Row} className="mb-3 d-flex align-items-center" controlId="formHorizontalCheckbox">
          <Col xs={12} sm={9} className="offset-sm-3 d-flex align-items-center gap-2">
            <Form.Label className="mb-0">Autodetect Location<span style={{ color: 'red' }}>*</span></Form.Label>
            <Form.Check type="checkbox" label="Current location"  onChange={handleCheckboxChange} checked={isLocationChecked}/>
          </Col>
        </Form.Group>
        
        <Form.Group as={Row} className="mb-3">
           
            {/* Adding a small left margin to the button group */}
            <div style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center'}}>
            <div style={{ marginLeft: '10px' }}>
              <Button 
                variant="primary" 
                onClick={handleSubmit}
                style={{ maxWidth: '100px', borderRadius: '8px', marginRight: '8px' }}>
                <i className="fas fa-search"></i> Submit
              </Button>
              <Button 
                variant="secondary" 
                onClick={handleCancel}
                style={{ maxWidth: '100px', borderRadius: '8px', backgroundColor: 'white', color: 'grey',fontWeight: 'bold' }} 
              >
                <i className="bi bi-list-nested" ></i>
                Cancel
              </Button>
            </div>
            </div>
          
        </Form.Group>
      </Form>
    </Container>
        {/*second container*/}
     <Container className="d-flex justify-content-center mt-3">
     
     <Button variant="primary" className="mx-2" onClick={handleNavigateToPage1}>
        Results
      </Button>
      
      <Button
      variant="link" // Use the link variant to remove background and border
      style={{ color: 'blue', textDecoration: 'none' }} // Customize text color and remove underline
      onClick={handleNavigateToPage2}
   >
      Favorites
    </Button>
    </Container>
    {loading && (
      <div className="d-flex justify-content-center mb-3"><ProgressBar animated now={100} style={{ height: '20px',width:'50%', }} /></div>
        
      )}
    {alertshow && <ErrorAlert alertshow={alertshow} setAlertShow={setAlertShow}/> }
    {/* {isFetched &&  <h3 style={{fontWeight:'bold',textAlign:'center', marginTop:'20px',marginBottom:'20px'}}>Forecast at {city}, {state}</h3>} */}
    
    
    
    {/* </div> */}
    

    </>
  )
}

export default Formi

