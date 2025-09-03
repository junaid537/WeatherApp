import React from 'react'
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import HighchartsMore from 'highcharts/highcharts-more';
type Props = {
    isFetched: boolean;
    dataReceived: any[];
}

interface Interval {
    startTime: string;
    values: {
        temperatureMin: number;
        temperatureMax: number;
    };
}

interface MainData {
    intervals: Interval[];
}
HighchartsMore(Highcharts);
function ChartOne({ dataReceived, isFetched }: Props) {

    console.log("Data ChartOne:", dataReceived);
    const ISODates: string[] = [];
    const result: [number, number, number][] = [];

    function convertToUTC(isoDates: string[]): number[] {
        return isoDates.map((isoDate) => {
            const date = new Date(isoDate);
            return Date.UTC(
                date.getUTCFullYear(),
                date.getUTCMonth(),
                date.getUTCDate(),
                date.getUTCHours(),
                date.getUTCMinutes(),
                date.getUTCSeconds()
            );
        });
    }


    for (let i = 0; i <= 5; i++) {
        ISODates.push(dataReceived[i]?.startTime);
    }

    const utcTimestamps = convertToUTC(ISODates);

    for (let i = 0; i <= 5; i++) {
        result.push([
            utcTimestamps[i],
            dataReceived[i].values.temperatureMin,
            dataReceived[i].values.temperatureMax,
        ]);
    }
    const chartOptions: Highcharts.Options = {
        chart: {
          type: 'arearange',
          zooming: {
            type: 'x'
          },
          scrollablePlotArea: {
            minWidth: 600,
            scrollPositionX: 1
          }
        },
        title: {
          text: 'Temperature Ranges (Min, Max)',
          style: {
            color: '#000000',
            fontWeight: 'bold',
            fontSize: '30px'
          }
        },
        xAxis: {
          type: 'datetime',
          accessibility: {
            rangeDescription: 'Range: Oct 11th 2024 to Oct 16 2024.'
          },
          crosshair: true  // Use crosshair here for the xAxis instead of tooltip
        },
        yAxis: {
          title: {
            text: null
          }
        },
        tooltip: {
          shared: true,
          valueSuffix: '°F',
          xDateFormat: '%A, %b %e'
        },
        legend: {
          enabled: false
        },
        series: [
          {
            type: 'arearange',
            name: 'Temperatures',
            data:result,
            color: {
              linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
              stops: [
                [0, '#f5a82d'],
                [1, '#87CEEB']
              ]
            },
            marker: {
              enabled: true,
              radius: 5,
              fillColor: '#87CEEB',
              lineColor: '#f5a82d',
              lineWidth: 1
            }
          }
        ]
      };
    
    
    return (
    <div>
        {isFetched && <HighchartsReact highcharts={Highcharts} options={chartOptions} />}
    </div>
    )
}

export default ChartOne