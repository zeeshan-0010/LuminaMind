
import React, { useState } from 'react';
import { Calendar, Clock, Video, Building, CheckCircle } from 'lucide-react';

const availableSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'
];

const Booking: React.FC = () => {
    const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [bookingType, setBookingType] = useState<'tele' | 'in-person'>('tele');
    const [isBooked, setIsBooked] = useState<boolean>(false);

    const handleBooking = () => {
        if (selectedDate && selectedSlot) {
            setIsBooked(true);
        }
    };
    
    const handleNewBooking = () => {
        setIsBooked(false);
        setSelectedSlot(null);
    }

    if (isBooked) {
        return (
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md text-center">
                <CheckCircle className="mx-auto h-16 w-16 text-brand-secondary" />
                <h1 className="text-2xl font-bold text-brand-dark mt-4">Appointment Confirmed!</h1>
                <p className="text-gray-600 mt-2">Your session is booked.</p>
                <div className="mt-6 text-left bg-gray-100 p-4 rounded-lg">
                    <p className="font-semibold">Date: <span className="font-normal">{new Date(selectedDate).toDateString()}</span></p>
                    <p className="font-semibold">Time: <span className="font-normal">{selectedSlot}</span></p>
                    <p className="font-semibold">Type: <span className="font-normal capitalize">{bookingType === 'tele' ? 'Tele-counselling' : 'In-Person'}</span></p>
                </div>
                <p className="text-xs text-gray-500 mt-4">A confirmation has been sent to your registered (and anonymized) contact details. You can manage this appointment in your profile.</p>
                <button
                    onClick={handleNewBooking}
                    className="mt-6 w-full bg-brand-primary text-white py-3 px-4 rounded-lg hover:bg-brand-primary/90 transition-colors">
                    Book Another Appointment
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-brand-dark">Book a Confidential Session</h1>
            <p className="text-gray-600 mt-1 mb-6">Your privacy is protected. All sessions are end-to-end encrypted.</p>

            <div className="bg-white p-8 rounded-xl shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                            <Calendar className="mr-2" size={20}/> Select Date
                        </label>
                        <input
                            type="date"
                            id="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        />

                         <h3 className="text-sm font-medium text-gray-700 mt-6 mb-2 flex items-center">
                            <Clock className="mr-2" size={20}/> Available Slots
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {availableSlots.map(slot => (
                                <button key={slot}
                                    onClick={() => setSelectedSlot(slot)}
                                    className={`p-3 border rounded-lg text-sm transition-colors ${selectedSlot === slot ? 'bg-brand-primary text-white' : 'hover:bg-gray-100'}`}>
                                    {slot}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-2">Session Type</h3>
                         <div className="flex space-x-2 rounded-lg bg-gray-200 p-1">
                            <button onClick={() => setBookingType('tele')} className={`w-full p-2 text-sm font-medium rounded-md transition-colors ${bookingType === 'tele' ? 'bg-white shadow' : ''}`}>
                                <Video className="inline mr-2" size={16}/> Tele-counselling
                            </button>
                             <button onClick={() => setBookingType('in-person')} className={`w-full p-2 text-sm font-medium rounded-md transition-colors ${bookingType === 'in-person' ? 'bg-white shadow' : ''}`}>
                                <Building className="inline mr-2" size={16}/> In-Person
                            </button>
                        </div>
                        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
                            <h4 className="font-semibold">Your Selection</h4>
                            <p className="text-sm text-gray-600 mt-2">Date: <span className="font-bold">{selectedDate ? new Date(selectedDate).toDateString() : 'Not selected'}</span></p>
                            <p className="text-sm text-gray-600">Time: <span className="font-bold">{selectedSlot || 'Not selected'}</span></p>
                            <p className="text-sm text-gray-600">Type: <span className="font-bold capitalize">{bookingType === 'tele' ? 'Tele-counselling' : 'In-Person'}</span></p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t">
                    <button
                        onClick={handleBooking}
                        disabled={!selectedDate || !selectedSlot}
                        className="w-full bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-secondary/90 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
                        Confirm Appointment
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Booking;
