// src/types/types.ts

// Interface for the Meteogram data structure
export interface MeteogramData {
    time: string;
    data: {
      instant: {
        details: {
          air_pressure_at_sea_level: number;
          air_temperature: number;
          cloud_area_fraction: number;
          relative_humidity: number;
          wind_from_direction: number;
          wind_speed: number;
        };
      };
      next_12_hours: {
        summary: {
          symbol_code: string;
        };
        details: {};
      };
      next_1_hours: {
        summary: {
          symbol_code: string;
        };
        details: {
          precipitation_amount: number;
        };
      };
    };
  }
  
  // Interface for the props passed into MeteogramChart component
  export interface MeteogramProps {
    jsonData: MeteogramData[];
  }
  
  // Interface for Highcharts options (customized)
  export interface HighchartsOptions {
    chart: {
      renderTo: string;
      marginBottom: number;
      marginRight: number;
      marginTop: number;
      plotBorderWidth: number;
      height: number;
      alignTicks: boolean;
      scrollablePlotArea: {
        minWidth: number;
      };
    };
    title: {
      text: string;
      align: string;
      style: {
        whiteSpace: string;
        textOverflow: string;
      };
    };
    series: Highcharts.SeriesOptionsType[]; // Array of series data
  }
  