import React, { useState } from 'react';
import { FaPrint, FaDownload, FaCheckCircle, FaCarCrash, FaRegCalendarAlt, FaFileInvoiceDollar } from 'react-icons/fa';
import Button from '../Button';

/**
 * Reusable Invoice Module shared across dashboards
 */
const InvoiceModule = ({ invoice }) => {
  const [downloading, setDownloading] = useState(false);

  if (!invoice) return null;

  const {
    bookingId = 'FMR-990812',
    date = '2026-06-28',
    customerName = 'John Doe',
    customerEmail = 'john.doe@gmail.com',
    mechanicName = 'Robert Miller (Miller Towing)',
    vehicleName = 'Tesla Model Y (XY-9988-CA)',
    serviceType = 'Flat Tyre Replacement',
    baseFee = 120.00,
    partsFee = 45.00,
    taxRate = 0.08, // 8%
    status = 'Paid'
  } = invoice;

  // Invoice calculations
  const subtotal = baseFee + partsFee;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert(`Mock PDF download initiated for Invoice ${bookingId}. PDF generated and saved successfully.`);
    }, 1500);
  };

  return (
    <div className="bg-white border border-secondary-200/60 rounded-3xl overflow-hidden shadow-lg max-w-xl mx-auto flex flex-col justify-between">
      
      {/* Brand Header */}
      <div className="p-6 bg-secondary-900 text-white flex justify-between items-center">
        <div className="flex items-center gap-2 font-display text-base font-black tracking-tight">
          <span className="p-1 bg-primary-500 text-neutral-dark rounded">
            <FaCarCrash size={14} />
          </span>
          <span>Fix<span className="text-primary-500">My</span>Ride Invoice</span>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            {status}
          </span>
        </div>
      </div>

      {/* Invoice Details Body */}
      <div className="p-6 space-y-6 text-left">
        
        {/* Date & Booking Meta info */}
        <div className="flex justify-between items-start gap-4 pb-4 border-b border-secondary-100">
          <div>
            <p className="text-[10px] text-secondary-400 font-bold uppercase tracking-wider font-display">Invoice Issued To</p>
            <h4 className="text-sm font-bold text-secondary-800 mt-1 leading-tight">{customerName}</h4>
            <p className="text-[10px] text-secondary-400 font-semibold">{customerEmail}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-secondary-400 font-bold uppercase tracking-wider font-display">Invoice Details</p>
            <p className="text-xs text-secondary-800 font-extrabold mt-1">ID: {bookingId}</p>
            <p className="text-[10px] text-secondary-400 font-semibold mt-0.5 flex items-center gap-1 justify-end">
              <FaRegCalendarAlt size={10} /> {date}
            </p>
          </div>
        </div>

        {/* Vehicle & Responder Metadata details */}
        <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-secondary-500">
          <div>
            <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Covered Vehicle</p>
            <p className="text-secondary-800 font-bold mt-1 truncate">{vehicleName}</p>
          </div>
          <div>
            <p className="text-[10px] text-secondary-400 uppercase tracking-widest font-display">Assigned Mechanic</p>
            <p className="text-secondary-800 font-bold mt-1 truncate">{mechanicName}</p>
          </div>
        </div>

        {/* Invoice Items Table */}
        <div className="space-y-2 pt-2">
          <h5 className="text-[10px] text-secondary-400 font-bold uppercase tracking-wider font-display">Billing Breakdowns</h5>
          <div className="border border-secondary-200/60 rounded-xl overflow-hidden divide-y divide-secondary-100">
            {/* Header */}
            <div className="bg-secondary-50 px-4 py-2 flex justify-between text-[10px] font-bold text-secondary-400 uppercase">
              <span>Service description</span>
              <span>Total</span>
            </div>
            {/* Base item */}
            <div className="px-4 py-3 flex justify-between text-xs font-semibold text-secondary-600">
              <div>
                <p className="font-bold text-secondary-800">{serviceType}</p>
                <p className="text-[10px] text-secondary-400 mt-0.5">Emergency callout and labor service</p>
              </div>
              <span className="font-bold text-secondary-800">${baseFee.toFixed(2)}</span>
            </div>
            {/* Parts item if greater than 0 */}
            {partsFee > 0 && (
              <div className="px-4 py-3 flex justify-between text-xs font-semibold text-secondary-600">
                <div>
                  <p className="font-bold text-secondary-800">Parts & Consumables</p>
                  <p className="text-[10px] text-secondary-400 mt-0.5">Tyres, plug tools, fluids</p>
                </div>
                <span className="font-bold text-secondary-800">${partsFee.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Cost summary table */}
        <div className="w-full max-w-[240px] ml-auto space-y-2 text-xs font-semibold text-secondary-500 pt-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="text-secondary-800 font-bold">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Taxes ({(taxRate * 100).toFixed(0)}%)</span>
            <span className="text-secondary-800 font-bold">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t border-secondary-200 pt-2 font-display text-sm">
            <span className="font-black text-secondary-800">Total Billed</span>
            <span className="font-black text-primary-500">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Invoice Actions */}
      <div className="px-6 py-4 bg-secondary-50 border-t border-secondary-100 flex gap-3 justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrint}
          icon={FaPrint}
          className="text-xs bg-white text-secondary-600 hover:text-secondary-800"
        >
          Print Receipt
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={handleDownloadPDF}
          isLoading={downloading}
          icon={FaDownload}
          className="text-xs font-bold"
        >
          Download PDF
        </Button>
      </div>
    </div>
  );
};

export default InvoiceModule;
