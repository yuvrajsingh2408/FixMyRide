/**
 * Context-aware NLP parser and visual diagnostics simulator
 */
class AiService {
  /**
   * Diagnostic analyzer for chatbot text queries
   */
  static analyzeIssueDescription(query = '') {
    const q = query.toLowerCase();

    // Default Fallback details
    let issue = 'General Mechanical Issue';
    let causes = 'Spark plug wear, fluid levels, or sensor failures.';
    let steps = 'Pull over safely to the shoulder, turn on hazard warning indicators, and call a professional.';
    let service = 'General Engine Inspection';
    let cost = '$80 - $200';
    let time = '1 - 2 hours';
    let category = 'Engine';

    if (q.includes('tire') || q.includes('tyre') || q.includes('flat') || q.includes('puncture')) {
      issue = 'Flat Tyre Puncture';
      causes = 'Nail puncture, valve stem leak, or sidewall wear damage.';
      steps = 'Apply the parking brake. Avoid driving further on the rim to prevent wheel damage.';
      service = 'Flat Tyre Replacement / Patching';
      cost = '$40 - $90';
      time = '20 - 30 minutes';
      category = 'Flat Tire';
    } else if (q.includes('battery') || q.includes('dead') || q.includes('start') || q.includes('charge')) {
      issue = 'Battery Charge Depletion';
      causes = 'Alternator wear, headlamps left on, or low temperatures.';
      steps = 'Keep the ignition off. Ensure terminals have no visible green corrosion build-up.';
      service = 'Battery Jump Start / General Replacement';
      cost = '$85 - $180';
      time = '15 - 25 minutes';
      category = 'Battery';
    } else if (q.includes('windshield') || q.includes('glass') || q.includes('crack') || q.includes('broken')) {
      issue = 'Windshield Damage';
      causes = 'Road debris, gravel stones impact, or temperature stress.';
      steps = 'Avoid applying high pressure on the glass. Drive slowly to avoid spreading the crack.';
      service = 'Windshield Replacement / Crack Repair';
      cost = '$120 - $350';
      time = '45 - 90 minutes';
      category = 'Other';
    } else if (q.includes('oil') || q.includes('leak') || q.includes('fluid') || q.includes('drip')) {
      issue = 'Fluid / Engine Oil Leakage';
      causes = 'Oil pan gasket wear, loose oil filter, or valve cover gasket leaks.';
      steps = 'Turn off the engine immediately. Do not drive if oil levels check shows below critical threshold.';
      service = 'Oil Leakage Diagnostics & Gaskets Seal Check';
      cost = '$90 - $250';
      time = '1 - 3 hours';
      category = 'Engine';
    } else if (q.includes('smoke') || q.includes('hot') || q.includes('overheat') || q.includes('coolant')) {
      issue = 'Engine Overheating';
      causes = 'Coolant leak, radiator fan failure, or thermostat issues.';
      steps = 'Pull over safely. Turn off the engine and wait at least 30 minutes before opening the radiator cap.';
      service = 'Overheating Diagnostics & Coolant System Flush';
      cost = '$150 - $400';
      time = '2 - 4 hours';
      category = 'Engine';
    } else if (q.includes('lock') || q.includes('key') || q.includes('inside') || q.includes('lockout')) {
      issue = 'Vehicle Lockout';
      causes = 'Keys misplaced, inside the cabin, or central locking failure.';
      steps = 'Ensure you stay in a well-lit area. Have ID ready to verify ownership.';
      service = 'Lockout Assistance / Key Extraction';
      cost = '$60 - $120';
      time = '15 - 30 minutes';
      category = 'Lockout';
    }

    return {
      detectedIssue: issue,
      likelyCauses: causes,
      safetySteps: steps,
      recommendedService: service,
      predictedCostRange: cost,
      predictedRepairTime: time,
      recommendedCategory: category
    };
  }

  /**
   * Photo visual diagnostics analysis simulator
   */
  static analyzeIssuePhoto(filename = '') {
    const fn = filename.toLowerCase();

    let issue = 'General Vehicle Outer Inspection';
    let severity = 'Medium';
    let urgency = 'Service Soon';
    let summary = 'Visible chassis wear or general engine indicators mismatch detected. Standard diagnostics check recommended.';

    if (fn.includes('tire') || fn.includes('tyre') || fn.includes('wheel') || fn.includes('flat')) {
      issue = 'Flat Tyre / Puncture';
      severity = 'High';
      urgency = 'Immediate Action Required';
      summary = 'Visual checks verify flat tire deformation on the lower rim wall. Puncture patch or spare wheel installation is required.';
    } else if (fn.includes('windshield') || fn.includes('glass') || fn.includes('crack') || fn.includes('broken')) {
      issue = 'Cracked Windshield Glass';
      severity = 'Medium';
      urgency = 'Service Soon';
      summary = 'Identified glass crack lines on the driver side view corridor. Windshield replacement recommended to avoid structural failure.';
    } else if (fn.includes('engine') || fn.includes('smoke') || fn.includes('leak') || fn.includes('oil')) {
      issue = 'Active Engine Leakage / Overheat';
      severity = 'Critical';
      urgency = 'Immediate Action Required';
      summary = 'Fluid leaks or steam indicators visible on block casing. Crucial engine components protection check must be processed.';
    } else if (fn.includes('battery') || fn.includes('cable') || fn.includes('corrosion')) {
      issue = 'Battery Corrosion Check';
      severity = 'Medium';
      urgency = 'Can Wait';
      summary = 'Powdered deposits identified on terminal junctions. Terminal wire cleaning and charging levels diagnostic checks recommended.';
    }

    return {
      detectedIssue: issue,
      severity,
      urgency,
      inspectionSummary: summary
    };
  }
}

module.exports = AiService;
