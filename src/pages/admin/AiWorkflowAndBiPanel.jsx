import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  FaBrain, FaRoute, FaShieldAlt, FaChartLine, FaCarAlt, 
  FaSitemap, FaMicrophone, FaFileContract, FaCheckCircle, 
  FaPlay, FaEye, FaDownload, FaSyncAlt 
} from 'react-icons/fa';

const AiWorkflowAndBiPanel = () => {
  // Recommendation states
  const [recommendations, setRecommendations] = useState([]);
  const [loadingRecs, setLoadingRecs] = useState(false);

  // Route states
  const [routeInfo, setRouteInfo] = useState(null);
  const [weatherInput, setWeatherInput] = useState('Sunny');

  // Fraud states
  const [fraudAlerts, setFraudAlerts] = useState([]);
  const [loadingFraud, setLoadingFraud] = useState(false);

  // Forecast states
  const [forecasts, setForecasts] = useState([]);
  const [selectedCity, setSelectedCity] = useState('San Francisco');

  // Twin states
  const [twinInfo, setTwinInfo] = useState(null);
  const [testVehicleId, setTestVehicleId] = useState('507f1f77bcf86cd799439011');

  // OCR state
  const [docType, setDocType] = useState('DrivingLicense');
  const [ocrResult, setOcrResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  // Workflow state
  const [workflowName, setWorkflowName] = useState('');
  const [workflowTrigger, setWorkflowTrigger] = useState('booking_created');
  const [workflowSteps, setWorkflowSteps] = useState([
    { action: 'send_sms', delaySeconds: 0 },
    { action: 'send_email', delaySeconds: 10 }
  ]);

  // Voice Assistant state
  const [speechText, setSpeechText] = useState('');
  const [voiceParsed, setVoiceParsed] = useState(null);

  // Load Initial Data
  useEffect(() => {
    fetchRecommendations();
    fetchFraudAlerts();
    fetchForecasts();
    fetchVehicleTwin();
  }, []);

  const fetchRecommendations = async () => {
    setLoadingRecs(true);
    try {
      const res = await axios.post('/api/v3/ai/recommend-mechanic', { emergencyPriority: 'Medium' });
      setRecommendations(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
    setLoadingRecs(false);
  };

  const calculateOptimalRoute = async () => {
    try {
      const res = await axios.post('/api/v3/ai/route-optimize', {
        startLat: 37.7749,
        startLng: -122.4194,
        destLat: 37.8044,
        destLng: -122.2711,
        weather: weatherInput
      });
      setRouteInfo(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFraudAlerts = async () => {
    setLoadingFraud(true);
    try {
      const res = await axios.get('/api/v3/fraud/alerts');
      setFraudAlerts(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
    setLoadingFraud(false);
  };

  const fetchForecasts = async () => {
    try {
      const res = await axios.get(`/api/v3/analytics/forecasting?city=${selectedCity}`);
      setForecasts(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchVehicleTwin = async () => {
    try {
      const res = await axios.get(`/api/v3/vehicles/digital-twin/${testVehicleId}`);
      setTwinInfo(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const runOcrScan = async () => {
    setScanning(true);
    setOcrResult(null);
    try {
      const res = await axios.post('/api/v3/ocr/scan', { docType });
      // Artificial scanning delay
      setTimeout(() => {
        setOcrResult(res.data.data);
        setScanning(false);
      }, 1000);
    } catch (err) {
      console.error(err);
      setScanning(false);
    }
  };

  const handleCreateWorkflow = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/v3/workflow/engine/new', {
        name: workflowName,
        trigger: workflowTrigger,
        steps: workflowSteps,
        status: 'Active'
      });
      alert('SaaS Workflow automation registered successfully.');
      setWorkflowName('');
    } catch (err) {
      console.error(err);
    }
  };

  const processVoiceCommand = () => {
    if (!speechText.trim()) return;
    const cleaned = speechText.toLowerCase();
    
    let parsedAction = 'General Query';
    let details = 'I parsed your speech input as a general support lookup.';

    if (cleaned.includes('book') || cleaned.includes('mechanic')) {
      parsedAction = 'Create Dispatch Booking';
      details = 'Parsed voice parameters: "Requesting immediate roadside mechanic support for tire issue".';
    } else if (cleaned.includes('sos') || cleaned.includes('emergency')) {
      parsedAction = 'SOS Critical Escalation';
      details = 'Parsed voice parameters: "Triggering emergency breakdown escalation logs".';
    }

    setVoiceParsed({ action: parsedAction, parsedText: speechText, details });
  };

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-secondary-800 tracking-tight flex items-center gap-3">
          <FaBrain className="text-orange-500" />
          <span>Enterprise AI & Workflow Automation</span>
        </h1>
        <p className="text-sm font-medium text-secondary-500 mt-1.5">
          ML recommedation scoring matrices, dynamic path planners, digital vehicle twins, OCR scanners, visual workflow configurations, and voice query processors.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 1. Recs Engine */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-black text-secondary-800 flex items-center gap-2">
              <FaBrain className="text-orange-500" />
              <span>AI Mechanic Scoring</span>
            </h3>
            <button onClick={fetchRecommendations} className="text-secondary-400 hover:text-orange-500 transition-colors">
              <FaSyncAlt size={12} />
            </button>
          </div>

          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {loadingRecs ? (
              <p className="text-xs text-secondary-400">Computing ML scoring weights...</p>
            ) : (!recommendations || recommendations.length === 0) ? (
              <p className="text-xs text-secondary-400">No scoring profiles mapped.</p>
            ) : (
              (recommendations || []).map((rec, i) => (
                <div key={i} className="border border-secondary-100 p-3 rounded-xl hover:border-orange-200 transition-colors space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xs text-secondary-800">{rec.mechanic.name}</span>
                    <span className="bg-orange-50 text-orange-600 text-[10px] font-black px-2 py-0.5 rounded-full">
                      Match: {rec.metrics.rankingScore}%
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[10px] text-secondary-400 font-semibold">
                    <span>Dist: {rec.metrics.distance} mi</span>
                    <span>ETA: {rec.metrics.eta}m</span>
                    <span>Exp: {rec.metrics.experience}y</span>
                  </div>
                  <p className="text-[10px] text-secondary-500 italic bg-secondary-50 p-2 rounded-lg">
                    {rec.explanation}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 2. Route Optimization */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-4">
          <h3 className="font-black text-secondary-800 flex items-center gap-2">
            <FaRoute className="text-orange-500" />
            <span>AI Fast Arrival Routing</span>
          </h3>
          
          <div className="flex gap-2">
            <select value={weatherInput} onChange={e => setWeatherInput(e.target.value)} className="flex-1 px-3 py-1.5 text-xs bg-secondary-50 border border-secondary-200 rounded-xl">
              <option value="Sunny">Sunny Skies</option>
              <option value="Rainy">Heavy Rain</option>
              <option value="Snowy">Winter Blizzard</option>
            </select>
            <button onClick={calculateOptimalRoute} className="px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer">
              Compute Paths
            </button>
          </div>

          {routeInfo ? (
            <div className="space-y-3 text-xs">
              <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
                <p className="font-bold text-emerald-800 uppercase tracking-wider text-[9px]">Optimal Arrival Path</p>
                <div className="grid grid-cols-3 gap-2 text-secondary-600 mt-1 font-semibold">
                  <span>Dist: {routeInfo.optimalRoute.distance} mi</span>
                  <span>ETA: {routeInfo.optimalRoute.eta} mins</span>
                  <span>Fuel: {routeInfo.optimalRoute.fuelUsage} gal</span>
                </div>
              </div>
              <div className="bg-secondary-50 border border-secondary-100 p-3 rounded-xl">
                <p className="font-bold text-secondary-500 uppercase tracking-wider text-[9px]">Alternative Path Bypass</p>
                <div className="grid grid-cols-3 gap-2 text-secondary-600 mt-1 font-semibold">
                  <span>Dist: {routeInfo.alternativeRoute.distance} mi</span>
                  <span>ETA: {routeInfo.alternativeRoute.eta} mins</span>
                  <span>Fuel: {routeInfo.alternativeRoute.fuelUsage} gal</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-secondary-400">Trigger computations to analyze alternative bypass paths.</p>
          )}
        </div>

        {/* 3. Fraud Detection Panel */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-black text-secondary-800 flex items-center gap-2">
              <FaShieldAlt className="text-orange-500" />
              <span>Fraud Scanner Logs</span>
            </h3>
            <button onClick={fetchFraudAlerts} className="text-secondary-400 hover:text-orange-500 transition-colors">
              <FaSyncAlt size={12} />
            </button>
          </div>

          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {loadingFraud ? (
              <p className="text-xs text-secondary-400">Scanning risk registers...</p>
            ) : (!fraudAlerts || fraudAlerts.length === 0) ? (
              <p className="text-xs text-secondary-400 text-center py-6">
                All records clean. Zero security alerts flagged.
              </p>
            ) : (
              (fraudAlerts || []).map((alert, i) => (
                <div key={i} className="border border-secondary-100 p-3 rounded-xl flex justify-between items-center">
                  <div className="space-y-1">
                    <span className="bg-red-50 text-red-600 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                      {alert.type}
                    </span>
                    <p className="text-[10px] text-secondary-500 font-medium mt-1">{alert.details}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-xs text-secondary-700">Risk: {alert.riskScore}%</span>
                    <p className="text-[9px] font-black text-red-500 uppercase">{alert.severity}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* 4. Demand Forecasting */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-black text-secondary-800 flex items-center gap-2">
              <FaChartLine className="text-orange-500" />
              <span>AI Demand Forecasting</span>
            </h3>
            <select value={selectedCity} onChange={e => { setSelectedCity(e.target.value); fetchForecasts(); }} className="px-2 py-1 bg-secondary-50 border border-secondary-200 rounded-lg text-xs">
              <option value="San Francisco">San Francisco</option>
              <option value="Los Angeles">Los Angeles</option>
              <option value="New York">New York</option>
            </select>
          </div>

          <div className="space-y-2">
            {forecasts.map((f, i) => (
              <div key={i} className="flex justify-between items-center text-xs border-b border-secondary-50 pb-2">
                <span className="font-semibold text-secondary-500">{f.day}</span>
                <div className="flex gap-4">
                  <span className="text-secondary-400">Actual: {f.actualCount}</span>
                  <span className="font-bold text-orange-600">Forecast: {f.forecastedCount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Health Digital Twin */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-4">
          <h3 className="font-black text-secondary-800 flex items-center gap-2">
            <FaCarAlt className="text-orange-500" />
            <span>Digital Twin Diagnostic</span>
          </h3>

          <div className="flex gap-2">
            <input type="text" value={testVehicleId} onChange={e => setTestVehicleId(e.target.value)} className="flex-1 px-3 py-1 bg-secondary-50 border border-secondary-200 rounded-xl text-xs" />
            <button onClick={fetchVehicleTwin} className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-xl hover:bg-orange-600">
              Sync Twin
            </button>
          </div>

          {twinInfo ? (
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-secondary-400">Overall Vehicle Condition</span>
                <span className="bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-full font-black">
                  {twinInfo.healthScore}% Health
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-secondary-50 pt-3">
                <div className="space-y-1">
                  <p className="text-[10px] text-secondary-400">Tyre Status</p>
                  <p className="font-bold text-secondary-700">{twinInfo.telemetry.tyres.status}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-secondary-400">Battery Status</p>
                  <p className="font-bold text-secondary-700">{twinInfo.telemetry.battery.voltage}V ({twinInfo.telemetry.battery.status})</p>
                </div>
              </div>
              <div className="bg-orange-50/50 p-3 rounded-xl text-[11px] text-orange-800">
                <span className="font-black block uppercase tracking-wider text-[9px] mb-1">AI Wear Estimator</span>
                Next Brake Pads replacement forecasted in <strong>{twinInfo.predictions.brakePadsReplacementWeeks} weeks</strong>.
              </div>
            </div>
          ) : (
            <p className="text-xs text-secondary-400">Provide vehicle database object key to construct virtual twin models.</p>
          )}
        </div>

      </div>

      {/* OCR and Document Processing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Document Scanner */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-black text-secondary-800">OCR License & Document Scanner</h3>
            <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">Tesseract Vision</span>
          </div>

          <form onSubmit={handleProcessOCR} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-secondary-400 block mb-1">Document Type</label>
              <select value={ocrDocType} onChange={e => setOcrDocType(e.target.value)} className="w-full px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-xl">
                <option value="driver_license">Driver License</option>
                <option value="vehicle_registration">Vehicle Registration Certificate (RC)</option>
                <option value="insurance_policy">Insurance Policy Document</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-secondary-400 block mb-1">Document Image File</label>
              <input type="file" accept="image/*" onChange={e => setOcrFile(e.target.files[0])} className="w-full px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-xl text-secondary-500" />
            </div>

            <button type="submit" disabled={loadingOcr} className="w-full py-2.5 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50">
              {loadingOcr ? 'Scanning Document Keys...' : 'Run Vision OCR Scan'}
            </button>
          </form>
        </div>

        {/* OCR Result output */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs space-y-4">
          <h3 className="font-black text-secondary-800">Extracted Key-Value Attributes</h3>
          {ocrResult ? (
            <div className="bg-secondary-50 p-4 rounded-xl border border-secondary-100 space-y-3 text-xs">
              <div className="flex justify-between border-b border-secondary-200/50 pb-2">
                <span className="font-bold text-secondary-600">Scan Confidence</span>
                <span className="font-bold text-emerald-600">{ocrResult.confidenceScore}%</span>
              </div>
              <div className="space-y-1">
                {Object.entries(ocrResult?.extractedData || {}).map(([key, val]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-secondary-400 font-semibold">{key}:</span>
                    <span className="text-secondary-700 font-bold">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-secondary-400">Select document type and upload target image file to extract keys.</p>
          )}
        </div>

      </div>

      {/* 7. Workflow Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaSitemap className="text-orange-500" />
              <span>SaaS Visual Workflow Builder</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-1">Map event triggers with multi-step backoff notifications</p>
          </div>

          <form onSubmit={handleCreateWorkflow} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-secondary-400 block mb-1">Workflow Name</label>
              <input type="text" value={workflowName} onChange={e => setWorkflowName(e.target.value)} required placeholder="e.g. Booking dispatch alerts" className="w-full px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-xl" />
            </div>

            <div>
              <label className="font-bold text-secondary-400 block mb-1">Trigger Event</label>
              <select value={workflowTrigger} onChange={e => setWorkflowTrigger(e.target.value)} className="w-full px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-xl">
                <option value="booking_created">Booking Created</option>
                <option value="payment_success">Payment Success</option>
                <option value="mechanic_assigned">Mechanic Assigned</option>
                <option value="low_battery">Battery Voltage Drop</option>
              </select>
            </div>

            <button type="submit" className="w-full py-2.5 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors">
              Deploy SaaS Workflow
            </button>
          </form>
        </div>

        {/* Workflow visualization map */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-4">
          <h3 className="font-black text-secondary-800">Workflow Deployment Path</h3>
          <div className="relative border-l-2 border-orange-500/30 pl-6 ml-4 py-2 space-y-6 text-xs">
            <div className="relative">
              <span className="absolute -left-[31px] bg-orange-500 text-white p-1 rounded-full text-[8px] font-black">
                TRG
              </span>
              <p className="font-bold text-secondary-800 capitalize">{workflowTrigger.replace('_', ' ')}</p>
              <p className="text-[10px] text-secondary-400">Source Event Dispatch Trigger</p>
            </div>
            {(workflowSteps || []).map((step, idx) => (
              <div key={idx} className="relative">
                <span className="absolute -left-[31px] bg-secondary-200 text-secondary-600 p-1.5 rounded-full text-[8px] font-black uppercase">
                  {idx + 1}
                </span>
                <p className="font-bold text-secondary-800 capitalize">{step.action.replace('_', ' ')}</p>
                <p className="text-[10px] text-secondary-400">Delay: {step.delaySeconds}s</p>
              </div>
            ))}
            <div className="relative">
              <span className="absolute -left-[31px] bg-emerald-500 text-white p-1 rounded-full text-[8px] font-black">
                END
              </span>
              <p className="font-bold text-emerald-800">Workflow Completed</p>
              <p className="text-[10px] text-secondary-400">Rule execution log persistent check</p>
            </div>
          </div>
        </div>

        {/* AI Voice Assistant mock console */}
        <div className="bg-white border border-secondary-200/60 p-6 rounded-2xl shadow-xs lg:col-span-1 space-y-6">
          <div>
            <h3 className="text-lg font-black text-secondary-800 flex items-center gap-2">
              <FaMicrophone className="text-orange-500" />
              <span>AI Speech & Voice Helper</span>
            </h3>
            <p className="text-xs text-secondary-400 mt-1">Simulate multilingual voice booking SOS checks</p>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-secondary-400 block mb-1">Voice Input Query (Type Speech)</label>
              <textarea value={speechText} onChange={e => setSpeechText(e.target.value)} placeholder="e.g. Book a mechanic for tire repair immediately" className="w-full px-3 py-2 bg-secondary-50 border border-secondary-200 rounded-xl h-20 resize-none focus:outline-none" />
            </div>

            <button onClick={processVoiceCommand} className="w-full py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl">
              Process Speech parameters
            </button>

            {voiceParsed && (
              <div className="bg-secondary-50 p-3 rounded-xl border border-secondary-100 space-y-2">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-secondary-400">Extracted Action</span>
                  <span className="bg-orange-50 text-orange-600 px-2 py-0.5 rounded font-black">{voiceParsed.action}</span>
                </div>
                <p className="text-[10px] text-secondary-500">{voiceParsed.details}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiWorkflowAndBiPanel;
