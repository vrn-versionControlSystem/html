import React, { useState } from 'react'

const Contact = () => {

    const [data, setData]=useState({
        fullname:'',
        mbnumber:'',
        email:'',
        message:''
    });

    const InputEvent=(event)=>{
        const {name, value}=event.target;

        setData((preVal)=>{
            return{
                ...preVal, 
                [name]:value

            }

        });



    }

    const formSubmit=(e)=>{
        e.preventDefault();
        alert(`My Name is : ${data.fullname}. 
               Mobile number is: ${data.mbnumber} 
               email id : ${data.email}  &
               message is : ${data.message}
            `);
    }

    return (
   <>
    <div className='my-5'>
        <h1 className='text-center'>Contact us</h1>
    </div>
    <div className='container-fluid'>
        <div className='row'>
            <div className='col-md-6 col-10 mx-auto'>
                {/*------------------------------------------------------------------------------------------*/}

                <form onSubmit={formSubmit}>
  <div className="form-group">
    <label for="exampleFormControlInput1">Full Name</label>
    <input type="text" class="form-control" id="exampleFormControlInput1"
    name='fullname'
    value={data.fullname}
    onChange={InputEvent}
     placeholder="enter your full name here" required/>
  </div>
  <div class="form-group">
    <label for="exampleFormControlInput1">Mobile number</label>
    <input type="number" className="form-control" id="exampleFormControlInput1" 
    name='mbnumber'
    value={data.mbnumber}
    onChange={InputEvent}
    placeholder="enter your mobile number" />
  </div>
  <div className="form-group">
    <label for="exampleFormControlInput1">Email address</label>
    <input type="email" class="form-control" id="exampleFormControlInput1" 
    name='email'
    value={data.email}
    onChange={InputEvent}
    placeholder="name@example.com" />
  </div>
  
  <div className="form-group">
    <label for="exampleFormControlTextarea1">Message</label>
    <textarea class="form-control" id="exampleFormControlTextarea1" rows="3"  
    name='message'
    value={data.message}
    onChange={InputEvent}
    ></textarea>
  </div>
  <div className='col-12'>
    <button className='btn btn-outline-primary' type='submit'>Submit Form</button>
  </div>
</form>




                {/*------------------------------------------------------------------------------------------*/}   
            </div>
        </div>
    </div>


   </>
  )
}

export default Contact
