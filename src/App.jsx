import './App.css'
import { useState } from 'react';

function App() {
  // State for inputs
  const [due, setDue] = useState(0);
  const [received, setReceived] = useState(0);
  
  // State for denominations
  const [changeResult, setChangeResult] = useState({
    twenties: 0, tens: 0, fives: 0, ones: 0,
    quarters: 0, dimes: 0, nickels: 0, pennies: 0,
    totalChange: 0,
    error: ''
  });
//handle calculate button click
  const handleCalculate = () => {
    const amountDue = parseFloat(due);
    const amountReceived = parseFloat(received);
    
    let change = amountReceived - amountDue;

 //validation for non-numeric inputs
    if (isNaN(amountDue) || isNaN(amountReceived)) {
      return;
    }
  // Calculate raw difference
    const rawChangeDue = amountReceived - amountDue;

    if (rawChangeDue < 0) {
      setChangeResult({
        twenties: 0, tens: 0, fives: 0, ones: 0,
        quarters: 0, dimes: 0, nickels: 0, pennies: 0,
        totalChange: rawChangeDue.toFixed(2) // Negative number triggers danger alert
      });
      return;
    }
    // Calculate change breakdown
    
    let centsLeft = Math.round(rawChangeDue * 100);

    const twenties = Math.floor(centsLeft / 2000);
    centsLeft %= 2000;

    const tens = Math.floor(centsLeft / 1000);
    centsLeft %= 1000;

    const fives = Math.floor(centsLeft / 500);
    centsLeft %= 500;

    const ones = Math.floor(centsLeft / 100)
    centsLeft %= 100;

    const quarters = Math.floor(centsLeft / 25);
    centsLeft %= 25;

    const dimes = Math.floor(centsLeft / 10);
    centsLeft %= 10;

    const nickels = Math.floor(centsLeft / 5);
    centsLeft %= 5;

    const pennies = centsLeft; // Whatever is left over

    // Update state with complete calculations
    setChangeResult({
      twenties,
      tens,
      fives,
      ones,
      quarters,
      dimes,
      nickels,
      pennies,
      totalChange: rawChangeDue.toFixed(2)
    });
  };
  //react page set up
  return (
    <div className="container">
      <header>
        <h1 className="header">Change Calculator</h1>
        <hr className="header-line" />
      </header>

      <div className="row">
        {/* Left Column: 4 columns wide */}
        <div className="col-md-4">
          <div className="panel panel-default">
            <div className="panel-heading">Enter Information</div>
            <div className="panel-body">
              <label htmlFor="amountDue">How much is due?</label>
              <input 
                id="amountDue" 
                data-testid="amountDue" 
                className="form-control" 
                type="number" 
                value={due}
                onChange={(e) => setDue(e.target.value)}
              />
              
              <label htmlFor="amountReceived">How much was received?</label>
              <input 
                id="amountReceived" 
                data-testid="amountReceived" 
                className="form-control" 
                type="number" 
                onChange={(e) => setReceived(e.target.value)}
              />
            </div>
            <div className="panel-footer">
              <button 
                data-testid="calculate" 
                className="btn btn-primary btn-block"
                onClick={handleCalculate}
              >Calculate
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 8 columns wide */}
        <div className="col-md-8">
          <div className="panel panel-default">
            <div className="panel-body text-center">
              {/* Outcome Alerts */}
              {parseFloat(changeResult.totalChange) >= 0 ? (
                <div className="alert alert-success">
                  The total change due is ${changeResult.totalChange}
                </div>
                ) : ( 
                <div className="alert alert-danger">
                  Additional money owed is ${Math.abs(parseFloat(changeResult.totalChange)).toFixed(2)}
                </div>
              )}

              {/* Change Grid */}
              <div className="row">
                <DenominationBox title="Twenties" value={changeResult.twenties} testId="twenties" />
                <DenominationBox title="Tens" value={changeResult.tens} testId="tens" />
                <DenominationBox title="Fives" value={changeResult.fives} testId="fives" />
                <DenominationBox title="Ones" value={changeResult.ones} testId="ones" />
                <DenominationBox title="Quarters" value={changeResult.quarters} testId="quarters" />
                <DenominationBox title="Dimes" value={changeResult.dimes} testId="dimes" />
                <DenominationBox title="Nickels" value={changeResult.nickels} testId="nickels" />
                <DenominationBox title="Pennies" value={changeResult.pennies} testId="pennies" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper component for the denominations outside of app
function DenominationBox({ title, value, testId }) {
  return (
    <div className="col-md-3">
      <div className="well">
        <strong>{title}</strong>
        <p data-testid={testId} className="lead">{value}</p>
      </div>
    </div>
  );
}
export default App
