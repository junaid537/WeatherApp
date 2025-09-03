import React, { useEffect, useState } from 'react';
import './App.css';
import { CSSTransition,TransitionGroup } from 'react-transition-group';
import {  Route, Routes,useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Formi from './components/Formi';
import Results from './components/Results';
import Favorites from './components/Favorites';
import Details from './components/Details';
// import { Detail } from '../App.tsx'
interface Coordinates {
  lat: number;
  lng: number;
}
export interface Row {
  id: string;
  city: string;
  state: string;
} 
export type Detail = {
  label: string;
  value: string;
};
function App() {
  const [isFetched, setIsFetched] = useState<boolean>(false);
  const location = useLocation();
  const [rows, setRows] = useState<Row[]>([]); 
  const [dataReceived,setDataReceived]=useState<any>([]);
  const [chartData,setChartData]=useState<any>([]);
  const [city, setCity] = useState<string>('');
  const [state, setState] = useState<string>('');
  const [coordinates, setCoordinates] = useState<Coordinates>({ lat: 0.00, lng: 0.00 });
  const [dateHeader,setDateHeader]=useState<string>('');
  const [isStarClicked, setIsStarClicked] = useState<boolean>(false);
  const [favouritesData, setFavouritesData] = useState<Row[]>([]);
  const [detailsData, setDetailsData] = useState<Detail[]>([]);
  //const [sliderEffect, setSliderEffect] = useState<boolean>(false);
  console.log('Data received at App.tsx:', dataReceived);
  console.log("app.tsx",coordinates);
  return (
    // <>
    //   <Formi isFetched={isFetched} setIsFetched={setIsFetched} dataReceived={dataReceived} setDataReceived={setDataReceived} city={city} setCity={setCity} state={state} setState={setState} coordinates={coordinates} setCoordinates ={setCoordinates} setDateHeader={setDateHeader} chartData={chartData} setChartData={setChartData} rows={rows} setRows={setRows}/>
    //   <TransitionGroup>
      
    //     <CSSTransition key={location.key} classNames="slide" timeout={500}>
    //   <Routes>
    //     <Route path='/results' element={<Results isFetched={isFetched}  dataReceived={dataReceived} city={city} state={state} isStarClicked={isStarClicked} setIsStarClicked={setIsStarClicked} favouritesData={favouritesData} setFavouritesData={setFavouritesData} chartData={chartData} coordinates={coordinates} detailsData={detailsData} setDetailsData={setDetailsData} setDateHeader={setDateHeader}/>}  />
    //     <Route path='/favorites' element={<Favorites isStarClicked={isStarClicked} rows={rows} setRows={setRows} />}  />
    //     <Route path='/details' element={
    //     <div><Details isFetched={isFetched}  dataReceived={dataReceived} city={city} state={state} coordinates={coordinates} setCoordinates={setCoordinates} dateHeader={dateHeader} detailsData={detailsData} setDetailsData={setDetailsData} /></div>
    //    }  />
    //   </Routes>
    //   </CSSTransition>
    //   </TransitionGroup>
    // </>
    <>
      {/* Form Component: Always displayed at the top */}
      <Formi
        isFetched={isFetched}
        setIsFetched={setIsFetched}
        dataReceived={dataReceived}
        setDataReceived={setDataReceived}
        city={city}
        setCity={setCity}
        state={state}
        setState={setState}
        coordinates={coordinates}
        setCoordinates={setCoordinates}
        setDateHeader={setDateHeader}
        chartData={chartData}
        setChartData={setChartData}
        rows={rows}
        setRows={setRows}
      />

      {/* Content below the Form Component: Transitioning Routes */}
      <TransitionGroup>
        <CSSTransition key={location.key} classNames="slide" timeout={500}>
          <Routes location={location}>
            <Route
              path="/results"
              element={
                <Results
                  isFetched={isFetched}
                  dataReceived={dataReceived}
                  city={city}
                  state={state}
                  isStarClicked={isStarClicked}
                  setIsStarClicked={setIsStarClicked}
                  favouritesData={favouritesData}
                  setFavouritesData={setFavouritesData}
                  chartData={chartData}
                  coordinates={coordinates}
                  detailsData={detailsData}
                  setDetailsData={setDetailsData}
                  setDateHeader={setDateHeader}
                />
              }
            />
            <Route
              path="/favorites"
              element={
                <Favorites
                  isStarClicked={isStarClicked}
                  rows={rows}
                  setRows={setRows}
                />
              }
            />
            <Route
              path="/details"
              element={
                <Details
                  isFetched={isFetched}
                  dataReceived={dataReceived}
                  city={city}
                  state={state}
                  coordinates={coordinates}
                  setCoordinates={setCoordinates}
                  dateHeader={dateHeader}
                  detailsData={detailsData}
                  setDetailsData={setDetailsData}
                />
              }
            />
          </Routes>
        </CSSTransition>
      </TransitionGroup>
    </>
  );
}

export default App;
