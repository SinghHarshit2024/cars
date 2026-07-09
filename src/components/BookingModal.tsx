import React from 'react';
import { Car } from '../types';
import { POPULAR_LOCATIONS } from '../data';
import { Calendar, MapPin, Clock, Key, CreditCard, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingModalProps {
  car: Car | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ car, isOpen, onClose }: BookingModalProps) {
  const [pickupLoc, setPickupLoc] = React.useState('');
  const [dropoffLoc, setDropoffLoc] = React.useState('');
  const [pickupDate, setPickupDate] = React.useState('');
  const [dropoffDate, setDropoffDate] = React.useState('');
  const [pickupTime, setPickupTime] = React.useState('10:00');
  
  // Checkout flow state
  const [isCheckoutStep, setIsCheckoutStep] = React.useState(false);
  const [userName, setUserName] = React.useState('');
  const [userEmail, setUserEmail] = React.useState('');
  const [formError, setFormError] = React.useState('');
  const [checkoutError, setCheckoutError] = React.useState('');
  const [successBooking, setSuccessBooking] = React.useState<{
    id: string;
    carName: string;
    pickupLocation: string;
    pickupDate: string;
    pickupTime: string;
    totalPrice: number;
  } | null>(null);

  // Reset form state when car changes or modal opens
  React.useEffect(() => {
    if (isOpen) {
      setPickupLoc('');
      setDropoffLoc('');
      setPickupDate('');
      setDropoffDate('');
      setPickupTime('10:00');
      setIsCheckoutStep(false);
      setUserName('');
      setUserEmail('');
      setFormError('');
      setCheckoutError('');
      setSuccessBooking(null);
    }
  }, [isOpen, car]);

  if (!car) return null;

  // Helper to calculate days
  const calculateDays = () => {
    if (!pickupDate || !dropoffDate) return 1;
    const start = new Date(pickupDate);
    const end = new Date(dropoffDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 0 ? 1 : diffDays;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupLoc || !dropoffLoc) {
      setFormError('Please select both pickup and drop-off locations.');
      return;
    }
    if (!pickupDate || !dropoffDate) {
      setFormError('Please choose pickup and drop-off dates.');
      return;
    }
    const start = new Date(pickupDate);
    const end = new Date(dropoffDate);
    if (end < start) {
      setFormError('Drop-off date cannot be earlier than pickup date.');
      return;
    }

    setFormError('');
    setIsCheckoutStep(true);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) {
      setCheckoutError('Please provide your name and email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      setCheckoutError('Please provide a valid email address.');
      return;
    }

    const days = calculateDays();
    const totalPrice = car.pricePerDay * days;
    const code = `CB-${Math.floor(100000 + Math.random() * 900000)}`;

    const bookingData = {
      id: code,
      carName: car.name,
      pickupLocation: pickupLoc,
      pickupDate: pickupDate,
      pickupTime: pickupTime,
      totalPrice: totalPrice,
    };

    setSuccessBooking(bookingData);
    setCheckoutError('');

    // Save to basic local histories
    const savedBookings = localStorage.getItem('carbook_bookings');
    const bookingsList = savedBookings ? JSON.parse(savedBookings) : [];
    bookingsList.unshift({
      id: code,
      carId: car.id,
      carName: car.name,
      carImage: car.image,
      carPrice: car.pricePerDay,
      pickupLocation: pickupLoc,
      dropoffLocation: dropoffLoc,
      pickupDate: pickupDate,
      dropoffDate: dropoffDate,
      pickupTime: pickupTime,
      userName: userName.trim(),
      userEmail: userEmail.trim(),
      status: 'Confirmed',
      totalPrice: totalPrice,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric'
      })
    });
    localStorage.setItem('carbook_bookings', JSON.stringify(bookingsList));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with elegant fade-in */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => !successBooking && onClose()}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl z-10"
            id="modal-booking-panel"
          >
            {/* Header banner */}
            <div className="bg-[#017bfd] text-white p-6 relative">
              <span className="text-[10px] font-bold text-blue-100 uppercase tracking-[0.2em] block mb-1">
                Secure Booking
              </span>
              <h3 className="text-xl font-display font-extrabold tracking-tight">
                {successBooking ? 'Booking Confirmed' : 'Reserve Your Vehicle'}
              </h3>
              {!successBooking && (
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute top-6 right-6 text-white/80 hover:text-white text-lg font-bold p-1 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Form & Navigation */}
            {!successBooking ? (
              !isCheckoutStep ? (
                /* Step 1: Select Locations and Dates */
                <form onSubmit={handleNextStep} className="p-6 space-y-5">
                  {formError && (
                    <div className="p-3 bg-red-50 border border-red-100 text-red-500 text-xs font-semibold rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Selected Car Preview */}
                  <div className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-100 rounded-2xl">
                    <img
                      src={car.image}
                      alt={car.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-14 object-cover rounded-xl bg-gray-100"
                    />
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{car.brand}</span>
                      <h4 className="font-extrabold text-gray-900 text-sm sm:text-base leading-tight">{car.name}</h4>
                      <p className="text-xs text-[#017bfd] font-bold mt-0.5">${car.pricePerDay} / day</p>
                    </div>
                  </div>

                  {/* Locations */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#017bfd]" />
                        Pickup Location
                      </label>
                      <select
                        value={pickupLoc}
                        onChange={(e) => setPickupLoc(e.target.value)}
                        className="w-full text-sm py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-medium cursor-pointer"
                        required
                      >
                        <option value="">-- Choose Location --</option>
                        {POPULAR_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        Drop-off Location
                      </label>
                      <select
                        value={dropoffLoc}
                        onChange={(e) => setDropoffLoc(e.target.value)}
                        className="w-full text-sm py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-medium cursor-pointer"
                        required
                      >
                        <option value="">-- Choose Location --</option>
                        {POPULAR_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Dates & times */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#017bfd]" />
                        Pickup Date
                      </label>
                      <input
                        type="date"
                        value={pickupDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full text-xs py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-semibold cursor-pointer"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        Drop-off Date
                      </label>
                      <input
                        type="date"
                        value={dropoffDate}
                        min={pickupDate || new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDropoffDate(e.target.value)}
                        className="w-full text-xs py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-semibold cursor-pointer"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        Pickup Time
                      </label>
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full text-xs py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-semibold cursor-pointer"
                        required
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-gray-100 flex gap-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-1/3 py-3 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-[#017bfd] text-white py-3 rounded-xl font-bold tracking-wider uppercase text-xs shadow-xs hover:bg-blue-600 transition-all cursor-pointer text-center"
                    >
                      Next: Driver Details
                    </button>
                  </div>
                </form>
              ) : (
                /* Step 2: Driver Info & Confirmation */
                <form onSubmit={handleConfirmBooking} className="p-6 space-y-5">
                  {checkoutError && (
                    <div className="p-3 bg-red-50 border border-red-100 text-red-500 text-xs font-semibold rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{checkoutError}</span>
                    </div>
                  )}

                  {/* Booking Summary Card */}
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-3">
                    <div className="flex gap-4">
                      <img
                        src={car.image}
                        alt={car.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-12 object-cover rounded-xl bg-gray-100"
                      />
                      <div>
                        <h4 className="font-extrabold text-gray-900 text-sm leading-tight">{car.name}</h4>
                        <p className="text-xs text-[#017bfd] font-bold mt-0.5">${car.pricePerDay} / day</p>
                      </div>
                    </div>

                    <div className="border-t border-dashed border-gray-200 pt-3 grid grid-cols-2 gap-3 text-xs text-gray-600 font-medium">
                      <div>
                        <span className="block text-[9px] text-gray-400 uppercase font-bold">Pickup</span>
                        <p className="text-gray-800 font-bold truncate">{pickupLoc}</p>
                        <p className="text-gray-500 text-[10px] mt-0.5">{pickupDate} @ {pickupTime}</p>
                      </div>
                      <div>
                        <span className="block text-[9px] text-gray-400 uppercase font-bold">Drop-off</span>
                        <p className="text-gray-800 font-bold truncate">{dropoffLoc}</p>
                        <p className="text-gray-500 text-[10px] mt-0.5">{dropoffDate}</p>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
                      <span className="text-xs text-gray-500 font-semibold">Duration: {calculateDays()} {calculateDays() === 1 ? 'day' : 'days'}</span>
                      <div className="text-right">
                        <span className="text-[10px] text-gray-400 block font-bold uppercase">Total Price</span>
                        <span className="text-lg font-bold text-gray-900">${car.pricePerDay * calculateDays()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Driver Information</h4>
                    
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1.5">Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. John Doe"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full text-sm py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white text-gray-800 font-medium"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        placeholder="e.g. john@example.com"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full text-sm py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white text-gray-800 font-medium"
                        required
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-gray-100 flex gap-4">
                    <button
                      type="button"
                      onClick={() => setIsCheckoutStep(false)}
                      className="w-1/3 py-3 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl tracking-wider uppercase shadow-xs hover:bg-emerald-600 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Confirm & Reserve</span>
                    </button>
                  </div>
                </form>
              )
            ) : (
              /* Success Screen */
              <div className="p-8 text-center space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto"
                >
                  <CheckCircle className="w-10 h-10" />
                </motion.div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-extrabold text-gray-900 leading-tight">Booking Confirmed!</h3>
                  <p className="text-sm text-gray-500 max-w-sm mx-auto">
                    Hi {userName}, your premium rental has been reserved successfully.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 max-w-sm mx-auto text-left space-y-3 font-medium">
                  <div className="flex justify-between items-center pb-2.5 border-b border-gray-200">
                    <span className="text-xs text-gray-400 font-bold uppercase">Rental Code</span>
                    <span className="text-sm font-mono font-bold text-[#017bfd]">{successBooking.id}</span>
                  </div>

                  <div className="text-xs text-gray-600 space-y-1.5">
                    <p>Vehicle: <span className="text-gray-900 font-bold">{successBooking.carName}</span></p>
                    <p>Pickup: <span className="text-gray-900 font-bold">{successBooking.pickupLocation}</span></p>
                    <p>Schedule: <span className="text-gray-800 font-semibold">{successBooking.pickupDate} @ {successBooking.pickupTime}</span></p>
                    <p>Amount: <span className="text-emerald-600 font-extrabold">${successBooking.totalPrice}</span></p>
                  </div>
                </div>

                <p className="text-xs text-gray-400 italic">
                  A verification email has been dispatched to {userEmail} containing full pickup instructions.
                </p>

                <div className="pt-2">
                  <button
                    onClick={onClose}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm py-3.5 rounded-xl transition-all cursor-pointer"
                  >
                    Done & Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
