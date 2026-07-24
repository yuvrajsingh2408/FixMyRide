import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaAward, FaWallet, FaUserPlus, FaTag, FaCheckCircle, FaExchangeAlt } from 'react-icons/fa';

const LoyaltyHub = () => {
  const [loyalty, setLoyalty] = useState({
    membershipTier: 'Silver',
    rewardPoints: 0,
    walletBalance: 0,
    referralCode: '',
    walletHistory: []
  });
  
  const [pointsToRedeem, setPointsToRedeem] = useState(100);
  const [referralCodeInput, setReferralCodeInput] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchLoyalty = async () => {
    try {
      const res = await axios.get('/api/v1/loyalty/profile');
      setLoyalty(res.data.data);
    } catch (err) {
      console.error('Failed to load loyalty details', err);
    }
  };

  useEffect(() => {
    fetchLoyalty();
  }, []);

  const handleRedeemPoints = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await axios.post('/api/v1/loyalty/redeem', { points: parseInt(pointsToRedeem) });
      setSuccess(`Successfully redeemed ${pointsToRedeem} points for $${Math.round((pointsToRedeem/100)*10)} wallet credit!`);
      fetchLoyalty();
    } catch (err) {
      setError(err.response?.data?.message || 'Redemption failed');
    }
  };

  const handleSubmitReferral = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.post('/api/v1/loyalty/referral', { code: referralCodeInput });
      setSuccess('Referral code applied! $10 credit has been added to your wallet.');
      setReferralCodeInput('');
      fetchLoyalty();
    } catch (err) {
      setError(err.response?.data?.message || 'Referral processing failed');
    }
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-secondary-800 tracking-tight flex items-center gap-3">
          <FaAward className="text-orange-500" />
          <span>Loyalty & Rewards Program</span>
        </h1>
        <p className="text-sm font-medium text-secondary-500 mt-1.5">
          Track membership privileges, redeem reward points, apply promo coupons, and share your referral link to earn wallet credits.
        </p>
      </div>

      {error && <div className="text-xs font-bold text-red-600 bg-red-50 p-3 rounded-xl max-w-md">{error}</div>}
      {success && <div className="text-xs font-bold text-emerald-600 bg-emerald-50 p-3 rounded-xl max-w-md">{success}</div>}

      {/* Grid of major cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Tier privileges card */}
        <div className="bg-gradient-to-br from-secondary-800 to-secondary-900 border border-secondary-700 p-6 rounded-2xl shadow-sm text-white relative overflow-hidden flex flex-col justify-between h-56">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Membership Level</p>
              <h2 className="text-4xl font-black text-orange-400 tracking-tight mt-1">{loyalty.membershipTier} Tier</h2>
            </div>
            <FaAward size={36} className="text-orange-400 animate-bounce" />
          </div>
          <div>
            <p className="text-xs font-semibold text-secondary-300">
              {loyalty.membershipTier === 'Silver' && 'Earns standard 1x points multiplier on all towing services.'}
              {loyalty.membershipTier === 'Gold' && 'Provides 1.25x points multiplier + priority dispatch queues.'}
              {loyalty.membershipTier === 'Platinum' && 'Enjoy 1.5x points multiplier, free priority flat-tyre assistance, and direct chat dispatchers.'}
            </p>
            <div className="mt-4 text-[10px] uppercase font-bold tracking-widest text-orange-400">
              FixMyRide Member Club
            </div>
          </div>
        </div>

        {/* Reward points balance & Redemption */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs flex flex-col justify-between h-56">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Loyalty Points</p>
              <h3 className="text-4xl font-black text-secondary-800 mt-1">{loyalty.rewardPoints}</h3>
            </div>
            <div className="p-3 bg-orange-50 text-orange-500 rounded-xl">
              <FaAward size={20} />
            </div>
          </div>
          
          <form onSubmit={handleRedeemPoints} className="space-y-2 mt-4">
            <label className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Redeem Points (Min 100)</label>
            <div className="flex gap-2">
              <input type="number" min="100" step="100" value={pointsToRedeem} onChange={e => setPointsToRedeem(e.target.value)} required className="w-24 px-3 py-1.5 text-xs bg-secondary-50 border border-secondary-200 rounded-lg focus:border-orange-500 focus:outline-none" />
              <button type="submit" className="flex-1 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer">
                Convert to Wallet
              </button>
            </div>
            <p className="text-[9px] font-semibold text-secondary-400">100 points = $10 wallet credit</p>
          </form>
        </div>

        {/* Reloadable Wallet */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs flex flex-col justify-between h-56">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-secondary-400 uppercase tracking-wider">Wallet Balance</p>
              <h3 className="text-4xl font-black text-secondary-800 mt-1">${loyalty.walletBalance.toFixed(2)}</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-500 rounded-xl">
              <FaWallet size={20} />
            </div>
          </div>
          <div>
            <p className="text-xs text-secondary-400 font-medium">Use wallet credits to instantly pay for roadside rescue requests.</p>
            <div className="mt-4 flex gap-2">
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">Instant Payout Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Referrals & Coupons Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Referral Program */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaUserPlus className="text-orange-500" />
              <span>Share & Earn Credits</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-1">Get $10 added to your wallet balance for every referred friend who signs up.</p>
          </div>

          <div className="bg-secondary-50 border border-secondary-200/50 p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-secondary-400 uppercase tracking-wider">Your Referral Code</p>
              <h4 className="text-lg font-black text-secondary-800 mt-1 tracking-widest">{loyalty.referralCode}</h4>
            </div>
            <button onClick={() => {
              navigator.clipboard.writeText(loyalty.referralCode);
              alert('Referral code copied to clipboard!');
            }} className="px-3 py-1.5 bg-secondary-200 hover:bg-secondary-300 text-secondary-700 text-xs font-bold rounded-lg transition-colors cursor-pointer">
              Copy Code
            </button>
          </div>

          <form onSubmit={handleSubmitReferral} className="space-y-2">
            <label className="text-xs font-bold text-secondary-500">Apply a Friend's Referral Code</label>
            <div className="flex gap-2">
              <input type="text" value={referralCodeInput} onChange={e => setReferralCodeInput(e.target.value)} placeholder="e.g. FMR-12345" className="flex-1 px-3 py-2 text-sm bg-secondary-50 border border-secondary-200 rounded-xl focus:border-orange-500 focus:outline-none" />
              <button type="submit" className="px-4 bg-secondary-800 hover:bg-secondary-900 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer">
                Apply Code
              </button>
            </div>
          </form>
        </div>

        {/* Coupons List */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaTag className="text-orange-500" />
              <span>Active Promotions & Coupons</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-1">Promo discounts currently available for bookings</p>
          </div>

          <div className="space-y-3">
            <div className="border border-dashed border-orange-300 p-4 rounded-xl flex items-center justify-between bg-orange-50/20">
              <div>
                <span className="font-bold text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded text-xs">WELCOME10</span>
                <h4 className="text-sm font-black text-secondary-800 mt-2">10% discount on initial bookings</h4>
                <p className="text-[10px] text-secondary-400 mt-0.5">Expires: End of current month</p>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Active</span>
            </div>

            <div className="border border-dashed border-secondary-200 p-4 rounded-xl flex items-center justify-between text-secondary-400">
              <div>
                <span className="font-bold bg-secondary-100 px-2.5 py-0.5 rounded text-xs uppercase text-secondary-500">SAVER15</span>
                <h4 className="text-sm font-bold text-secondary-500 mt-2">Flat $15 discount for Gold/Platinum tiers</h4>
                <p className="text-[10px] text-secondary-400 mt-0.5">Expires: Dec 31, 2026</p>
              </div>
              <span className="text-xs font-bold bg-secondary-100 px-2 py-0.5 rounded">Locked</span>
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Ledger history */}
      <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-6">
        <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
          <FaExchangeAlt className="text-orange-500" />
          <span>Wallet Transaction Ledger</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-secondary-100 text-secondary-400 font-bold uppercase tracking-wider">
                <th className="pb-3 pl-2">Type</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Description</th>
                <th className="pb-3 text-right pr-2">Transaction Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {(!loyalty?.walletHistory || loyalty.walletHistory.length === 0) ? (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-secondary-400 font-semibold">
                    No transactions recorded yet.
                  </td>
                </tr>
              ) : (
                (loyalty?.walletHistory || []).map((t, idx) => (
                  <tr key={idx} className="border-b border-secondary-50 hover:bg-secondary-50/50 transition-colors">
                    <td className="py-4 pl-2">
                      <span className={`px-2.5 py-0.5 rounded font-bold ${t.transactionType === 'Credit' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                        {t.transactionType}
                      </span>
                    </td>
                    <td className="py-4 font-black text-secondary-800">
                      {t.transactionType === 'Credit' ? '+' : '-'}${t.amount.toFixed(2)}
                    </td>
                    <td className="py-4 text-secondary-500 font-medium">{t.description}</td>
                    <td className="py-4 text-right pr-2 text-secondary-400 font-semibold">
                      {new Date(t.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyHub;
