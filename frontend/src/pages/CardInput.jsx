import React from 'react';
import { CardElement } from '@stripe/react-stripe-js';

const CardInput = () => {
    return (
        <div className="border border-gray-300 rounded-md p-2">
            <CardElement
                options={{
                    style: {
                        base: {
                            color: '#32325d',
                            fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
                            fontSize: '16px',
                            letterSpacing: '0.025em',
                            padding: '10px',
                            '::placeholder': {
                                color: '#aab7c4',
                            },
                        },
                        invalid: {
                            color: '#fa755a',
                            iconColor: '#fa755a',
                        },
                    },
                }}
            />
        </div>
    );
};

export default CardInput;
