/* eslint-disable */
import axios from 'axios';
import { showAlert } from './alert';

const stripe = Stripe
('pk_test_51UY8o6LSXZq7lNllBisj5jCgIcqp4rTXRM1pJahPpnVFql5W10Nog3FY52kcv1iAaDjfk0bcs4kqgeQdaqnzXI2Z00QKvnuM8X')



export const bookTour = async tourId => {
  try{
    // 1) Get checkout session from API
    const session = await axios(`/api/v1/bookings/checkout-session/${tourId}`)  
    // console.log(session); 


    // 2) Create checkout form + charge credit card
    await stripe.redirectToCheckout({
      sessionId: session.data.session.id
    })
    
  } catch(err) {
    console.log(err)
    showAlert('error', err);
  }
 

}