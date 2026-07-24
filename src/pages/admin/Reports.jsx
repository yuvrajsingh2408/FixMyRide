import React, { useState } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { FaFilePdf, FaFileExcel, FaDownload, FaChartBar, FaTable } from 'react-icons/fa';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('revenue');
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingExcel, setExportingExcel] = useState(false);

  const reportsList = [
    { value: 'revenue', label: 'Financial Revenue Report', desc: 'Earnings breakdowns, taxes, payouts' },
    { value: 'mechanics', label: 'Specialist Performance Report', desc: 'Ratings, completed rescues count, ETA SLAs' },
    { value: 'users', label: 'Customer Signups Growth', desc: 'Signups trends, memberships, garage count' },
    { value: 'services', label: 'Assistance Allocation Breakdown', desc: 'Towing, battery jumps, flat tyres metrics' },
    { value: 'complaints', label: 'Client Complaint Disputes', desc: 'SLA delay breaches, resolution timelines' }
  ];

  const handleExportPDF = () => {
    setExportingPdf(true);
    setTimeout(() => {
      setExportingPdf(false);
      alert(`Mock PDF exporter: PDF document generated for "${selectedReport}" report. Document saved in local downloads.`);
    }, 1500);
  };

  const handleExportExcel = () => {
    setExportingExcel(true);
    setTimeout(() => {
      setExportingExcel(false);
      alert(`Mock Excel exporter: CSV spreadsheet generated for "${selectedReport}" report. Spreadsheet saved successfully.`);
    }, 1500);
  };

  const renderReportPreview = () => {
    switch (selectedReport) {
      case 'mechanics':
        return (
          <div className="space-y-3.5">
            <div className="flex justify-between items-center pb-2.5 border-b border-secondary-100">
              <h4 className="font-display font-black text-secondary-800 text-xs">Specialist Performance Preview</h4>
              <span className="text-[10px] text-secondary-400 font-bold">4 active rows</span>
            </div>
            <div className="text-xs font-semibold text-secondary-500 divide-y divide-secondary-50">
              <div className="py-2.5 flex justify-between">
                <span>Mike Kowalski</span>
                <span className="text-secondary-800 font-bold">45 jobs completed, 4.9★, average ETA 12 mins</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Robert Miller</span>
                <span className="text-secondary-800 font-bold">32 jobs completed, 4.8★, average ETA 15 mins</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Jessica Davis</span>
                <span className="text-secondary-800 font-bold">18 jobs completed, 4.5★, average ETA 18 mins</span>
              </div>
            </div>
          </div>
        );
      case 'users':
        return (
          <div className="space-y-3.5">
            <div className="flex justify-between items-center pb-2.5 border-b border-secondary-100">
              <h4 className="font-display font-black text-secondary-800 text-xs">Customer Growth Preview</h4>
              <span className="text-[10px] text-secondary-400 font-bold">3 active rows</span>
            </div>
            <div className="text-xs font-semibold text-secondary-500 divide-y divide-secondary-50">
              <div className="py-2.5 flex justify-between">
                <span>Downtown Zone</span>
                <span className="text-secondary-800 font-bold">45 customers registered, +18% weekly growth</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>West End Zone</span>
                <span className="text-secondary-800 font-bold">25 customers registered, +12% weekly growth</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Northside Zone</span>
                <span className="text-secondary-800 font-bold">30 customers registered, +15% weekly growth</span>
              </div>
            </div>
          </div>
        );
      case 'revenue':
      default:
        return (
          <div className="space-y-3.5">
            <div className="flex justify-between items-center pb-2.5 border-b border-secondary-100">
              <h4 className="font-display font-black text-secondary-800 text-xs">Financial Statements Preview</h4>
              <span className="text-[10px] text-secondary-400 font-bold">3 active rows</span>
            </div>
            <div className="text-xs font-semibold text-secondary-500 divide-y divide-secondary-50">
              <div className="py-2.5 flex justify-between">
                <span>Towing services billings</span>
                <span className="text-secondary-800 font-bold">$2,840.00 base + tax payouts</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Flat tyre calls billings</span>
                <span className="text-secondary-800 font-bold">$1,220.00 settled</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Battery diagnostic callouts</span>
                <span className="text-secondary-800 font-bold">$980.00 settled</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-1.5 text-left">
        <h1 className="font-display font-black text-secondary-800 text-3xl">System Reports</h1>
        <p className="text-secondary-500 text-sm">Download aggregated data reports regarding revenue trends, mechanic performance lists, and complaints histories.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        
        {/* Selector lists (1/3 col) */}
        <div className="space-y-4">
          <Card title="Available Templates" subtitle="Select document specifications">
            <div className="space-y-2">
              {(reportsList || []).map((item) => {
                const isSelected = selectedReport === item.value;
                return (
                  <button
                    key={item.value}
                    onClick={() => setSelectedReport(item.value)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex flex-col gap-1.5 cursor-pointer ${
                      isSelected
                        ? 'bg-primary-50/20 border-primary-500 shadow-xs'
                        : 'bg-white hover:bg-secondary-50 border-secondary-200/60'
                    }`}
                  >
                    <h4 className={`text-xs font-bold leading-none ${isSelected ? 'text-primary-650' : 'text-secondary-750'}`}>
                      {item.label}
                    </h4>
                    <p className="text-[10px] text-secondary-400 font-semibold">{item.desc}</p>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Details preview (2/3 col) */}
        <div className="md:col-span-2 space-y-6">
          <Card
            title="Document Data Preview"
            subtitle="Live database compiled rows"
            headerActions={
              <div className="flex gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleExportPDF}
                  isLoading={exportingPdf}
                  icon={FaFilePdf}
                  className="text-xs bg-white text-secondary-655"
                >
                  Export PDF
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleExportExcel}
                  isLoading={exportingExcel}
                  icon={FaFileExcel}
                  className="text-xs font-bold"
                >
                  Export CSV
                </Button>
              </div>
            }
          >
            <div className="p-4 border border-secondary-200/60 rounded-2xl bg-secondary-50/10">
              {renderReportPreview()}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Reports;
