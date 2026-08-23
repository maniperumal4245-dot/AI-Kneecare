import React, { useState } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { MedicalImageViewer } from '../imaging/MedicalImageViewer';
import { SafetyDisclaimer } from '../common/SafetyDisclaimer';
import {
  Ruler,
  Sliders,
  RotateCcw,
  CheckCircle2,
  Save,
  ArrowRight,
  Sparkles,
  Info,
  Layers,
  Activity
} from 'lucide-react';
import { AnatomicalMeasurements } from '../../types';

export const AnatomicalMeasurementsView: React.FC = () => {
  const { activeCase, updateMeasurements, setCurrentView } = useKneeCare();

  if (!activeCase) return null;

  const currentMeasurements = activeCase.measurements;

  // Local editable form state
  const [formState, setFormState] = useState<AnatomicalMeasurements>({
    ...currentMeasurements
  });
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const handleFieldChange = (field: keyof AnatomicalMeasurements, val: number) => {
    setFormState((prev) => {
      const updated = { ...prev, [field]: val };
      // Recalculate average meniscus thickness automatically
      if (
        field === 'meniscusAnteriorThickness' ||
        field === 'meniscusMiddleThickness' ||
        field === 'meniscusPosteriorThickness'
      ) {
        const ant = field === 'meniscusAnteriorThickness' ? val : updated.meniscusAnteriorThickness;
        const mid = field === 'meniscusMiddleThickness' ? val : updated.meniscusMiddleThickness;
        const post = field === 'meniscusPosteriorThickness' ? val : updated.meniscusPosteriorThickness;
        updated.meniscusAverageThickness = Number(((ant + mid + post) / 3).toFixed(2));
      }
      return updated;
    });
  };

  const handleSaveAndRecalculate = async () => {
    await updateMeasurements(formState);
    setIsEditing(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleResetToAiDefaults = () => {
    setFormState({ ...currentMeasurements });
    setIsEditing(false);
  };

  return (
    <div id="anatomical-measurements-root" className="space-y-6 animate-in fade-in duration-200">
      {/* Header Context Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700">
            <Ruler className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Quantitative Anatomical Measurements
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-mono font-bold border border-blue-200">
                0.1 mm Calibrated
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Bi-condylar femoral, tibial plateau, and meniscal regional thickness profile in millimeters.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentView('oa-analysis')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Proceed to OA Analysis</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Medical Image Caliper Overlay Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <MedicalImageViewer
            initialTab="measurements"
            allowMeasurementEdit={true}
            heightClass="h-[500px]"
          />
        </div>

        {/* Right Side: Structured Measurement Workspace & Caliper Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            {/* Top Card Bar with Actions */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                <h3 className="text-sm font-bold text-slate-900">Anatomical Caliper Data (mm)</h3>
              </div>
              <div className="flex items-center gap-2">
                {!isEditing ? (
                  <button
                    id="btn-edit-measurements"
                    onClick={() => setIsEditing(true)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Sliders className="w-3.5 h-3.5 text-slate-600" />
                    <span>Edit Values</span>
                  </button>
                ) : (
                  <button
                    id="btn-cancel-edit-measurements"
                    onClick={handleResetToAiDefaults}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>

            {/* 1. FEMUR MEASUREMENTS */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                1. Distal Femur
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Femoral Width (ML)</span>
                  {isEditing ? (
                    <div className="flex items-center gap-1 mt-1">
                      <input
                        type="number"
                        step="0.1"
                        value={formState.femoralWidth}
                        onChange={(e) => handleFieldChange('femoralWidth', Number(e.target.value))}
                        className="w-full px-2 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded"
                      />
                      <span className="text-xs font-mono text-slate-500">mm</span>
                    </div>
                  ) : (
                    <span className="text-lg font-mono font-extrabold text-slate-900 block mt-0.5">
                      {formState.femoralWidth}{' '}
                      <span className="text-xs font-normal text-slate-500">mm</span>
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400">Bi-epicondylar distance</span>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Femoral AP Dimension</span>
                  {isEditing ? (
                    <div className="flex items-center gap-1 mt-1">
                      <input
                        type="number"
                        step="0.1"
                        value={formState.femoralAP}
                        onChange={(e) => handleFieldChange('femoralAP', Number(e.target.value))}
                        className="w-full px-2 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded"
                      />
                      <span className="text-xs font-mono text-slate-500">mm</span>
                    </div>
                  ) : (
                    <span className="text-lg font-mono font-extrabold text-slate-900 block mt-0.5">
                      {formState.femoralAP}{' '}
                      <span className="text-xs font-normal text-slate-500">mm</span>
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400">Anterior-posterior condylar</span>
                </div>
              </div>
            </div>

            {/* 2. TIBIA MEASUREMENTS */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                2. Proximal Tibia
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Tibial Width (ML)</span>
                  {isEditing ? (
                    <div className="flex items-center gap-1 mt-1">
                      <input
                        type="number"
                        step="0.1"
                        value={formState.tibialWidth}
                        onChange={(e) => handleFieldChange('tibialWidth', Number(e.target.value))}
                        className="w-full px-2 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded"
                      />
                      <span className="text-xs font-mono text-slate-500">mm</span>
                    </div>
                  ) : (
                    <span className="text-lg font-mono font-extrabold text-slate-900 block mt-0.5">
                      {formState.tibialWidth}{' '}
                      <span className="text-xs font-normal text-slate-500">mm</span>
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400">Plateau medial-lateral</span>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Tibial AP Dimension</span>
                  {isEditing ? (
                    <div className="flex items-center gap-1 mt-1">
                      <input
                        type="number"
                        step="0.1"
                        value={formState.tibialAP}
                        onChange={(e) => handleFieldChange('tibialAP', Number(e.target.value))}
                        className="w-full px-2 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded"
                      />
                      <span className="text-xs font-mono text-slate-500">mm</span>
                    </div>
                  ) : (
                    <span className="text-lg font-mono font-extrabold text-slate-900 block mt-0.5">
                      {formState.tibialAP}{' '}
                      <span className="text-xs font-normal text-slate-500">mm</span>
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400">Sagittal plateau depth</span>
                </div>
              </div>
            </div>

            {/* 3. MEDIAL MENISCUS REGIONAL THICKNESS */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                3. Medial Meniscus Thickness Profile
              </span>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Anterior Horn</span>
                  {isEditing ? (
                    <input
                      type="number"
                      step="0.1"
                      value={formState.meniscusAnteriorThickness}
                      onChange={(e) =>
                        handleFieldChange('meniscusAnteriorThickness', Number(e.target.value))
                      }
                      className="w-full px-1.5 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded mt-1"
                    />
                  ) : (
                    <span className="text-base font-mono font-bold text-slate-800 block mt-0.5">
                      {formState.meniscusAnteriorThickness} mm
                    </span>
                  )}
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Middle Body</span>
                  {isEditing ? (
                    <input
                      type="number"
                      step="0.1"
                      value={formState.meniscusMiddleThickness}
                      onChange={(e) =>
                        handleFieldChange('meniscusMiddleThickness', Number(e.target.value))
                      }
                      className="w-full px-1.5 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded mt-1"
                    />
                  ) : (
                    <span className="text-base font-mono font-bold text-amber-700 block mt-0.5">
                      {formState.meniscusMiddleThickness} mm
                    </span>
                  )}
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Posterior Horn</span>
                  {isEditing ? (
                    <input
                      type="number"
                      step="0.1"
                      value={formState.meniscusPosteriorThickness}
                      onChange={(e) =>
                        handleFieldChange('meniscusPosteriorThickness', Number(e.target.value))
                      }
                      className="w-full px-1.5 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded mt-1"
                    />
                  ) : (
                    <span className="text-base font-mono font-bold text-rose-700 block mt-0.5">
                      {formState.meniscusPosteriorThickness} mm
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-amber-900">Average Meniscal Thickness:</span>
                  <p className="text-[11px] text-amber-700">Reflects regional cartilage preservation</p>
                </div>
                <span className="text-base font-mono font-extrabold text-amber-900">
                  {formState.meniscusAverageThickness} mm
                </span>
              </div>
            </div>

            {/* 4. COMPARTMENTAL JOINT SPACE WIDTH */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                4. Compartmental Joint Space Width (JSW)
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Medial Joint Space</span>
                  {isEditing ? (
                    <div className="flex items-center gap-1 mt-1">
                      <input
                        type="number"
                        step="0.1"
                        value={formState.medialJointSpaceWidth || 2.1}
                        onChange={(e) => handleFieldChange('medialJointSpaceWidth', Number(e.target.value))}
                        className="w-full px-2 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded"
                      />
                      <span className="text-xs font-mono text-slate-500">mm</span>
                    </div>
                  ) : (
                    <span className="text-lg font-mono font-extrabold text-amber-800 block mt-0.5">
                      {formState.medialJointSpaceWidth || 2.1}{' '}
                      <span className="text-xs font-normal text-slate-500">mm</span>
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400">Weight-bearing clearance</span>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Lateral Joint Space</span>
                  {isEditing ? (
                    <div className="flex items-center gap-1 mt-1">
                      <input
                        type="number"
                        step="0.1"
                        value={formState.lateralJointSpaceWidth || 5.6}
                        onChange={(e) => handleFieldChange('lateralJointSpaceWidth', Number(e.target.value))}
                        className="w-full px-2 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded"
                      />
                      <span className="text-xs font-mono text-slate-500">mm</span>
                    </div>
                  ) : (
                    <span className="text-lg font-mono font-extrabold text-cyan-800 block mt-0.5">
                      {formState.lateralJointSpaceWidth || 5.6}{' '}
                      <span className="text-xs font-normal text-slate-500">mm</span>
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400">Lateral compartment</span>
                </div>
              </div>
            </div>

            {/* 5. CONDYLAR CURVATURE & TIBIAL SLOPE */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-500" />
                5. Sagittal Curvature & Tibial Slope
              </span>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Medial Radius</span>
                  {isEditing ? (
                    <input
                      type="number"
                      step="0.1"
                      value={formState.femoralCondyleRadiusMedial || 22.4}
                      onChange={(e) => handleFieldChange('femoralCondyleRadiusMedial', Number(e.target.value))}
                      className="w-full px-1.5 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded mt-1"
                    />
                  ) : (
                    <span className="text-base font-mono font-bold text-slate-800 block mt-0.5">
                      {formState.femoralCondyleRadiusMedial || 22.4} mm
                    </span>
                  )}
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Lateral Radius</span>
                  {isEditing ? (
                    <input
                      type="number"
                      step="0.1"
                      value={formState.femoralCondyleRadiusLateral || 24.1}
                      onChange={(e) => handleFieldChange('femoralCondyleRadiusLateral', Number(e.target.value))}
                      className="w-full px-1.5 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded mt-1"
                    />
                  ) : (
                    <span className="text-base font-mono font-bold text-slate-800 block mt-0.5">
                      {formState.femoralCondyleRadiusLateral || 24.1} mm
                    </span>
                  )}
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Tibial Slope</span>
                  {isEditing ? (
                    <input
                      type="number"
                      step="0.1"
                      value={formState.posteriorTibialSlope || 6.8}
                      onChange={(e) => handleFieldChange('posteriorTibialSlope', Number(e.target.value))}
                      className="w-full px-1.5 py-1 text-xs font-mono font-bold bg-white border border-slate-300 rounded mt-1"
                    />
                  ) : (
                    <span className="text-base font-mono font-bold text-slate-800 block mt-0.5">
                      {formState.posteriorTibialSlope || 6.8}°
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleResetToAiDefaults}
                className="px-3 py-2 text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to AI Baseline</span>
              </button>

              <button
                id="btn-save-measurements-action"
                onClick={handleSaveAndRecalculate}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Measurements & Recalculate</span>
              </button>
            </div>

            {isSaved && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Measurements updated! Implant candidate match scores refreshed.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <SafetyDisclaimer />
    </div>
  );
};
