import React from 'react'
import Alert from 'react-bootstrap/Alert';

type Props = {
    alertshow:boolean;
    setAlertShow:React.Dispatch<React.SetStateAction<boolean>>;
}

const ErrorAlert = ({alertshow,setAlertShow}: Props) => {
  return (
    <div className="d-flex justify-content-center" style={{marginTop:'20px'}}>
    {<Alert className="text-center"   variant="danger" style={{width:'87%'}} onClose={() => setAlertShow(false)} dismissible>
        <Alert.Heading>Oh snap! You got an error!Please try again later!</Alert.Heading>
        
      </Alert>}
    </div>
  )
}

export default ErrorAlert