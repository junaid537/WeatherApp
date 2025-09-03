
import React, { useEffect, useRef, useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Windbarb from 'highcharts/modules/windbarb';

Windbarb(Highcharts);
interface Coordinates {
  lat: number;
  lng: number;
}
interface Props {
chartData: any[];
coordinates:Coordinates;
}
let coordinatesForChart=[-122.084, 37.422,25];
let obj1={
  "time": "2024-10-15T07:00:00Z",
  "data": {
    "instant": {
      "details": {
        "air_pressure_at_sea_level": 1015.8,
        "air_temperature": 10.9,
        "cloud_area_fraction": 100,
        "relative_humidity": 98.3,
        "wind_from_direction": 80.6,
        "wind_speed": 3.7
      }
    },
    "next_12_hours": {
      "summary": {
        "symbol_code": "cloudy"
      },
      "details": {

      }
    },
    "next_1_hours": {
      "summary": {
        "symbol_code": "cloudy"
      },
      "details": {
        "precipitation_amount": 0
      }
    },
    "next_6_hours": {
      "summary": {
        "symbol_code": "cloudy"
      },
      "details": {
        "precipitation_amount": 0
      }
    }
  }
}
//type Coordinates = number[]; // assuming coordinatesForChart is an array of numbers (e.g., [longitude, latitude])

interface Units {
  air_pressure_at_sea_level: string;
  air_temperature: string;
  cloud_area_fraction: string;
  precipitation_amount: string;
  relative_humidity: string;
  wind_from_direction: string;
  wind_speed: string;
}

interface Meta {
  updated_at: string;
  units: Units;
}

interface TimeseriesEntry {
  // Define the structure of a single timeseries entry here
  // Example fields for illustration:
  timestamp: string; // e.g., "2024-10-15T07:25:31Z"
  value: number;     // Assuming each entry has a numeric value
}
interface Geometry {
  type: "Point";
  coordinates: Coordinates;
}

interface Properties {
  meta: Meta;
  timeseries: TimeseriesEntry[]; // Array of timeseries entries
}

interface GeoJSON {
  type: "Feature";
  geometry: Geometry;
  properties: Properties;
}
let json:GeoJSON={
  "type": "Feature",
  "geometry": {
    "type": "Point",
    "coordinates": { lat: 0.00, lng: 0.00 },
  },
  "properties": {
    "meta": {
      "updated_at": "2024-10-15T07:25:31Z",
      "units": {
        "air_pressure_at_sea_level": "inHg",
        "air_temperature": "°F",
        "cloud_area_fraction": "%",
        "precipitation_amount": "mm",
        "relative_humidity": "%",
        "wind_from_direction": "degrees",
        "wind_speed": "mph"
      }
    },
    "timeseries": [
      /*enter 120 here*/
    ]
  }
}
let arrayOf120:any=[];
       



  function ChartTwo({ chartData ,coordinates}: Props){
    coordinatesForChart=[coordinates.lng,coordinates.lat,25];
    const [winds, setWinds] = useState<any[]>([]);
    const containerRef = useRef<HTMLDivElement | null>(null);

  const [temperatures, setTemperatures] = useState<any[]>([]);
  const [pressures, setPressures] = useState<any[]>([]);
  const [humidity, setHumidity] = useState<any[]>([]); 
  const newWinds: any[] = [];
  const newTemperatures: any[] = [];
  const newPressures: any[] = [];
  const newHumidity: any[] = [];
  useEffect(() => { console.log('temperatures',temperatures)}, [temperatures]);
useEffect(() => {
  json["properties"]["meta"]["updated_at"]=chartData?.[0]?.['startTime'];
 
  for (let i = 0; i < 121; i++) {
    let newObj = JSON.parse(JSON.stringify(obj1));
    
    let dateString = chartData?.[i]?.['startTime'];  // e.g., "2024-10-15T07:00:00Z"
    /*
    // Check if dateString exists and is a valid string
    if (typeof dateString === 'string' && dateString.includes('T')) {
        // Step 1: Split at 'T' to get the date and time parts.
        let [datePart, timePart] = dateString.split('T');
        
        // Step 2: Take the first 5 characters of the time part (to get HH:MM)
        let timeOnly = timePart?.split(':').slice(0, 2).join(':');  // This will give "HH:MM"
        
        // Step 3: Combine the date and time parts
        let result = `${datePart}T${timeOnly}`;
        newObj["time"] = result;
        console.log('suck',newObj["time"]);
        
    } else {
        // Handle case where dateString is not a valid string
        console.error(`Invalid date string at index ${i}: ${dateString}`);
    }*/


    newObj['timeStamp'] = dateString;
    newObj["data"]["instant"]["details"]["air_pressure_at_sea_level"] = chartData?.[i]?.['values']?.['pressureSeaLevel'];
    newObj["data"]["instant"]["details"]["air_temperature"] = chartData?.[i]?.['values']?.['temperature'];
    newObj["data"]["next_1_hours"]["details"]["precipitation_amount"] = chartData?.[i]?.['values']?.['humidity'];
    newObj["data"]["instant"]["details"]["wind_from_direction"] = chartData?.[i]?.['values']?.['windDirection'];
    newObj["data"]["instant"]["details"]["wind_speed"] = chartData?.[i]?.['values']?.['windSpeed'];
    
    arrayOf120.push(newObj);
    // newWinds.push([new Date(dateString).getTime(),chartData?.[i]?.['values']?.['windSpeed']]);
    // newTemperatures.push([new Date(dateString).getTime(),chartData?.[i]?.['values']?.['temperature']]);
    // newPressures.push([new Date(dateString).getTime(),chartData?.[i]?.['values']?.['pressureSeaLevel']]);
    // newHumidity.push([new Date(dateString).getTime(),chartData?.[i]?.['values']?.['humidity']]);

    newWinds.push(chartData?.[i]?.['values']?.['windSpeed']);
    newTemperatures.push(chartData?.[i]?.['values']?.['temperature']);
    newPressures.push(chartData?.[i]?.['values']?.['pressureSeaLevel']);
    newHumidity.push(chartData?.[i]?.['values']?.['humidity']);
    


}

for(let i=0;i<121;i++){
  json["properties"]["timeseries"].push(arrayOf120[i]);
}
const winds = newWinds.filter((_, index) => index % 2 === 0);
setTemperatures(newTemperatures);
setWinds(newWinds);

setPressures(newPressures);
setHumidity(newHumidity);
}, []);

console.log("json",json);

const chartOptions = {
  chart: {
    renderTo: containerRef.current,
    marginBottom: 70,
    marginRight: 40,
    marginTop: 50,
    plotBorderWidth: 1,
    height: 400,
    alignTicks: false,
    scrollablePlotArea: {
      minWidth: 720,
    },
  },
  title: {
    text: 'Hourly Weather (Next 5 Days)',
    align: 'center',
  },
  tooltip: {
    shared: true,
    useHTML: true,
    headerFormat:
      '<small>{point.x:%A, %b %e, %H:%M} - ' +
      '{point.point.to:%H:%M}</small><br>' +
      '<b>{point.point.symbolName}</b><br>',
  },
  xAxis: [
    {
      // Bottom X axis (for hourly intervals)
      type: 'datetime',
      tickInterval: 6 * 3600 * 1000, // 6 hours in milliseconds
      minorTickInterval: 3600 * 1000, // 1 hour in milliseconds
      tickLength: 0,
      gridLineWidth: 1,
      gridLineColor: 'rgba(128, 128, 128, 0.1)',
      startOnTick: false,
      endOnTick: false,
      minPadding: 0,
      maxPadding: 0,
      offset: 30,
      showLastLabel: true,
      labels: {
        format: '{value:%H}', // Format for displaying hours (HH)
      },
      crosshair: true,
    },
    {
      // Top X axis (for daily labels)
      linkedTo: 0,
      type: 'datetime',
      tickInterval: 24 * 3600 * 1000, // 24 hours in milliseconds
      min: Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate()), // Start from today
      max: Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate() + 5), // Up to 5 days later
      labels: {
        format: '{value:%a %b %e}', // Format for displaying date and day
        align: 'left',
        x: 3,
        y: 8,
      },
      opposite: true,
      tickLength: 20,
      gridLineWidth: 1,
    },
  ],
yAxis: [{ // temperature axis
  title: {
      text: null
  },
  labels: {
      format: '{value}°',
      style: {
          fontSize: '10px'
      },
      x: -3
  },
  plotLines: [{ // zero plane
      value: 0,
      color: '#BBBBBB',
      width: 1,
      zIndex: 2
  }],
  maxPadding: 0.3,
  minRange: 8,
  tickInterval: 1,
  gridLineColor: 'rgba(128, 128, 128, 0.1)'

}, { // precipitation axis
  title: {
      text: null
  },
  labels: {
      enabled: false
  },
  gridLineWidth: 0,
  tickLength: 0,
  minRange: 10,
  min: 0

}, { // Air pressure
  allowDecimals: false,
  title: { // Title on top of axis
      text: 'inHg',
      offset: 0,
      align: 'high',
      rotation: 0,
      style: {
          fontSize: '10px',
          color: '#f5a82d',
      },
      textAlign: 'left',
      x: 3
  },
  labels: {
      style: {
          fontSize: '8px',
          color: '#f5a82d'
      },
      y: 2,
      x: 3
  },
  gridLineWidth: 0,
  opposite: true,
  showLastLabel: false
}],
legend: {
  enabled: false
},

plotOptions: {
  series: {
      pointPlacement: 'between'
  },
  windbarb: {
      dataGrouping: {
        enabled: true,
        groupPixelWidth: 24,
        units: [
           ['hour', [2]],
        ]
      },
      vectorLength: 7,
      color: '#4B0082',
      linewidth: 1,
      dataLabels: {
        enabled: false
      }
   }
},


series: [{
  name: 'Temperature',
  data:temperatures,
  type: 'spline',
  marker: {
      enabled: false,
      states: {
          hover: {
              enabled: true
          }
      }
  },
  tooltip: {
      pointFormat: '<span style="color:{point.color}">\u25CF</span>' +
          ' ' +
          '{series.name}: <b>{point.y}°F</b><br/>'
  },
  zIndex: 1,
  color: '#FF3333',
  negativeColor: '#48AFE8'
}, {
  name: 'Humidity',
  data: humidity,
  type: 'column',
  color: '#86cdfd',//'#68CFE8',
  yAxis: 1,
  groupPadding: 0,
  pointPadding: 0,
  grouping: false,
  dataLabels: {
      enabled: true,
      filter: {
          operator: '>',
          property: 'y',
          value: 0
      },
      style: {
          fontSize: '8px',
          color: '#666'
      }
  },
  tooltip: {
    formatter: function (this: Highcharts.TooltipFormatterContextObject): string {
      return `<b>Humidity:</b> ${this.y} %`; // 'this' is now explicitly typed as TooltipFormatterContextObject
    },
      valueSuffix: '%'
  }
}, {
  name: 'Air pressure',
  color: '#f5a82d',
  data: pressures,
  marker: {
      enabled: false
  },
  shadow: false,
  tooltip: {
      valueSuffix: 'inHg'
  },
  dashStyle: 'shortdot',
  yAxis: 2
}, {
  name: 'Wind',
  type: 'windbarb',
  id: 'windbarbs',
  color: (Highcharts.getOptions().colors as string[])[1],
  lineWidth: 1.5,
  data: winds,
  vectorLength: 18,
  yOffset: -15,
  tooltip: {
      valueSuffix: 'mph'
  }
}]
};

  return (
    <div ref={containerRef}>
    <HighchartsReact highcharts={Highcharts} options={chartOptions} />
  </div>
  );
};

export default ChartTwo;









