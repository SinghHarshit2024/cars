import React from 'react';
import { Car, Booking } from '../types';
import { INITIAL_CARS, POPULAR_LOCATIONS } from '../data';
import { Calendar, MapPin, Clock, Key, CreditCard, CheckCircle, Car as CarIcon, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingFormProps {
  onBookingSuccess: (booking: Booking) => void;
  preselectedCarId?: string;
  onClosePreselect?: () => void;
}

export default function BookingForm({ onBookingSuccess, preselectedCarId, onClosePreselect }: BookingFormProps) {
  const [carId, setCarId] = React.useState(preselectedCarId || '');
  const [pickupLoc, setPickupLoc] = React.useState('');
  const [dropoffLoc, setDropoffLoc] = React.useState('');
  const [pickupDate, setPickupDate] = React.useState('');
  const [dropoffDate, setDropoffDate] = React.useState('');
  const [pickupTime, setPickupTime] = React.useState('10:00');
  
  // Checkout flow state
  const [isCheckoutOpen, setIsCheckoutOpen] = React.useState(false);
  const [userName, setUserName] = React.useState('');
  const [userEmail, setUserEmail] = React.useState('');
  const [formError, setFormError] = React.useState('');
  const [checkoutError, setCheckoutError] = React.useState('');
  const [successBooking, setSuccessBooking] = React.useState<Booking | null>(null);

  // Sync preselected car ID
  React.useEffect(() => {
    if (preselectedCarId) {
      setCarId(preselectedCarId);
    }
  }, [preselectedCarId]);

  const selectedCar = INITIAL_CARS.find(c => c.id === carId);

  // Helper to calculate days
  const calculateDays = () => {
    if (!pickupDate || !dropoffDate) return 1;
    const start = new Date(pickupDate);
    const end = new Date(dropoffDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 0 ? 1 : diffDays;
  };

  const handleOpenCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!carId) {
      setFormError('Please select a vehicle.');
      return;
    }
    if (!pickupLoc || !dropoffLoc) {
      setFormError('Please fill in both pickup and drop-off locations.');
      return;
    }
    if (!pickupDate || !dropoffDate) {
      setFormError('Please select pickup and drop-off dates.');
      return;
    }
    const start = new Date(pickupDate);
    const end = new Date(dropoffDate);
    if (end < start) {
      setFormError('Drop-off date cannot be before pickup date.');
      return;
    }

    setFormError('');
    setIsCheckoutOpen(true);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) {
      setCheckoutError('Please enter your full name and email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      setCheckoutError('Please enter a valid email address.');
      return;
    }

    const days = calculateDays();
    const totalPrice = (selectedCar?.pricePerDay || 0) * days;
    const code = `CB-${Math.floor(100000 + Math.random() * 900000)}`;

    const newBooking: Booking = {
      id: code,
      carId: selectedCar!.id,
      carName: selectedCar!.name,
      carImage: selectedCar!.image,
      carPrice: selectedCar!.pricePerDay,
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
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setSuccessBooking(newBooking);
    onBookingSuccess(newBooking);
    setCheckoutError('');
  };

  const resetForm = () => {
    setCarId('');
    setPickupLoc('');
    setDropoffLoc('');
    setPickupDate('');
    setDropoffDate('');
    setPickupTime('10:00');
    setUserName('');
    setUserEmail('');
    setIsCheckoutOpen(false);
    setSuccessBooking(null);
    if (onClosePreselect) onClosePreselect();
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xl" id="booking-widget">
      <div className="flex items-center gap-3 border-b border-gray-100 pb-5 mb-6">
        <div className="p-2.5 bg-blue-50 rounded-xl text-[#017bfd]">
          <Key className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-display font-bold text-gray-900 leading-none">Rent a Vehicle</h2>
          <p className="text-xs text-gray-400 mt-1">Book your premium travel vehicle in seconds</p>
        </div>
        {preselectedCarId && onClosePreselect && (
          <button
            onClick={onClosePreselect}
            className="ml-auto text-xs font-semibold text-red-500 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            Clear Selected
          </button>
        )}
      </div>

      <form onSubmit={handleOpenCheckout} className="space-y-5">
        {formError && (
          <div className="p-3 bg-red-50 border border-red-100 text-red-500 text-xs font-medium rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        {/* Vehicle Selector */}
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <CarIcon className="w-3.5 h-3.5" />
            Select Car Fleet
          </label>
          <select
            value={carId}
            onChange={(e) => setCarId(e.target.value)}
            className="w-full text-sm py-3.5 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-medium cursor-pointer"
          >
            <option value="">-- Choose a Car --</option>
            {INITIAL_CARS.map((car) => (
              <option key={car.id} value={car.id}>
                {car.brand} {car.name} (${car.pricePerDay}/day - {car.category})
              </option>
            ))}
          </select>
        </div>

        {/* Locations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Pickup Location
            </label>
            <select
              value={pickupLoc}
              onChange={(e) => setPickupLoc(e.target.value)}
              className="w-full text-sm py-3.5 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-medium cursor-pointer"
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
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Drop-off Location
            </label>
            <select
              value={dropoffLoc}
              onChange={(e) => setDropoffLoc(e.target.value)}
              className="w-full text-sm py-3.5 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-medium cursor-pointer"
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

        {/* Dates and Times */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Pickup Date
            </label>
            <input
              type="date"
              value={pickupDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full text-sm py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-medium cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              Drop-off Date
            </label>
            <input
              type="date"
              value={dropoffDate}
              min={pickupDate || new Date().toISOString().split('T')[0]}
              onChange={(e) => setDropoffDate(e.target.value)}
              className="w-full text-sm py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-medium cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Pickup Time
            </label>
            <input
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full text-sm py-3 px-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#017bfd] focus:bg-white transition-all text-gray-800 font-medium cursor-pointer"
            />
          </div>
        </div>

        <div className="pt-4">
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-[#017bfd] text-white py-4 px-6 rounded-2xl font-bold tracking-wider uppercase text-sm shadow-md hover:bg-blue-600 hover:shadow-lg transition-all cursor-pointer focus:outline-hidden text-center"
            id="book-now-submit"
          >
            Rent / Book This Vehicle Now
          </motion.button>
        </div>
      </form>

      {/* Booking Checkout Dialog / Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60"
              onClick={() => !successBooking && setIsCheckoutOpen(false)}
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl z-10"
              id="booking-modal-container"
            >
              {!successBooking ? (
                /* Checkout Form Screen */
                <form onSubmit={handleConfirmBooking} className="flex flex-col h-full max-h-[90vh] overflow-y-auto">
                  <div className="bg-[#017bfd] text-white p-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-display font-bold">Complete Reservation</h3>
                      <p className="text-xs text-blue-100 mt-1">Review dates, select, and finalize details</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsCheckoutOpen(false)}
                      className="text-white hover:text-blue-200 text-lg font-bold p-1 cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="p-6 space-y-6 flex-grow">
                    {checkoutError && (
                      <p className="text-xs font-semibold text-red-500 bg-red-50 p-3 rounded-xl border border-red-100 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{checkoutError}</span>
                      </p>
                    )}

                    {/* Booking Details Summary */}
                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-3.5">
                      <div className="flex gap-4">
                        <img
                          src={selectedCar?.image}
                          alt={selectedCar?.name}
                          referrerPolicy="no-referrer"
                          className="w-20 h-14 object-cover rounded-xl bg-gray-100"
                        />
                        <div>
                          <p className="text-xs text-gray-400 font-semibold uppercase">{selectedCar?.brand}</p>
                          <h4 className="font-bold text-gray-900 text-sm sm:text-base leading-tight">{selectedCar?.name}</h4>
                          <p className="text-xs text-[#017bfd] font-semibold mt-1">${selectedCar?.pricePerDay}/day</p>
                        </div>
                      </div>

                      <div className="border-t border-dashed border-gray-200 pt-3.5 grid grid-cols-2 gap-3.5 text-xs text-gray-500 font-medium">
                        <div>
                          <span className="block text-[10px] text-gray-400 uppercase font-bold">Pickup</span>
                          <p className="text-gray-800 font-semibold mt-0.5">{pickupLoc}</p>
                          <p className="text-gray-500 mt-0.5">{pickupDate} @ {pickupTime}</p>
                        </div>
                        <div>
                          <span className="block text-[10px] text-gray-400 uppercase font-bold">Drop-Off</span>
                          <p className="text-gray-800 font-semibold mt-0.5">{dropoffLoc}</p>
                          <p className="text-gray-500 mt-0.5">{dropoffDate}</p>
                        </div>
                      </div>

                      {/* Pricing Breakdown */}
                      <div className="border-t border-gray-200 pt-3.5 flex items-center justify-between">
                        <div className="text-xs font-medium text-gray-600">
                          Rental Duration: <span className="text-gray-900 font-bold">{calculateDays()} days</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-gray-400 block font-semibold uppercase">Total Price</span>
                          <span className="text-xl font-bold text-gray-900">
                            ${(selectedCar?.pricePerDay || 0) * calculateDays()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Guest Information */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Driver Information</h4>
                      <div className="grid grid-cols-1 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Jane Doe"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="w-full text-sm py-3 px-4 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#017bfd] focus:ring-2 focus:ring-blue-100/50 text-gray-800 font-medium"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address</label>
                          <input
                            type="email"
                            placeholder="e.g. jane@example.com"
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                            className="w-full text-sm py-3 px-4 rounded-xl border border-gray-200 focus:outline-hidden focus:border-[#017bfd] focus:ring-2 focus:ring-blue-100/50 text-gray-800 font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 border-t border-gray-100 flex gap-4">
                    <button
                      type="button"
                      onClick={() => setIsCheckoutOpen(false)}
                      className="w-1/3 py-3.5 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-all cursor-pointer focus:outline-hidden"
                    >
                      Cancel
                    </button>
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-2/3 bg-emerald-500 text-white font-bold text-sm py-3.5 rounded-xl shadow-md hover:bg-emerald-600 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 focus:outline-hidden"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Confirm & Book</span>
                    </motion.button>
                  </div>
                </form>
              ) : (
                /* Success Checkout Screen */
                <div className="p-8 text-center space-y-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle className="w-10 h-10" />
                  </motion.div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-extrabold text-gray-900 leading-tight">Booking Confirmed!</h3>
                    <p className="text-sm text-gray-500 max-w-sm mx-auto">
                      Congratulations {userName}, your rental has been processed and your keys are reserved.
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 max-w-sm mx-auto text-left space-y-3">
                    <div className="flex justify-between items-center pb-2.5 border-b border-gray-200">
                      <span className="text-xs text-gray-400 font-bold uppercase">Rental Code</span>
                      <span className="text-sm font-mono font-bold text-[#017bfd]">{successBooking.id}</span>
                    </div>

                    <div className="text-xs text-gray-500 font-medium space-y-1">
                      <p>Vehicle: <span className="text-gray-800 font-bold">{successBooking.carName}</span></p>
                      <p>Pickup: <span className="text-gray-800 font-bold">{successBooking.pickupLocation}</span></p>
                      <p>Date: <span className="text-gray-800 font-semibold">{successBooking.pickupDate} @ {successBooking.pickupTime}</span></p>
                      <p>Total Charged: <span className="text-gray-900 font-bold">${successBooking.totalPrice}</span></p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 italic">
                    A confirmation email has been sent to {userEmail} with full details and instructions.
                  </p>

                  <div className="pt-2">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={resetForm}
                      className="w-full bg-gray-900 text-white font-bold text-sm py-3.5 rounded-xl hover:bg-gray-800 transition-all cursor-pointer focus:outline-hidden"
                    >
                      Done & Close
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
