const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)

const Tour = require('../models/tourModel');
const User = require('../models/userModel');
const Booking = require('../models/bookingModel');
// const AppError = require('../utils/appErrors');
const catchAsync = require('../utils/catchAsync')
const factory = require('./handlerFactory');



exports.getCheckoutSession = catchAsync(async (req, res, next) => {

  // 1) Get the currently booked tour
  const tour = await Tour.findById(req.params.tourId)

  // 2) Create checkout session
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    // success_url: `${req.protocol}://${req.get('host')}/my-tours/?tour=${req.params.tourId}&user=${req.user.id}&price=${tour.price}`,
    success_url: `${req.protocol}://${req.get('host')}/my-tours?alert=booking`,
    cancel_url: `${req.protocol}://${req.get('host')}/tour/${tour.slug}`,
    customer_email: req.user.email,
    client_reference_id: req.params.tourId,
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: tour.price * 100,
          product_data: {
            name: `${tour.name} Tour`,
            description: tour.summary,
            images: [`https://natours.dev/img/tours/${tour.imageCover}`]
          }
        },
        quantity: 1
      }
    ]
  })

  // 3) Create session as response
  res.status(200).json({
    status: 'success',
    session
  })
});

// JONAS old before last session in course
// exports.createBookingCheckout = catchAsync(async (req, res, next) => {
//   // This is only TEMPORARY, because it is UNSECURE, everyone can make bookings without paying
//   const {tour, user, price} = req.query

//   if(!tour && !user && !price) return next()

//   await Booking.create({tour, user, price})

//   res.redirect(req.originalUrl.split('?')[0])
// });


// JONAS
// const createBookingCheckout = async session => {
//   const tour = session.client_reference_id;
//   const user = (await User.findOne({ email: session.customer_email })).id;
//   const price = session.amount_total / 100;
//   await Booking.create({ user, tour, price });
// }


// ChatGPT
const createBookingCheckout = async session => {
  if (session.payment_status !== 'paid') return;

  const tour = session.client_reference_id;

  const user = await User.findOne({
    email: session.customer_email
  });

  if (!user) throw new Error('User not found');

  const price = session.amount_total / 100;

  await Booking.create({
    tour,
    user: user._id,
    price
  });
};



// JONAS 
// exports.webhookCheckout = async (req, res, next) => {
  
//   let event;
  
//   try{
//     const signature = req.headers['stripe-signature'];
//      event = stripe.webhooks.constructEvent(
//       req.body,
//       signature,
//       process.env.STRIPE_WEBHOOK_SECRET
//     );
//   }catch(err){
//     return res.status(400).send(`Webhook error: ${err.message}`);
//   }

//   if(event.type === 'checkout.session.completed'){ 
//     await createBookingCheckout(event.data.object);
//   }

//   res.status(200).json({received: true})
// }



// ChatGPT
exports.webhookCheckout = catchAsync(async (req, res, next) => {
  const signature = req.headers['stripe-signature'];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    await createBookingCheckout(event.data.object);
  }

  res.status(200).json({ received: true });
});

exports.createBooking = factory.createOne(Booking);
exports.getBooking = factory.getOne(Booking);
exports.getAllBooking = factory.getAll(Booking);
exports.updateBooking = factory.updateOne(Booking);
exports.deleteBooking = factory.deletOne(Booking);