import {  useState } from "react";
import axios from "axios";
const Math = () => {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);


  const aAddB = async (a, b) => {
    try{
      const data = await axios.post("http://localhost:3000/aAddB",{a,b})
      return data.data.result
    }catch(error){
      return NaN
    }
  }
  const aPow2AddBPow2 = async (a, b) => {
    try{
      const data = await axios.post("http://localhost:3000/aPow2AddBPow2",{a,b})
      return data.data.result
    }catch(error){
      return NaN
    }
  }
  const aPowB = async (a, b) => {
   try{
      const data = await axios.post("http://localhost:3000/aPowB",{a,b})
      return data.data.result
    }catch(error){
      return NaN
    }
  }
  
  

  const aMulB =  async(a, b) => {
   try{
      const data = await axios.post("http://localhost:3000/aMulB",{a,b})
      return data.data.result
    }catch(error){
      return NaN
    }
  }
  

  const aPow2MinusBPow2 = async (a, b) => {
    try{
      const data = await axios.post("http://localhost:3000/aPow2MinusBPow2",{a,b})
      return data.data.result
    }catch(error){
      return NaN
    }
  }
  
  

    const abSup = async (a, b) => {
    try {
    const sum = await aAddB(a, b);        
    const sqr = await aMulB(sum, sum);    
    const cube = await aMulB(sqr, sum);   
    setC(cube);
  } catch {
    setC(NaN);
  }
};
      const alot =  async(a, b) => {
   try {
    const powSum = await aPow2AddBPow2(a, b); 
    const ab = await aMulB(a, b);             
    const twoAb = await aMulB(ab, 2);         
    const result = await aAddB(powSum, twoAb);
    setC(result);
  } catch {
    setC(NaN);
  }
};

  return (
    <div
      style={{
        border: "2px solid gray",
        padding: "1rem",
        borderRadius: "10px",
      }}
    >
      <h1>Math</h1>

      <div>
        a:
        <input
          type="number"
          value={a}
          onChange={(e) => {
            setA(Number(e.target.value));
          }}
          
        />
        &nbsp; b:
        <input
          type="number"
          value={b}
          onChange={(e) => {
            setB(Number(e.target.value));
          }}
        
        />
      </div>

            

      <div style={{ marginTop: "1rem" }}>
        {/* 1 */}
        <button
          style={{ border: "1px solid gray" }}
          onClick={async() => {
           const result = await aAddB(a,b);
            setC(result)
          }}
        >
          c = a + b         

        </button>
        &nbsp;
        {/* 2 */}
        <button
          style={{border: "1px solid gray", backgroundColor: "green" }}
          onClick={async () => {
            const result = await  aPow2AddBPow2 (a, b);
            setC(result);
          }}
        >
          c = a<sup>2</sup>+ b<sup>2</sup>
        </button>
        &nbsp;

        {/* 3 */}
         <button
          style={{border: "1px solid gray", backgroundColor: "green" }}
          onClick={async () => {
            const result = await aPowB(a, b);
            setC(result);
          }}
        >
          c = a<sup>b</sup>
        </button>&nbsp;
          {/* 4 */}
      <button
          style={{border: "1px solid gray", backgroundColor: "green" }}
          onClick={async () => {
            const result = await aMulB(a, b);
            setC(result);
          }}
        >
          c = ab
        </button>&nbsp;
          {/* 5 */}
           <button
          style={{ border: "1px solid gray", backgroundColor: "red" }}
          onClick={() => abSup(a, b)}
        >
          c = (a + b)<sup>3</sup>
        </button>
         &nbsp;
        
          {/* 6 */}

       <button
          style={{ border: "1px solid gray", backgroundColor: "red" }}
          onClick={() => alot(a, b)}
        >
          c = a<sup>2</sup> + 2ab + b<sup>2</sup>
        </button>
        

    
      </div>

      <div style={{ marginTop: "1rem" }}>
        c:
        <input type="text" value={c} readOnly = {true} />
      </div>
    </div>
  );
}
export default Math;
