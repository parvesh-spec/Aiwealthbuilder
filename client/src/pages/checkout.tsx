import { useEffect, useState } from 'react';
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  console.error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY ? 
  loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY) : 
  null;

const CheckoutForm = ({ registrationId }: { registrationId: string }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}?payment=success`,
        },
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Payment Successful",
          description: "Thank you for your registration! You will receive confirmation details via email.",
        });
        // Redirect to success page or back to landing
        setLocation('/?payment=success');
      }
    } catch (error: any) {
      toast({
        title: "Payment Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-center text-2xl font-bold text-primary">
          Complete Your Registration
        </CardTitle>
        <p className="text-center text-gray-600">
          AI Masterclass - Live Session on August 17, 2025
        </p>
      </CardHeader>
      <CardContent>
        <div className="mb-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Session Fee:</span>
            <span className="text-2xl font-bold text-primary">₹999</span>
          </div>
          <p className="text-sm text-gray-600">One-time payment • No hidden costs • No upsells</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <PaymentElement />
          
          <Button
            type="submit"
            disabled={!stripe || isProcessing}
            className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-3 text-lg"
          >
            {isProcessing ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                Processing Payment...
              </div>
            ) : (
              "Complete Payment - ₹999"
            )}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mb-2">
            <i className="fas fa-lock"></i>
            <span>Secure Payment • SSL Encrypted</span>
          </div>
          <div className="flex justify-center space-x-4">
            <i className="fab fa-cc-visa text-2xl text-blue-600"></i>
            <i className="fab fa-cc-mastercard text-2xl text-red-600"></i>
            <i className="fas fa-mobile-alt text-2xl text-green-600"></i>
            <i className="fas fa-university text-2xl text-purple-600"></i>
          </div>
        </div>

        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2 text-green-700">
            <i className="fas fa-shield-alt"></i>
            <span className="font-semibold">100% Satisfaction Guarantee</span>
          </div>
          <p className="text-sm text-green-600 mt-1">
            Not satisfied? Get full refund within 7 days
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [registrationId, setRegistrationId] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    // Get registration ID from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const regId = urlParams.get('registration');
    
    if (!regId) {
      toast({
        title: "Invalid Access",
        description: "Please register first before proceeding to payment.",
        variant: "destructive",
      });
      setLocation('/');
      return;
    }

    setRegistrationId(regId);

    // Create PaymentIntent as soon as the page loads
    apiRequest("POST", "/api/create-payment-intent", { 
      registrationId: regId
    })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch((error) => {
        toast({
          title: "Payment Setup Failed",
          description: error.message || "Unable to initialize payment. Please try again.",
          variant: "destructive",
        });
        setLocation('/');
      });
  }, []);

  if (!stripePromise) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md mx-auto">
          <CardContent className="pt-6 text-center">
            <i className="fas fa-exclamation-triangle text-4xl text-red-500 mb-4"></i>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Payment Not Available</h2>
            <p className="text-gray-600 mb-4">
              Payment processing is currently not configured. Please contact support.
            </p>
            <Button onClick={() => setLocation('/')} variant="outline">
              Return to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md mx-auto">
          <CardContent className="pt-6 text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Setting up Payment</h2>
            <p className="text-gray-600">Please wait while we prepare your payment...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-dark mb-2">CampusForWisdom</h1>
          <p className="text-gray-600">Secure Payment Gateway</p>
        </div>

        {/* Back to Registration Link */}
        <div className="text-center mb-6">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/')}
            className="text-primary hover:text-orange-600"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Registration
          </Button>
        </div>

        {/* Payment Form */}
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm registrationId={registrationId} />
        </Elements>

        {/* Session Details Reminder */}
        <div className="mt-8 max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-center">Session Details</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <i className="fas fa-calendar-alt text-primary"></i>
                <span className="font-semibold">August 17, 2025</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <i className="fas fa-clock text-primary"></i>
                <span>2-3 Hours Interactive Session</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <i className="fas fa-users text-primary"></i>
                <span>Limited Seats Available</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>© 2025 CampusForWisdom. All rights reserved.</p>
          <p className="mt-1">
            Questions? Contact us at{" "}
            <a href="mailto:support@campusforwisdom.com" className="text-primary hover:underline">
              support@campusforwisdom.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
