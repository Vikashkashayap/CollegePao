import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import CalendarPicker from '../components/CalendarPicker';
import RatingStars from '../components/RatingStars';
import { counselors } from '../data/mockData';
import { User, Clock, Award, IndianRupee, CheckCircle } from 'lucide-react';

const BookCounseling = () => {
  const [selectedCounselor, setSelectedCounselor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [step, setStep] = useState(1);

  const handleDateSelect = (data) => {
    setSelectedSlot(data);
  };

  const handleBooking = () => {
    if (selectedCounselor && selectedSlot) {
      // Handle booking logic
      console.log('Booking:', { counselor: selectedCounselor, slot: selectedSlot });
      setStep(3);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-6">
        <Breadcrumbs items={[
          { label: 'Book Counseling', path: '/book-counseling' }
        ]} />

        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Book a Counseling Session</h1>

          {step === 1 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Select a Counselor</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {counselors.map((counselor) => (
                  <div
                    key={counselor.id}
                    onClick={() => {
                      setSelectedCounselor(counselor);
                      setStep(2);
                    }}
                    className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-xl transition border-2 border-transparent hover:border-blue-500"
                  >
                    <div className="flex items-center space-x-4 mb-4">
                      <img
                        src={counselor.image}
                        alt={counselor.name}
                        className="h-16 w-16 rounded-full object-cover border-2 border-gray-200"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop';
                        }}
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{counselor.name}</h3>
                        <p className="text-sm text-gray-600">{counselor.specialization}</p>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        {counselor.experience} experience
                      </div>
                      <div className="flex items-center justify-between">
                        <RatingStars rating={counselor.rating} showNumber reviews={counselor.reviews} size="sm" />
                        <div className="flex items-center text-blue-600 font-semibold">
                          <IndianRupee className="h-4 w-4" />
                          {counselor.price}/session
                        </div>
                      </div>
                    </div>
                    {counselor.available ? (
                      <div className="flex items-center text-green-600 text-sm">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Available
                      </div>
                    ) : (
                      <div className="text-red-600 text-sm">Not Available</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && selectedCounselor && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Select Date & Time</h2>
                <CalendarPicker onDateSelect={handleDateSelect} />
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Counselor Details</h2>
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={selectedCounselor.image}
                    alt={selectedCounselor.name}
                    className="h-20 w-20 rounded-full object-cover border-2 border-gray-200"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop';
                    }}
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800 text-lg">{selectedCounselor.name}</h3>
                    <p className="text-gray-600">{selectedCounselor.specialization}</p>
                    <RatingStars rating={selectedCounselor.rating} showNumber reviews={selectedCounselor.reviews} />
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Session Duration:</span>
                    <span className="font-semibold">60 minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold text-blue-600">
                      ₹{selectedCounselor.price}
                    </span>
                  </div>
                </div>
                {selectedSlot && (
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Selected Slot:</p>
                    <p className="font-semibold">
                      {selectedSlot.date.toLocaleDateString()} at {selectedSlot.slot}
                    </p>
                  </div>
                )}
                <div className="flex space-x-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleBooking}
                    disabled={!selectedSlot}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Proceed to Payment
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md mx-auto">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
              <p className="text-gray-600 mb-6">
                Your counseling session has been booked successfully. You will receive a confirmation email shortly.
              </p>
              <div className="space-y-2 mb-6 text-left bg-gray-50 p-4 rounded-lg">
                <p><span className="font-semibold">Counselor:</span> {selectedCounselor?.name}</p>
                <p><span className="font-semibold">Date:</span> {selectedSlot?.date.toLocaleDateString()}</p>
                <p><span className="font-semibold">Time:</span> {selectedSlot?.slot}</p>
              </div>
              <div className="flex space-x-3">
                <Link
                  to="/dashboard"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Go to Dashboard
                </Link>
                <Link
                  to="/book-counseling"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Book Another
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCounseling;

