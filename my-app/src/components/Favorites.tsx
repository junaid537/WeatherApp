import React, { useEffect, useState } from 'react'
import { ProgressBar, Table, Alert } from 'react-bootstrap'
import { BsFillTrashFill } from 'react-icons/bs';
import { Row } from '../App';
interface TableRow {
    id: number;
    name: string;
    age: number;
  }
interface Props {
  isStarClicked: boolean;
  rows: Row[];
  setRows: React.Dispatch<React.SetStateAction<Row[]>>;
}
const handleDelete = (id: number) => {
    //setRows(rows.filter(row => row.id !== id));
  };
 

const Favorites = ({isStarClicked, rows,setRows}: Props) => {
  const [loading, setLoading] = useState<boolean>(true);  // State for loading state
  const [error, setError] = useState<string | null>(null);  // State for error handling

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch('/favourites');//http
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data: Row[] = await response.json();
        console.log(data);
        setRows(data);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);
   
  const handleDelete = async (city: string, state: string) => {
    try {//http
      const response = await fetch(`/favourites?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete item');
      }

      // Update the state to remove the deleted row
      setRows(rows.filter(row => row.city !== city || row.state !== state));
    } catch (error: any) {
      setError(error.message);
    }
  };
  if (loading) {
    return (
      <div className="d-flex justify-content-center mb-3">
        <ProgressBar animated now={100} style={{ height: '20px', width: '50%' }} />
      </div>
    );
  }
  if(rows.length === 0){
    return (
      <div style={{ width: '85%', margin: '0 auto' }}>
        <Alert variant="warning" className="mb-3">
          No records found!
        </Alert>
      </div>
    )
  }
  if(error) {
    return (
      <div style={{ width: '85%', margin: '0 auto' }}>
        <Alert variant="danger" className="mb-3">
          An error occured. please try again later
        </Alert>
      </div>
      
    )
  }
  return (
    <div style={{ width: '85%', margin: '0 auto' }}>
        <Table>
      <thead>
        <tr>
          <th>#</th>
          <th>City</th>
          <th>State</th>
          <th></th>
          
        </tr>
      </thead>
      <tbody>
      {rows.map((row, ind) => (
            <tr key={row.id}>
              <td>{ind + 1}</td>
              <td>{row.city}</td>
              <td>{row.state}</td>
              <td>
                <BsFillTrashFill
                  style={{ cursor: 'pointer', color: 'black' }}
                  onClick={() => handleDelete(row.city, row.state)}
                />
              </td>
            </tr>
          ))}
      </tbody>
    </Table>
    </div>
  )
}

export default Favorites