import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());

app.use(cors());

app.get('/', (req, res) => {
    res.send('Hello, World!');
})

app.post('/aAddB', (req, res) => {

    const a = Number(req.body.a);
    const b = Number(req.body.b);
    console.log(a, b);
    

    if(a === undefined || isNaN(a))
    {
        return res.status(400).json({message: 'parameter A is incorrect', result: 0})
    }

    if(b === undefined || isNaN(b))
    {
        return res.status(400).json({message: 'parameter B is incorrect', result: 0})
    }

    const result = a + b;
    console.log('result:', result);

    // res.send('AaddB endpoint');
    res.json({message: 'success', result});
})

app.post('/aPow2AddBPow2', (req, res) => {

    const a = Number(req.body.a);
    const b = Number(req.body.b);
    console.log(a, b);
    

    if(a === undefined || isNaN(a))
    {
        return res.status(400).json({message: 'parameter A is incorrect', result: 0})
    }

    if(b === undefined || isNaN(b))
    {
        return res.status(400).json({message: 'parameter B is incorrect', result: 0})
    }

    const result = Math.pow(a, 2) + Math.pow(b, 2);
    console.log('result:', result);

    // res.send('AaddB endpoint');
    res.json({message: 'success', result});
})

app.post('/aPowB', (req, res) => {

    const a = Number(req.body.a);
    const b = Number(req.body.b);
    console.log(a, b);
    

    if(a === undefined || isNaN(a))
    {
        return res.status(400).json({message: 'parameter A is incorrect', result: 0})
    }

    if(b === undefined || isNaN(b))
    {
        return res.status(400).json({message: 'parameter B is incorrect', result: 0})
    }

    const result = Math.pow(a, b);
    console.log('result:', result);

    // res.send('AaddB endpoint');
    res.json({message: 'success', result});
})

app.post('/aMinusB', (req, res) => {

    const a = Number(req.body.a);
    const b = Number(req.body.b);
    console.log(a, b);
    

    if(a === undefined || isNaN(a))
    {
        return res.status(400).json({message: 'parameter A is incorrect', result: 0})
    }

    if(b === undefined || isNaN(b))
    {
        return res.status(400).json({message: 'parameter B is incorrect', result: 0})
    }

    const result = a - b;
    console.log('result:', result);

    // res.send('AaddB endpoint');
    res.json({message: 'success', result});
})

app.post('/aPow2MinusBPow2', (req, res) => {

    const a = Number(req.body.a);
    const b = Number(req.body.b);
    console.log(a, b);
    

    if(a === undefined || isNaN(a))
    {
        return res.status(400).json({message: 'parameter A is incorrect', result: 0})
    }

    if(b === undefined || isNaN(b))
    {
        return res.status(400).json({message: 'parameter B is incorrect', result: 0})
    }

    const result = Math.pow(a, 2) - Math.pow(b, 2);
    console.log('result:', result);

    // res.send('AaddB endpoint');
    res.json({message: 'success', result});
})

app.post('/aMulB', (req, res) => {

    const a = Number(req.body.a);
    const b = Number(req.body.b);
    console.log(a, b);
    

    if(a === undefined || isNaN(a))
    {
        return res.status(400).json({message: 'parameter A is incorrect', result: 0})
    }

    if(b === undefined || isNaN(b))
    {
        return res.status(400).json({message: 'parameter B is incorrect', result: 0})
    }

    const result = a * b;
    console.log('result:', result);

    // res.send('AaddB endpoint');
    res.json({message: 'success', result});
})


app.post('/abSup', (req, res) => {

    const a = Number(req.body.a);
    const b = Number(req.body.b);
    console.log(a, b);
    

    if(a === undefined || isNaN(a))
    {
        return res.status(400).json({message: 'parameter A is incorrect', result: 0})
    }

    if(b === undefined || isNaN(b))
    {
        return res.status(400).json({message: 'parameter B is incorrect', result: 0})
    }

    const result = Math.pow(a+b, 3);
    console.log('result:', result);

    // res.send('AaddB endpoint');
    res.json({message: 'success', result});
})

app.post('/alot', (req, res) => {

    const a = Number(req.body.a);
    const b = Number(req.body.b);
    console.log(a, b);
    

    if(a === undefined || isNaN(a))
    {
        return res.status(400).json({message: 'parameter A is incorrect', result: 0})
    }

    if(b === undefined || isNaN(b))
    {
        return res.status(400).json({message: 'parameter B is incorrect', result: 0})
    }

    const result = Math.pow(a, 2) +  2 *(a*b) + Math.pow(b, 2);
    console.log('result:', result);

    // res.send('AaddB endpoint');
    res.json({message: 'success', result});
})




app.listen(3000, () => {
    console.log('Server is running on port 3000');
});