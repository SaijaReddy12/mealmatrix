import React, { useState, useEffect, useRef } from 'react';
import {
  Wallet,
  Lock,
  Utensils,
  Leaf,
  ShieldCheck,
  Clock,
  MapPin,
  Camera,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Plus,
  ArrowRight,
  Truck,
  Building2,
  Users,
  Sparkles,
  QrCode,
  ChevronRight,
  X,
  Star
} from 'lucide-react';

// --- INITIAL HYDERABAD SAMPLE DATA ---

const INITIAL_RESTAURANTS = [
  {
    id: 'rest-1',
    name: 'Karachi Bakery Express',
    area: 'Madhapur',
    address: 'Plot 14, Image Hospital Rd, Madhapur, Hyderabad',
    fssai: '13624011000482',
    closingTime: '22:00',
    payoutLedger: 2450,
    strikes: 0,
    suspended: false,
    verified: true,
    rating: 4.8,
  },
  {
    id: 'rest-2',
    name: 'Paradise Artisan Kitchen',
    area: 'HITEC City',
    address: 'Cyber Towers Junction, HITEC City, Hyderabad',
    fssai: '13624011000915',
    closingTime: '23:00',
    payoutLedger: 4120,
    strikes: 1,
    suspended: false,
    verified: true,
    rating: 4.7,
  },
  {
    id: 'rest-3',
    name: 'Chutneys Surplus Hub',
    area: 'Himayatnagar',
    address: 'Street 7, Himayatnagar Main Rd, Hyderabad',
    fssai: '13624011000339',
    closingTime: '22:30',
    payoutLedger: 1890,
    strikes: 0,
    suspended: false,
    verified: true,
    rating: 4.9,
  },
  {
    id: 'rest-4',
    name: 'Bawarchi Millet Cafe',
    area: 'Kukatpally',
    address: 'KPHB Phase 3, Kukatpally, Hyderabad',
    fssai: '13624011000721',
    closingTime: '21:30',
    payoutLedger: 980,
    strikes: 0,
    suspended: false,
    verified: true,
    rating: 4.6,
  },
];

const INITIAL_LISTINGS = [
  {
    id: 'bag-1',
    restaurantId: 'rest-1',
    title: 'Artisan Bakery Surprise Bag',
    description: 'Assorted fresh fruit biscuits, veg puffs, and sourdough loaves.',
    originalPrice: 350,
    price: 129,
    mealsCount: 3,
    cookedAt: '17:30',
    expiresInMins: 145,
    category: 'Bakery',
    isFreeMeal: false,
    area: 'Madhapur',
    claimed: false,
  },
  {
    id: 'bag-2',
    restaurantId: 'rest-2',
    title: 'Hyderabadi Royal Biryani Box',
    description: 'Unserved Dum Biryani portion with mirchi ka salan and raita.',
    originalPrice: 450,
    price: 149,
    mealsCount: 2,
    cookedAt: '18:15',
    expiresInMins: 190,
    category: 'Main Course',
    isFreeMeal: false,
    area: 'HITEC City',
    claimed: false,
  },
  {
    id: 'bag-3',
    restaurantId: 'rest-3',
    title: 'South Indian Tiffin Combo',
    description: 'Fresh idlis, masala dosa batter packs, and 3 signature chutneys.',
    originalPrice: 280,
    price: 99,
    mealsCount: 4,
    cookedAt: '18:00',
    expiresInMins: 120,
    category: 'Tiffins',
    isFreeMeal: false,
    area: 'Himayatnagar',
    claimed: false,
  },
  {
    id: 'bag-4',
    restaurantId: 'rest-4',
    title: 'Wholesome Millet Dinner Box',
    description: 'Warm millet khichdi, paneer curry, and dal tadka.',
    originalPrice: 300,
    price: 0,
    mealsCount: 1,
    cookedAt: '17:45',
    expiresInMins: 28,
    category: 'Healthy',
    isFreeMeal: true, // Auto-converted 30 mins before closing
    area: 'Kukatpally',
    claimed: false,
  },
  {
    id: 'bag-5',
    restaurantId: 'rest-1',
    title: 'Evening Savories & Cakes',
    description: 'Freshly baked plum cake slices and masala buns.',
    originalPrice: 250,
    price: 0,
    mealsCount: 1,
    cookedAt: '17:00',
    expiresInMins: 22,
    category: 'Bakery',
    isFreeMeal: true,
    area: 'Madhapur',
    claimed: false,
  },
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-8821',
    listingId: 'bag-1',
    restaurantId: 'rest-1',
    restaurantName: 'Karachi Bakery Express',
    title: 'Artisan Bakery Surprise Bag',
    area: 'Madhapur',
    customerType: 'paid', // 'paid' or 'free'
    amount: 129,
    serviceFee: 5,
    donation: 20,
    otp: '4829',
    status: 'WAITING_OTP', // WAITING_OTP, PICKED_UP, CANCELLED_PRE_OTP, REPORTED_SPOILED
    createdAt: new Date(Date.now() - 18 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    pickedUpAt: null,
    evidence: null,
  },
];

const INITIAL_RESCUES = [
  {
    id: 'RSC-401',
    sourceName: 'CyberTech IT Park Cafeteria',
    sourceType: 'IT Cafeteria',
    area: 'HITEC City',
    distanceKm: 3.2,
    mealsCount: 140,
    vehicleReq: 'Van / Mini-Truck',
    pickupOtp: '7194',
    status: 'AVAILABLE', // AVAILABLE, ACCEPTED, COLLECTED, VERIFIED, MISMATCH
    riderName: null,
    collectedAt: null,
    deadlineMins: 120,
    evidence: null,
    coordinates: '17.4486° N, 78.3908° E',
  },
  {
    id: 'RSC-402',
    sourceName: 'Shilpakala Grand Wedding Hall',
    sourceType: 'Wedding Hall',
    area: 'Madhapur',
    distanceKm: 4.8,
    mealsCount: 260,
    vehicleReq: 'Mini-Truck',
    pickupOtp: '3052',
    status: 'COLLECTED',
    riderName: 'Ravi Kumar (Robin Hood Army)',
    collectedAt: new Date(Date.now() - 25 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    deadlineMins: 95,
    evidence: null,
    coordinates: '17.4504° N, 78.3812° E',
  },
  {
    id: 'RSC-403',
    sourceName: 'Qutubullapur Hostel Mess',
    sourceType: 'Hostel',
    area: 'Qutubullapur',
    distanceKm: 7.4,
    mealsCount: 85,
    vehicleReq: 'Auto / E-Cargo',
    pickupOtp: '6618',
    status: 'AVAILABLE',
    riderName: null,
    collectedAt: null,
    deadlineMins: 120,
    evidence: null,
    coordinates: '17.5012° N, 78.4581° E',
  },
];

const INITIAL_AUDIT_LOGS = [
  { id: 'log-1', time: '21:10', type: 'SYSTEM', msg: 'Auto-converted 2 unsold bags to ₹0 Free Meals (30m before closing).' },
  { id: 'log-2', time: '21:05', type: 'ESCROW', msg: 'Order ORD-8821 locked ₹129 in Escrow + ₹20 Meal Sponsorship.' },
  { id: 'log-3', time: '20:52', type: 'NGO', msg: 'Geo-fenced alert sent to 6 verified Night Riders within 10km of Madhapur.' },
];

const INITIAL_FEEDBACKS = [
  {
    id: 'fb-1',
    userName: 'Ananya K.',
    restaurantName: 'Karachi Bakery Express',
    area: 'Madhapur',
    rating: 5,
    comment: 'Puffs and fruit biscuits were still super fresh and warm. Incredible value for ₹129!',
    time: '1h ago',
  },
  {
    id: 'fb-2',
    userName: 'Rohan M.',
    restaurantName: 'Paradise Artisan Kitchen',
    area: 'HITEC City',
    rating: 4,
    comment: 'Authentic Dum Biryani taste. Pickup OTP process at the counter took less than 30 seconds.',
    time: '3h ago',
  },
  {
    id: 'fb-3',
    userName: 'Sneha P.',
    restaurantName: 'Chutneys Surplus Hub',
    area: 'Himayatnagar',
    rating: 5,
    comment: 'The chutneys and idlis were spotless. Love that my ₹20 goes toward free meals too.',
    time: 'Today',
  },
];

// --- HELPER COMPONENT: LIVE CAMERA / SIMULATOR MODAL ---
function CameraCaptureModal({ isOpen, onClose, onCapture, title, subtitle, watermarkPrefix, requireExplanation }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streamActive, setStreamActive] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [explanation, setExplanation] = useState('');
  const [gpsCoords] = useState('17.4483° N, 78.3915° E (Hyderabad)');
  const [timestamp] = useState(() => new Date().toLocaleString());

  useEffect(() => {
    let activeStream = null;
    if (isOpen && !capturedImage) {
      setCameraError(false);
      setStreamActive(false);
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices
          .getUserMedia({ video: { facingMode: 'environment' } })
          .then((stream) => {
            activeStream = stream;
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              setStreamActive(true);
            }
          })
          .catch(() => {
            setCameraError(true);
          });
      } else {
        setCameraError(true);
      }
    }
    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isOpen, capturedImage]);

  if (!isOpen) return null;

  const handleCaptureLive = () => {
    if (videoRef.current && streamActive) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      drawWatermark(ctx, canvas.width, canvas.height);
      setCapturedImage(canvas.toDataURL('image/jpeg'));
    } else {
      handleSimulateCapture();
    }
  };

  const handleSimulateCapture = () => {
    const canvas = canvasRef.current;
    canvas.width = 640;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 640, 400);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#065f46');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 640, 400);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.arc(320, 175, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LIVE CAMERA SIMULATOR PROOF', 320, 180);
    ctx.font = '14px sans-serif';
    ctx.fillStyle = '#a7f3d0';
    ctx.fillText('Gallery uploads strictly disabled', 320, 210);
    drawWatermark(ctx, 640, 400);
    setCapturedImage(canvas.toDataURL('image/jpeg'));
  };

  const drawWatermark = (ctx, w, h) => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
    ctx.fillRect(0, h - 68, w, 68);
    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`VERIFIED LIVE • ${watermarkPrefix}`, 16, h - 42);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '12px monospace';
    ctx.fillText(`GPS: ${gpsCoords} | ${new Date().toLocaleTimeString()}`, 16, h - 18);
  };

  const handleSubmit = () => {
    if (requireExplanation && !explanation.trim()) return;
    onCapture({
      image: capturedImage,
      explanation: explanation.trim(),
      gps: gpsCoords,
      timestamp,
    });
    setCapturedImage(null);
    setExplanation('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-stone-200 overflow-hidden">
        <div className="p-5 border-b border-stone-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-stone-900 text-lg flex items-center gap-2">
              <Camera className="w-5 h-5 text-emerald-600" /> {title}
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">{subtitle}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-stone-100 text-stone-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="relative rounded-xl overflow-hidden bg-stone-950 aspect-video flex items-center justify-center">
            {!capturedImage ? (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${streamActive ? 'block' : 'hidden'}`}
                />
                {!streamActive && (
                  <div className="text-center p-6 text-stone-300 space-y-2">
                    <Camera className="w-10 h-10 mx-auto text-emerald-400 opacity-80" />
                    <p className="text-sm font-medium">
                      {cameraError ? 'No webcam detected on this device.' : 'Requesting live camera...'}
                    </p>
                    <p className="text-xs text-stone-400">Use the built-in Live Camera Simulator below for demo testing.</p>
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-black/60 text-emerald-400 text-[11px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE ONLY • NO GALLERY
                </div>
              </>
            ) : (
              <img src={capturedImage} alt="Captured Evidence" className="w-full h-full object-cover" />
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {requireExplanation && (
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Written Explanation (Mandatory)
              </label>
              <textarea
                rows={2}
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Describe why the food is spoiled or unsafe (e.g., sour smell, damaged seal)..."
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          )}

          <div className="flex items-center justify-between text-[11px] text-stone-500 bg-stone-50 px-3 py-2 rounded-lg border border-stone-100">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" /> {gpsCoords}
            </span>
            <span className="font-mono">{watermarkPrefix}</span>
          </div>

          <div className="flex gap-2.5 pt-1">
            {!capturedImage ? (
              <button
                onClick={handleCaptureLive}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition"
              >
                <Camera className="w-4 h-4" /> Capture Live Photo (GPS Stamped)
              </button>
            ) : (
              <>
                <button
                  onClick={() => setCapturedImage(null)}
                  className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-sm font-medium hover:bg-stone-50"
                >
                  Retake
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={requireExplanation && !explanation.trim()}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white font-medium py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition"
                >
                  <CheckCircle2 className="w-4 h-4" /> Submit Verified Evidence
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- MAIN APPLICATION ---
export default function App() {
  const [role, setRole] = useState('customer'); // customer, free_user, restaurant, rider, admin
  const [restaurants, setRestaurants] = useState(INITIAL_RESTAURANTS);
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [rescues, setRescues] = useState(INITIAL_RESCUES);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

  // Customer Wallet & Free User State
  const [walletBalance, setWalletBalance] = useState(431);
  const [mealsRescued, setMealsRescued] = useState(12);
  const [freeMealCreditAvailable, setFreeMealCreditAvailable] = useState(true);

  // Rider State
  const [riderSuspended, setRiderSuspended] = useState(false);

  // Admin Revenue & Impact Pools
  const [platformRevenue, setPlatformRevenue] = useState(1840);
  const [serviceFeePool, setServiceFeePool] = useState(460);
  const [microDonationsPool, setMicroDonationsPool] = useState(3280);
  const [csrPool] = useState(25000);

  // Modals & UI State
  const [toast, setToast] = useState(null);
  const [showTopUpModal, setShowTopUpModal] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('200');
  const [checkoutBag, setCheckoutBag] = useState(null);
  const [donateMeal, setDonateMeal] = useState(true);
  const [otpInputs, setOtpInputs] = useState({});
  const [riderOtpInputs, setRiderOtpInputs] = useState({});
  const [cameraModal, setCameraModal] = useState({ open: false, mode: null, targetId: null });
  const [areaFilter, setAreaFilter] = useState('All');

  // Auth / Login State
  const [currentUser, setCurrentUser] = useState({
    name: 'Aarav Reddy',
    phone: '+91 98480 12345',
    role: 'customer',
  });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginName, setLoginName] = useState('');
  const [loginPhone, setLoginPhone] = useState('');
  const [loginRole, setLoginRole] = useState('customer');

  // Food Taste Feedback / Star Rating State
  const [ratingOrder, setRatingOrder] = useState(null);
  const [selectedStars, setSelectedStars] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbacks, setFeedbacks] = useState(INITIAL_FEEDBACKS);

  // Background Auto-Countdown & 30-Min Conversion Ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setListings((prev) =>
        prev.map((bag) => {
          if (bag.claimed || bag.expiresInMins <= 1) return bag;
          const nextMins = bag.expiresInMins - 1;
          if (!bag.isFreeMeal && nextMins === 30) {
            return { ...bag, isFreeMeal: true, price: 0, expiresInMins: nextMins };
          }
          return { ...bag, expiresInMins: nextMins };
        })
      );
      setRescues((prev) =>
        prev.map((r) =>
          r.status === 'COLLECTED' && r.deadlineMins > 0
            ? { ...r, deadlineMins: r.deadlineMins - 1 }
            : r
        )
      );
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const addLog = (type, msg) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAuditLogs((prev) => [{ id: `log-${Date.now()}`, time, type, msg }, ...prev.slice(0, 14)]);
  };

  // Derived Metrics
  const heldInEscrow = orders
    .filter((o) => o.customerType === 'paid' && o.status === 'WAITING_OTP')
    .reduce((sum, o) => sum + o.amount, 0);

  const visiblePaidBags = listings.filter(
    (b) => !b.isFreeMeal && !b.claimed && (areaFilter === 'All' || b.area === areaFilter)
  );
  const visibleFreeBags = listings.filter((b) => b.isFreeMeal && !b.claimed);

  // --- ACTIONS ---

  const handleTopUp = (amt) => {
    const num = Number(amt);
    if (!num || num <= 0) return;
    setWalletBalance((prev) => prev + num);
    setShowTopUpModal(false);
    addLog('WALLET', `Added ₹${num} to Available Wallet via simulated UPI.`);
    notify(`₹${num} added to your MealMatrix wallet!`);
  };

  const handleConfirmPaidCheckout = () => {
    if (!checkoutBag) return;
    const bagPrice = checkoutBag.price;
    const serviceFee = 5;
    const donation = donateMeal ? 20 : 0;
    const totalDue = bagPrice + serviceFee + donation;
    const walletUsed = Math.min(walletBalance, totalDue);
    const remainingUpi = Math.max(0, totalDue - walletUsed);

    setWalletBalance((prev) => prev - walletUsed);
    setServiceFeePool((prev) => prev + serviceFee);
    if (donation > 0) setMicroDonationsPool((prev) => prev + donation);

    const newOtp = String(Math.floor(1000 + Math.random() * 9000));
    const rest = restaurants.find((r) => r.id === checkoutBag.restaurantId);
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      listingId: checkoutBag.id,
      restaurantId: checkoutBag.restaurantId,
      restaurantName: rest?.name || 'Partner Restaurant',
      title: checkoutBag.title,
      area: checkoutBag.area,
      customerType: 'paid',
      amount: bagPrice,
      serviceFee,
      donation,
      otp: newOtp,
      status: 'WAITING_OTP',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      pickedUpAt: null,
      evidence: null,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setListings((prev) => prev.map((b) => (b.id === checkoutBag.id ? { ...b, claimed: true } : b)));
    addLog(
      'ESCROW',
      `Order ${newOrder.id}: ₹${bagPrice} locked in Escrow (Wallet: ₹${walletUsed}, UPI: ₹${remainingUpi}).`
    );
    notify(`Order confirmed! Pickup OTP: ${newOtp}`);
    setCheckoutBag(null);
  };

  const handleClaimFreeMeal = (bag) => {
    if (!freeMealCreditAvailable) {
      notify('Daily limit reached: 1 free meal per beneficiary per day.', 'error');
      return;
    }
    const newOtp = String(Math.floor(1000 + Math.random() * 9000));
    const rest = restaurants.find((r) => r.id === bag.restaurantId);
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      listingId: bag.id,
      restaurantId: bag.restaurantId,
      restaurantName: rest?.name || 'Partner Restaurant',
      title: bag.title,
      area: bag.area,
      customerType: 'free',
      amount: 0,
      serviceFee: 0,
      donation: 0,
      otp: newOtp,
      status: 'WAITING_OTP',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      pickedUpAt: null,
      evidence: null,
    };

    setFreeMealCreditAvailable(false);
    setOrders((prev) => [newOrder, ...prev]);
    setListings((prev) => prev.map((b) => (b.id === bag.id ? { ...b, claimed: true } : b)));
    addLog('FREE_MEAL', `Verified Free User claimed ₹0 meal ${newOrder.id}. Funded via CSR/Micro-donations.`);
    notify(`Free meal reserved! Your pickup OTP is ${newOtp}.`);
  };

  const handleRejectPreOtp = (order) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: 'CANCELLED_PRE_OTP' } : o))
    );
    if (order.customerType === 'paid') {
      setWalletBalance((prev) => prev + order.amount);
      addLog('REFUND', `Case A: ${order.id} rejected pre-OTP. 100% (₹${order.amount}) refunded from Escrow.`);
      notify(`Order cancelled. ₹${order.amount} refunded to Available Wallet.`);
    } else {
      setFreeMealCreditAvailable(true);
      addLog('REFUND', `Case A: Free order ${order.id} rejected pre-OTP. Daily credit restored.`);
      notify('Order cancelled. Your daily free-meal credit has been restored.');
    }
  };

  const handleVerifyCustomerOtp = (order) => {
    const entered = (otpInputs[order.id] || '').trim();
    if (entered !== order.otp) {
      notify('Incorrect OTP. Please ask the customer for their 4-digit Pickup OTP.', 'error');
      return;
    }
    setOrders((prev) =>
      prev.map((o) =>
        o.id === order.id
          ? {
              ...o,
              status: 'PICKED_UP',
              pickedUpAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            }
          : o
      )
    );
    setMealsRescued((prev) => prev + 1);
    if (order.customerType === 'paid') {
      const commission = Math.round(order.amount * 0.2);
      const payout = order.amount - commission;
      setPlatformRevenue((prev) => prev + commission);
      setRestaurants((prev) =>
        prev.map((r) => (r.id === order.restaurantId ? { ...r, payoutLedger: r.payoutLedger + payout } : r))
      );
      addLog('PAYOUT', `OTP verified for ${order.id}. Released ₹${payout} to restaurant (20% commission: ₹${commission}).`);
      notify(`OTP Verified! ₹${payout} released to payout ledger.`);
    } else {
      addLog('FREE_MEAL', `OTP verified for ${order.id}. Stigma-free pickup completed.`);
      notify('OTP Verified! Pickup completed successfully.');
    }
  };

  const handleEvidenceSubmitted = (evidence) => {
    if (cameraModal.mode === 'SPOILED_AFTER_OTP') {
      const order = orders.find((o) => o.id === cameraModal.targetId);
      if (!order) return;
      setOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, status: 'REPORTED_SPOILED', evidence } : o))
      );
      if (order.customerType === 'paid') {
        setWalletBalance((prev) => prev + order.amount);
        setRestaurants((prev) =>
          prev.map((r) => {
            if (r.id !== order.restaurantId) return r;
            const newStrikes = r.strikes + 1;
            return {
              ...r,
              payoutLedger: Math.max(0, r.payoutLedger - order.amount),
              strikes: newStrikes,
              suspended: newStrikes >= 2,
            };
          })
        );
      } else {
        setFreeMealCreditAvailable(true);
      }
      addLog('STRIKE', `Case B: Post-OTP spoilage reported for ${order.id}. Strike added & refund processed.`);
      notify('Spoilage report submitted with live GPS evidence. Refund issued.');
    } else if (cameraModal.mode === 'NGO_DISTRIBUTION') {
      const rescue = rescues.find((r) => r.id === cameraModal.targetId);
      if (!rescue) return;
      setRescues((prev) =>
        prev.map((r) => (r.id === rescue.id ? { ...r, status: 'VERIFIED', evidence } : r))
      );
      addLog('NGO', `Rescue ${rescue.id} (${rescue.mealsCount} meals) VERIFIED COMPLETE with live GPS photo.`);
      notify(`Distribution verified! ${rescue.mealsCount} meals logged to CSR impact report.`);
    }
  };

  const handleSimulateClosingConversion = () => {
    const candidate = listings.find((b) => !b.isFreeMeal && !b.claimed);
    if (!candidate) {
      notify('No remaining unsold paid bags to convert.', 'error');
      return;
    }
    setListings((prev) =>
      prev.map((b) => (b.id === candidate.id ? { ...b, isFreeMeal: true, price: 0, expiresInMins: 29 } : b))
    );
    addLog('SYSTEM', `30-min pre-closing rule: "${candidate.title}" auto-converted to ₹0 Free Meal.`);
    notify(`"${candidate.title}" is now hidden from customers and live for Verified Free Users!`);
  };

  const handleAcceptRescue = (rescueId) => {
    if (riderSuspended) {
      notify('Your pickup privileges are paused pending Admin review.', 'error');
      return;
    }
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    setRescues((prev) =>
      prev.map((r) =>
        r.id === rescueId
          ? { ...r, status: 'ACCEPTED', riderName: 'Ravi Kumar (Robin Hood Army)', pickupOtp: otp }
          : r
      )
    );
    addLog('NGO', `Rider accepted rescue ${rescueId}. Dedicated NGO Pickup OTP: ${otp}.`);
    notify(`Rescue accepted! Share OTP ${otp} with event/restaurant staff.`);
  };

  const handleVerifyNgoHandover = (rescue) => {
    const entered = (riderOtpInputs[rescue.id] || '').trim();
    if (entered !== rescue.pickupOtp) {
      notify('Incorrect NGO Pickup OTP.', 'error');
      return;
    }
    setRescues((prev) =>
      prev.map((r) =>
        r.id === rescue.id
          ? {
              ...r,
              status: 'COLLECTED',
              collectedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              deadlineMins: 120,
            }
          : r
      )
    );
    addLog('NGO', `Handover confirmed for ${rescue.id}. 2-hour distribution countdown started.`);
    notify('NGO handover verified! 2-hour distribution timer started.');
  };

  const handleSimulateMismatch = (rescueId) => {
    setRescues((prev) =>
      prev.map((r) => (r.id === rescueId ? { ...r, status: 'MISMATCH' } : r))
    );
    setRiderSuspended(true);
    addLog('ALERT', `HIGH PRIORITY: Distribution Mismatch Alert on ${rescueId}. Rider paused.`);
    notify('Mismatch Alert triggered! Rider privileges paused pending Admin review.', 'error');
  };

  const handleAdminReinstateRider = (rescueId) => {
    setRiderSuspended(false);
    setRescues((prev) =>
      prev.map((r) => (r.id === rescueId ? { ...r, status: 'VERIFIED' } : r))
    );
    addLog('ADMIN', `Admin reviewed ${rescueId} and reinstated rider privileges.`);
    notify('Rider reinstated and alert resolved.');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const displayName = loginName.trim() || 'MealMatrix User';
    const displayPhone = loginPhone.trim() || '+91 98480 00000';
    setCurrentUser({ name: displayName, phone: displayPhone, role: loginRole });
    setRole(loginRole);
    setShowLoginModal(false);
    setLoginName('');
    setLoginPhone('');
    addLog('AUTH', `Signed in as ${displayName} (${loginRole.toUpperCase()}).`);
    notify(`Welcome back, ${displayName}!`);
  };

  const handleLogout = () => {
    addLog('AUTH', `User ${currentUser?.name || 'Guest'} signed out.`);
    setCurrentUser(null);
    notify('Signed out. Click Sign In to access your account.');
  };

  const handleSubmitRating = (e) => {
    e.preventDefault();
    if (!ratingOrder) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === ratingOrder.id
          ? {
              ...o,
              rating: selectedStars,
              feedback: feedbackComment.trim(),
            }
          : o
      )
    );
    setRestaurants((prev) =>
      prev.map((r) => {
        if (r.id !== ratingOrder.restaurantId) return r;
        const updatedRating = Number(((r.rating * 4 + selectedStars) / 5).toFixed(1));
        return { ...r, rating: updatedRating };
      })
    );
    setFeedbacks((prev) => [
      {
        id: `fb-${Date.now()}`,
        userName: currentUser?.name || 'Verified Customer',
        restaurantName: ratingOrder.restaurantName,
        area: ratingOrder.area,
        rating: selectedStars,
        comment: feedbackComment.trim() || 'Rated via MealMatrix Pickup Feedback.',
        time: 'Just now',
      },
      ...prev,
    ]);
    addLog(
      'FEEDBACK',
      `${selectedStars}★ taste rating submitted for ${ratingOrder.restaurantName} (${ratingOrder.id}).`
    );
    notify(`Thank you! You rated "${ratingOrder.title}" ${selectedStars}★.`);
    setRatingOrder(null);
    setSelectedStars(5);
    setFeedbackComment('');
  };

  // --- ROLE NAVIGATION CONFIG ---
  const roles = [
    { id: 'customer', label: 'Customer', icon: Utensils },
    { id: 'free_user', label: 'Verified Free User', icon: Leaf },
    { id: 'restaurant', label: 'Restaurant', icon: Building2 },
    { id: 'rider', label: 'NGO Rider', icon: Truck },
    { id: 'admin', label: 'Admin', icon: ShieldCheck },
  ];

  const areas = ['All', 'Madhapur', 'HITEC City', 'Himayatnagar', 'Kukatpally'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#DDD6FE] via-[#C4B5FD] to-[#A78BFA] text-stone-900 font-sans antialiased relative overflow-x-hidden">
      {/* Ambient Background Intelligence Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-violet-500/35 blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 rounded-full bg-purple-500/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-indigo-500/35 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-2.5 animate-fade-in ${
            toast.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-800'
              : 'bg-emerald-950 border-emerald-800 text-emerald-50'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-red-500" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          )}
          {toast.message}
        </div>
      )}

      {/* Top Navigation & Instant Role Switcher */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-stone-200/80">
        <div className="bg-emerald-950 text-emerald-100 text-[11px] py-1.5 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-semibold tracking-wide text-emerald-300">LIVE 3-TRACK PIPELINE:</span>
              <span className="hidden sm:inline text-emerald-100/90">
                Track 1 ({visiblePaidBags.length} Paid) → Track 2 ({visibleFreeBags.length} ₹0 Free) → Track 3 ({rescues.filter((r) => r.status === 'AVAILABLE').length} Bulk NGO)
              </span>
            </div>
            <div className="flex items-center gap-3 text-emerald-200/80 font-mono">
              <span>Auto-Convert: T-30m</span>
              <span className="hidden md:inline">• Geo-Fence: 10km HYD</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3 gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-lg font-bold tracking-tight text-stone-900 leading-none">
                    Meal<span className="text-emerald-600">Matrix</span>
                  </h1>
                  <p className="text-[11px] text-stone-500 font-medium mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-emerald-600" /> Hyderabad Pilot
                  </p>
                </div>
              </div>
              <span className="md:hidden text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                DEMO MODE
              </span>
            </div>

            <nav className="flex items-center gap-1 bg-stone-100/90 p-1 rounded-xl overflow-x-auto no-scrollbar">
              {roles.map((r) => {
                const Icon = r.icon;
                const active = role === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      active
                        ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-stone-200/70'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-emerald-600' : 'text-stone-400'}`} />
                    {r.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              {currentUser ? (
                <div className="flex items-center gap-2 bg-stone-100/90 border border-stone-200/80 pl-3 pr-1.5 py-1 rounded-xl">
                  <div className="text-left leading-tight">
                    <p className="text-[11px] font-bold text-stone-900">{currentUser.name}</p>
                    <p className="text-[10px] text-stone-500">{currentUser.phone}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-[11px] font-semibold text-stone-600 hover:text-red-600 bg-white px-2.5 py-1.5 rounded-lg border border-stone-200 transition"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setLoginRole(role);
                    setShowLoginModal(true);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-sm transition flex items-center gap-1.5"
                >
                  <Users className="w-3.5 h-3.5" /> Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-7">
        {/* Interactive Smart Flow Guide */}
        <section className="bg-white/75 backdrop-blur-md rounded-2xl p-4 border border-stone-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-stone-900">Zero-Waste Auto-Routing Engine</p>
              <p className="text-[11px] text-stone-500">Surplus food flows automatically without workflow conflicts.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <button
              onClick={() => setRole('customer')}
              className={`px-3 py-1.5 rounded-lg border transition flex items-center gap-1.5 ${
                role === 'customer' ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-300'
              }`}
            >
              1. Sell (60–70% Off)
            </button>
            <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
            <button
              onClick={() => setRole('free_user')}
              className={`px-3 py-1.5 rounded-lg border transition flex items-center gap-1.5 ${
                role === 'free_user' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-stone-700 border-stone-200 hover:border-emerald-300'
              }`}
            >
              2. Provide (₹0 Auto)
            </button>
            <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
            <button
              onClick={() => setRole('rider')}
              className={`px-3 py-1.5 rounded-lg border transition flex items-center gap-1.5 ${
                role === 'rider' ? 'bg-amber-500 text-white border-amber-500' : 'bg-white text-stone-700 border-stone-200 hover:border-amber-300'
              }`}
            >
              3. Recover (NGO Bulk)
            </button>
          </div>
        </section>

        {/* ================= ROLE 1: CUSTOMER ================= */}
        {role === 'customer' && (
          <div className="space-y-7">
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Available Wallet
                  </span>
                  <Wallet className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-stone-900">₹{walletBalance}</span>
                  <span className="text-xs text-stone-400">UPI Ready</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => setShowTopUpModal(true)}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-1 transition"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Money
                  </button>
                  <button
                    onClick={() => {
                      setWalletBalance(0);
                      notify('Wallet reset to ₹0 for UPI split-checkout testing.');
                    }}
                    className="bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium py-2 px-3 rounded-xl transition"
                  >
                    Reset to ₹0
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Held in Escrow
                  </span>
                  <Lock className="w-4 h-4 text-amber-500" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-stone-900">₹{heldInEscrow}</span>
                  <span className="text-xs text-amber-600 font-medium">Awaiting OTP</span>
                </div>
                <p className="mt-4 text-xs text-stone-500">
                  Funds are protected and released only after you inspect your food & share your OTP.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Meals Rescued
                  </span>
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-stone-900">{mealsRescued}</span>
                  <span className="text-xs text-emerald-600 font-medium">~{(mealsRescued * 2.1).toFixed(1)} kg CO₂ saved</span>
                </div>
                <p className="mt-4 text-xs text-stone-500">
                  Track 1 Commercial Marketplace • ₹0 free meals are strictly hidden here.
                </p>
              </div>
            </section>

            {/* Active Customer Orders */}
            {orders.filter((o) => o.customerType === 'paid').length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-stone-900">My Orders & Pickup OTP</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {orders
                    .filter((o) => o.customerType === 'paid')
                    .map((order) => (
                      <div
                        key={order.id}
                        className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm space-y-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono font-semibold text-stone-500">{order.id}</span>
                              <span
                                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                                  order.status === 'WAITING_OTP'
                                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                    : order.status === 'PICKED_UP'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-red-50 text-red-700 border border-red-200'
                                }`}
                              >
                                {order.status === 'WAITING_OTP' && 'Waiting for Pickup OTP'}
                                {order.status === 'PICKED_UP' && 'Picked Up (OTP Verified)'}
                                {order.status === 'CANCELLED_PRE_OTP' && 'Cancelled & Refunded'}
                                {order.status === 'REPORTED_SPOILED' && 'Spoilage Reported & Refunded'}
                              </span>
                            </div>
                            <h3 className="font-semibold text-stone-900 mt-1">{order.title}</h3>
                            <p className="text-xs text-stone-500">
                              {order.restaurantName} • {order.area}
                            </p>
                          </div>
                          {order.status === 'WAITING_OTP' && (
                            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-center shrink-0">
                              <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                                Pickup OTP
                              </p>
                              <p className="text-xl font-mono font-bold text-emerald-900 tracking-widest">
                                {order.otp}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-stone-100 text-xs">
                          <span className="text-stone-600 font-medium">
                            Escrow Amount: <strong className="text-stone-900">₹{order.amount}</strong>
                          </span>

                          {order.status === 'WAITING_OTP' && (
                            <button
                              onClick={() => handleRejectPreOtp(order)}
                              className="text-red-600 hover:bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" /> Food Spoiled / Reject at Counter
                            </button>
                          )}

                          {order.status === 'PICKED_UP' && (
                            <div className="flex flex-wrap items-center gap-2">
                              {order.rating ? (
                                <span className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-800 px-2.5 py-1.5 rounded-lg font-semibold">
                                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                                  Rated {order.rating}/5
                                </span>
                              ) : (
                                <button
                                  onClick={() => {
                                    setRatingOrder(order);
                                    setSelectedStars(5);
                                    setFeedbackComment('');
                                  }}
                                  className="text-emerald-700 hover:bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1"
                                >
                                  <Star className="w-3.5 h-3.5 text-amber-500" /> Rate Taste
                                </button>
                              )}
                              <button
                                onClick={() =>
                                  setCameraModal({ open: true, mode: 'SPOILED_AFTER_OTP', targetId: order.id })
                                }
                                className="text-amber-700 hover:bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1"
                              >
                                <Camera className="w-3.5 h-3.5" /> Report Spoiled Food (60m Window)
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </section>
            )}

            {/* Track 1 Marketplace */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-stone-900">Surprise Bags Near You</h2>
                  <p className="text-xs text-stone-500">Fresh same-day surplus at 60–70% off • Self-pickup only</p>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {areas.map((a) => (
                    <button
                      key={a}
                      onClick={() => setAreaFilter(a)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition ${
                        areaFilter === a
                          ? 'bg-stone-900 text-white'
                          : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visiblePaidBags.map((bag) => {
                  const rest = restaurants.find((r) => r.id === bag.restaurantId);
                  const discount = Math.round(((bag.originalPrice - bag.price) / bag.originalPrice) * 100);
                  return (
                    <div
                      key={bag.id}
                      className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                            {discount}% OFF
                          </span>
                          <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {bag.expiresInMins}m left
                          </span>
                        </div>
                        <h3 className="font-bold text-stone-900 text-base">{bag.title}</h3>
                        <p className="text-xs text-stone-500 mt-1 line-clamp-2">{bag.description}</p>
                        <div className="mt-3 flex items-center gap-1.5 text-xs text-stone-600">
                          <Building2 className="w-3.5 h-3.5 text-stone-400" />
                          <span>{rest?.name}</span> • <span className="text-stone-400">{bag.area}</span>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-1">
                          Cooked at {bag.cookedAt} • FSSAI Verified • {bag.mealsCount} meals
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
                        <div>
                          <span className="text-xs text-stone-400 line-through">₹{bag.originalPrice}</span>
                          <span className="text-xl font-bold text-stone-900 ml-1.5">₹{bag.price}</span>
                        </div>
                        <button
                          onClick={() => setCheckoutBag(bag)}
                          className="bg-stone-900 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition flex items-center gap-1"
                        >
                          Reserve <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* User Taste Feedback & Reviews */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-stone-900">Community Taste Feedback</h2>
                  <p className="text-xs text-stone-500">Recent star ratings & reviews from verified Hyderabad pickups</p>
                </div>
                <span className="text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  {feedbacks.length} Reviews
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {feedbacks.map((fb) => (
                  <div
                    key={fb.id}
                    className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-sm flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3.5 h-3.5 ${
                                star <= fb.rating
                                  ? 'fill-amber-400 text-amber-500'
                                  : 'text-stone-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] text-stone-400">{fb.time}</span>
                      </div>
                      <p className="text-xs text-stone-700 leading-relaxed">"{fb.comment}"</p>
                    </div>
                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-stone-900">{fb.userName}</span>
                      <span className="text-stone-500">{fb.restaurantName} • {fb.area}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================= ROLE 2: VERIFIED FREE USER ================= */}
        {role === 'free_user' && (
          <div className="space-y-6">
            <div className="bg-emerald-950 text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-emerald-800/80 text-emerald-200 px-3 py-1 rounded-full mb-2">
                  <QrCode className="w-3.5 h-3.5" /> Laminated QR Card Verified • Track 2
                </div>
                <h2 className="text-2xl font-bold">Stigma-Free ₹0 Meal Access</h2>
                <p className="text-sm text-emerald-200/90 mt-1">
                  Auto-converted unsold meals funded by CSR pools & ₹20 micro-donations.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur border border-white/15 rounded-xl p-4 text-center shrink-0">
                <p className="text-xs text-emerald-200 uppercase tracking-wider font-semibold">Daily Credit</p>
                <p className="text-xl font-bold mt-0.5">
                  {freeMealCreditAvailable ? '1 / 1 Available' : '0 / 1 Used Today'}
                </p>
              </div>
            </div>

            {orders.filter((o) => o.customerType === 'free').length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {orders
                  .filter((o) => o.customerType === 'free')
                  .map((order) => (
                    <div key={order.id} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-xs font-mono text-stone-500">{order.id}</span>
                          <h3 className="font-bold text-stone-900">{order.title}</h3>
                          <p className="text-xs text-stone-500">{order.restaurantName} • {order.area}</p>
                        </div>
                        {order.status === 'WAITING_OTP' && (
                          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-center">
                            <p className="text-[10px] font-semibold uppercase text-emerald-700">Pickup OTP</p>
                            <p className="text-xl font-mono font-bold text-emerald-900 tracking-widest">{order.otp}</p>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                        <span className="text-xs font-semibold text-emerald-700">
                          {order.status === 'WAITING_OTP' ? 'Ready for pickup' : order.status}
                        </span>
                        {order.status === 'WAITING_OTP' && (
                          <button
                            onClick={() => handleRejectPreOtp(order)}
                            className="text-xs text-red-600 font-semibold hover:underline"
                          >
                            Cancel & Restore Credit
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleFreeBags.map((bag) => {
                const rest = restaurants.find((r) => r.id === bag.restaurantId);
                return (
                  <div key={bag.id} className="bg-white rounded-2xl p-5 border border-emerald-200/80 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                          ₹0 • Verified Only
                        </span>
                        <span className="text-xs font-medium text-amber-700 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {bag.expiresInMins}m to close
                        </span>
                      </div>
                      <h3 className="font-bold text-stone-900">{bag.title}</h3>
                      <p className="text-xs text-stone-500 mt-1">{bag.description}</p>
                      <p className="text-xs text-stone-600 mt-3">{rest?.name} • {bag.area}</p>
                    </div>
                    <button
                      onClick={() => handleClaimFreeMeal(bag)}
                      disabled={!freeMealCreditAvailable}
                      className="mt-5 w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white font-semibold py-2.5 rounded-xl text-xs transition"
                    >
                      {freeMealCreditAvailable ? 'Claim ₹0 Meal (Instant OTP)' : 'Daily Limit Reached'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= ROLE 3: RESTAURANT ================= */}
        {role === 'restaurant' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
              <div>
                <h2 className="text-xl font-bold text-stone-900">Restaurant Partner Counter</h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Karachi Bakery Express • Payout Ledger: <strong className="text-emerald-700">₹{restaurants[0].payoutLedger}</strong> • Spoilage Strikes: <strong>{restaurants[0].strikes}/2</strong>
                </p>
              </div>
              <button
                onClick={handleSimulateClosingConversion}
                className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 transition shrink-0"
              >
                <Clock className="w-4 h-4" /> Simulate 30m Before Closing (Auto-Convert)
              </button>
            </div>

            <section className="space-y-3">
              <h3 className="text-base font-bold text-stone-900">Active Customer Pickups (Paid & Free Unified)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {orders
                  .filter((o) => o.status === 'WAITING_OTP')
                  .map((order) => (
                    <div key={order.id} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-xs font-mono text-stone-500">{order.id}</span>
                          <h4 className="font-bold text-stone-900">{order.title}</h4>
                          <p className="text-[11px] text-stone-500 mt-0.5">
                            Stigma-free counter: paid vs. free status is hidden from staff.
                          </p>
                        </div>
                        <span className="text-[10px] font-mono bg-stone-100 text-stone-500 px-2 py-1 rounded">
                          Demo OTP: {order.otp}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={4}
                          placeholder="Enter 4-Digit OTP"
                          value={otpInputs[order.id] || ''}
                          onChange={(e) => setOtpInputs({ ...otpInputs, [order.id]: e.target.value })}
                          className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <button
                          onClick={() => handleVerifyCustomerOtp(order)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                        >
                          Verify & Release
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-bold text-stone-900">NGO Night Rider Handover (Track 3)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rescues
                  .filter((r) => r.status === 'ACCEPTED')
                  .map((rescue) => (
                    <div key={rescue.id} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm space-y-3">
                      <div className="flex justify-between">
                        <div>
                          <span className="text-xs font-mono text-stone-500">{rescue.id}</span>
                          <h4 className="font-bold text-stone-900">{rescue.sourceName}</h4>
                          <p className="text-xs text-stone-500">{rescue.mealsCount} meals • {rescue.riderName}</p>
                        </div>
                        <span className="text-[10px] font-mono bg-amber-50 text-amber-700 px-2 py-1 rounded h-fit">
                          OTP: {rescue.pickupOtp}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={4}
                          placeholder="NGO Pickup OTP"
                          value={riderOtpInputs[rescue.id] || ''}
                          onChange={(e) => setRiderOtpInputs({ ...riderOtpInputs, [rescue.id]: e.target.value })}
                          className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <button
                          onClick={() => handleVerifyNgoHandover(rescue)}
                          className="bg-stone-900 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition"
                        >
                          Confirm Handover
                        </button>
                      </div>
                    </div>
                  ))}
                {rescues.filter((r) => r.status === 'ACCEPTED').length === 0 && (
                  <p className="text-xs text-stone-500 bg-white p-4 rounded-xl border border-dashed border-stone-200">
                    No NGO riders currently waiting for handover. Switch to <strong>NGO Rider</strong> and accept a bulk rescue to test.
                  </p>
                )}
              </div>
            </section>
          </div>
        )}

        {/* ================= ROLE 4: NGO NIGHT RIDER ================= */}
        {role === 'rider' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
              <div>
                <h2 className="text-xl font-bold text-stone-900">NGO Night Rider Dispatch</h2>
                <p className="text-xs text-stone-500">
                  Strictly isolated Track 3 view • Only bulk donations (50–500+ meals) & post-closing sweeps.
                </p>
              </div>
              <span
                className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                  riderSuspended
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                {riderSuspended ? 'Paused Pending Admin Review' : 'Active • Within 10km Geo-Fence'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {rescues.map((rescue) => (
                <div key={rescue.id} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-stone-500">{rescue.id}</span>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            rescue.status === 'AVAILABLE'
                              ? 'bg-amber-50 text-amber-700'
                              : rescue.status === 'VERIFIED'
                              ? 'bg-emerald-50 text-emerald-700'
                              : rescue.status === 'MISMATCH'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-blue-50 text-blue-700'
                          }`}
                        >
                          {rescue.status}
                        </span>
                      </div>
                      <h3 className="font-bold text-stone-900 mt-1">{rescue.sourceName}</h3>
                      <p className="text-xs text-stone-500">
                        {rescue.area} • {rescue.distanceKm} km away • {rescue.mealsCount} meals ({rescue.vehicleReq})
                      </p>
                    </div>
                    {rescue.status === 'ACCEPTED' && (
                      <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-center">
                        <p className="text-[10px] font-semibold text-amber-700 uppercase">NGO OTP</p>
                        <p className="text-lg font-mono font-bold text-amber-900">{rescue.pickupOtp}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t border-stone-100">
                    {rescue.status === 'AVAILABLE' && (
                      <button
                        onClick={() => handleAcceptRescue(rescue.id)}
                        disabled={riderSuspended}
                        className="flex-1 bg-stone-900 hover:bg-emerald-600 disabled:bg-stone-300 text-white text-xs font-semibold py-2.5 px-4 rounded-xl transition"
                      >
                        Accept Rescue
                      </button>
                    )}

                    {rescue.status === 'COLLECTED' && (
                      <>
                        <button
                          onClick={() =>
                            setCameraModal({ open: true, mode: 'NGO_DISTRIBUTION', targetId: rescue.id })
                          }
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition"
                        >
                          <Camera className="w-4 h-4" /> Confirm Distribution ({rescue.deadlineMins}m left)
                        </button>
                        <button
                          onClick={() => handleSimulateMismatch(rescue.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold py-2.5 px-3 rounded-xl transition"
                        >
                          Simulate Mismatch
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ROLE 5: ADMIN ================= */}
        {role === 'admin' && (
          <div className="space-y-6">
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <p className="text-xs font-semibold text-stone-500 uppercase">20% Commission</p>
                <p className="text-2xl font-bold text-stone-900 mt-2">₹{platformRevenue}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <p className="text-xs font-semibold text-stone-500 uppercase">₹5 Service Fees</p>
                <p className="text-2xl font-bold text-stone-900 mt-2">₹{serviceFeePool}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <p className="text-xs font-semibold text-stone-500 uppercase">₹20 Micro-Donations</p>
                <p className="text-2xl font-bold text-emerald-700 mt-2">₹{microDonationsPool}</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
                <p className="text-xs font-semibold text-stone-500 uppercase">CSR Sponsorship Pool</p>
                <p className="text-2xl font-bold text-emerald-700 mt-2">₹{csrPool}</p>
              </div>
            </section>

            {rescues.filter((r) => r.status === 'MISMATCH').length > 0 && (
              <section className="bg-red-50 border border-red-200 rounded-2xl p-5 space-y-3">
                <h3 className="font-bold text-red-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> High-Priority Distribution Mismatch Alerts
                </h3>
                {rescues
                  .filter((r) => r.status === 'MISMATCH')
                  .map((r) => (
                    <div key={r.id} className="bg-white p-4 rounded-xl border border-red-200 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-stone-900">{r.id} — {r.sourceName}</p>
                        <p className="text-xs text-stone-500">Rider paused due to GPS mismatch or 2-hour timeout.</p>
                      </div>
                      <button
                        onClick={() => handleAdminReinstateRider(r.id)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition"
                      >
                        Resolve & Reinstate
                      </button>
                    </div>
                  ))}
              </section>
            )}

            <section className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5 space-y-3">
              <h3 className="font-bold text-stone-900">Platform Audit Trail</h3>
              <div className="divide-y divide-stone-100">
                {auditLogs.map((log) => (
                  <div key={log.id} className="py-2.5 flex items-start gap-3 text-xs">
                    <span className="font-mono text-stone-400">{log.time}</span>
                    <span className="font-semibold px-2 py-0.5 rounded bg-stone-100 text-stone-600 text-[10px]">
                      {log.type}
                    </span>
                    <span className="text-stone-700">{log.msg}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* ================= MODALS ================= */}

      {showTopUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-stone-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-stone-900">Add Money via UPI</h3>
              <button onClick={() => setShowTopUpModal(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['100', '200', '500'].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setTopUpAmount(amt)}
                  className={`py-2 rounded-xl text-sm font-semibold border transition ${
                    topUpAmount === amt
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                      : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  ₹{amt}
                </button>
              ))}
            </div>
            <input
              type="number"
              value={topUpAmount}
              onChange={(e) => setTopUpAmount(e.target.value)}
              placeholder="Custom amount"
              className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              onClick={() => handleTopUp(topUpAmount)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition"
            >
              Simulate GPay / PhonePe Top-Up
            </button>
          </div>
        </div>
      )}

      {checkoutBag && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-stone-900 text-lg">Confirm & Lock in Escrow</h3>
                <p className="text-xs text-stone-500">{checkoutBag.title}</p>
              </div>
              <button onClick={() => setCheckoutBag(null)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-stone-50 rounded-xl p-4 space-y-2 text-sm border border-stone-100">
              <div className="flex justify-between text-stone-600">
                <span>Surprise Bag</span>
                <span className="font-medium text-stone-900">₹{checkoutBag.price}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Service Fee</span>
                <span className="font-medium text-stone-900">₹5</span>
              </div>
              <label className="flex items-center justify-between pt-2 border-t border-stone-200 cursor-pointer">
                <span className="flex items-center gap-2 text-emerald-700 font-medium text-xs">
                  <input
                    type="checkbox"
                    checked={donateMeal}
                    onChange={(e) => setDonateMeal(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  Add ₹20 to Sponsor a Meal
                </span>
                <span className="text-xs font-semibold text-emerald-700">{donateMeal ? '₹20' : '₹0'}</span>
              </label>
            </div>

            {(() => {
              const total = checkoutBag.price + 5 + (donateMeal ? 20 : 0);
              const walletUsed = Math.min(walletBalance, total);
              const upiNeeded = Math.max(0, total - walletUsed);
              return (
                <>
                  <div className="space-y-1.5 text-xs bg-emerald-50/70 border border-emerald-100 rounded-xl p-3">
                    <div className="flex justify-between">
                      <span className="text-stone-600">Wallet Used:</span>
                      <span className="font-semibold text-stone-900">₹{walletUsed}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-600">Pay Remaining via UPI:</span>
                      <span className="font-bold text-emerald-700">₹{upiNeeded}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleConfirmPaidCheckout}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl text-sm transition"
                  >
                    {upiNeeded > 0
                      ? `Pay ₹${upiNeeded} via UPI & Lock in Escrow`
                      : `Use ₹${walletUsed} Wallet & Lock in Escrow`}
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      )}

      <CameraCaptureModal
        isOpen={cameraModal.open}
        onClose={() => setCameraModal({ open: false, mode: null, targetId: null })}
        onCapture={handleEvidenceSubmitted}
        title={
          cameraModal.mode === 'NGO_DISTRIBUTION'
            ? 'Live Distribution Proof'
            : 'Report Spoiled Food (Case B)'
        }
        subtitle="Gallery uploads are strictly disabled. GPS & timestamp are watermarked automatically."
        watermarkPrefix={cameraModal.targetId || 'MEALMATRIX'}
        requireExplanation={cameraModal.mode === 'SPOILED_AFTER_OTP'}
      />

      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-stone-900 text-lg flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-emerald-600" /> Sign in to MealMatrix
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Access your wallet, pickup OTPs, or partner dashboard.
                </p>
              </div>
              <button onClick={() => setShowLoginModal(false)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  placeholder="e.g., Priya Sharma"
                  className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Mobile Number (for OTP)</label>
                <input
                  type="tel"
                  required
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  placeholder="+91 98480 12345"
                  className="w-full rounded-xl border border-stone-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">Account Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {roles.map((r) => (
                    <button
                      type="button"
                      key={r.id}
                      onClick={() => setLoginRole(r.id)}
                      className={`py-2 px-2.5 rounded-xl text-xs font-semibold border transition ${
                        loginRole === r.id
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                          : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition"
              >
                Continue with Demo OTP Login
              </button>
            </form>
          </div>
        </div>
      )}

      {ratingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-stone-900 text-lg flex items-center gap-2">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-500" /> Rate Food Taste
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  {ratingOrder.title} • {ratingOrder.restaurantName}
                </p>
              </div>
              <button onClick={() => setRatingOrder(null)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitRating} className="space-y-4">
              <div className="flex flex-col items-center gap-2 bg-stone-50 rounded-xl p-4 border border-stone-100">
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setSelectedStars(star)}
                      className="p-1 transition-transform hover:scale-110 focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          star <= selectedStars
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-stone-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-xs font-semibold text-stone-700">
                  {selectedStars === 5 && 'Delicious! Fresh & worth it'}
                  {selectedStars === 4 && 'Very Good taste'}
                  {selectedStars === 3 && 'Average / Okay'}
                  {selectedStars === 2 && 'Below expectations'}
                  {selectedStars === 1 && 'Poor taste'}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Quick Feedback (Optional)
                </label>
                <textarea
                  rows={3}
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  placeholder="Share how the food tasted, freshness, or packaging..."
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRatingOrder(null)}
                  className="px-4 py-2.5 rounded-xl border border-stone-200 text-stone-700 text-sm font-medium hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition"
                >
                  Submit {selectedStars}★ Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}