import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import router from './routes/index.jsx';
import './index.css';
import { RouterProvider } from 'react-router-dom';
import { Toaster } from "react-hot-toast";
import { Provider } from 'react-redux';
import store from './redux/store.js';
import { persistStore } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

// Initialize Stripe with your public key
const stripePromise = loadStripe('pk_test_51QCOe4ClheDlv0mnOZBrQQ0TubI0sRxFZQQUmzyQW69BWD8fHEY2DgcSzCLoDQQjbLCgOPFEzzvUL2ywv9mdTygM00xsSKngQT');

const persistor = persistStore(store);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* Wrap the RouterProvider in Elements provider for Stripe */}
        <Elements stripe={stripePromise}>
          <RouterProvider router={router} />
        </Elements>
        <Toaster />
      </PersistGate>
    </Provider>
  </StrictMode>,
);
