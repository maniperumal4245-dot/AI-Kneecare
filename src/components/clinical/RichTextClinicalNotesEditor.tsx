import React, { useState, useRef, useEffect } from 'react';
import { useKneeCare } from '../../context/KneeCareContext';
import { ClinicalObservation } from '../../types';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Heading2,
  Heading3,
  Quote,
  Highlighter,
  Sparkles,
  Send,
  RotateCcw,
  Tag,
  Activity,
  User,
  CheckCircle2,
  AlertCircle,
  FileText
} from 'lucide-react';

interface RichTextClinicalNotesEditorProps {
  caseId: string;
  onObservationAdded?: (newObs: ClinicalObservation) => void;
}

const CATEGORIES: ClinicalObservation['category'][] = [
  'Subjective Finding',
  'Physical Exam',
  'Symptom Progression',
  'Surgical Indication',
  'Follow-up Note'
];

const CLINICAL_TEMPLATES = [
  {
    label: 'Physical Exam: Medial Joint Line & ROM',
    category: 'Physical Exam' as const,
    score: 'VAS: 8/10 • ROM: 5°-105°',
    tags: ['Medial Joint Line', 'Crepitus', 'ROM Restriction'],
    html: '<p>Patient demonstrates marked <strong>medial joint line tenderness</strong> upon palpation with palpable crepitus during terminal extension. Passive ROM is restricted from <em>5° extension to 105° flexion</em>. Coronal stability intact; no gross ligamentous laxity.</p>'
  },
  {
    label: 'Subjective: Progression & Daily Limp',
    category: 'Symptom Progression' as const,
    score: 'KOOS Pain: 38/100',
    tags: ['Morning Stiffness', 'Antalgic Gait', 'Medial Load Pain'],
    html: '<p>Patient reports exacerbation of deep aching pain over the medial compartment during weight-bearing activities. Reports <strong>morning stiffness lasting &gt;45 minutes</strong> and difficulty navigating stairs. Correlates with the AI-segmented <em>medial joint space reduction</em>.</p>'
  },
  {
    label: 'Conservative Therapy Failure & Pre-Op',
    category: 'Surgical Indication' as const,
    score: 'Refractory to Injections',
    tags: ['PT Refractory', 'HA Injections', 'Arthroplasty Candidate'],
    html: '<p>Patient has completed an exhaustive 6-month conservative regimen including physical therapy, oral NSAIDs, and 2x intra-articular hyaluronic acid injections without sustained relief. <strong>Meets clinical indications for patient-specific knee arthroplasty templating.</strong></p>'
  },
  {
    label: 'Follow-Up: Gait & Stability Assessment',
    category: 'Follow-up Note' as const,
    score: 'VAS: 6/10 • Mild Effusion',
    tags: ['Gait Analysis', 'Varus Thrust', 'Effusion'],
    html: '<p>Dynamic visual gait evaluation demonstrates mild <strong>varus thrust</strong> during early stance phase. Moderate suprapatellar effusion noted. Neuromuscular testing remains intact (5/5 quad strength).</p>'
  }
];

const QUICK_TAGS = [
  'Medial Pain',
  'Joint Line Tenderness',
  'Crepitus',
  'Morning Stiffness',
  'Antalgic Gait',
  'Effusion',
  'Varus Alignment',
  'Refractory to Injections',
  'TKA Candidate',
  'UKA Candidate'
];

export const RichTextClinicalNotesEditor: React.FC<RichTextClinicalNotesEditorProps> = ({
  caseId,
  onObservationAdded
}) => {
  const { currentUser, addClinicalObservation } = useKneeCare();

  const [category, setCategory] = useState<ClinicalObservation['category']>('Subjective Finding');
  const [functionalScore, setFunctionalScore] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successNotice, setSuccessNotice] = useState(false);
  const [isEmptyError, setIsEmptyError] = useState(false);

  const editorRef = useRef<HTMLDivElement>(null);

  // Execute formatting commands on the contentEditable div
  const formatText = (command: string, value: string | undefined = undefined) => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand(command, false, value);
    }
  };

  const handleInsertHeading = (tag: 'h3' | 'p') => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand('formatBlock', false, `<${tag}>`);
    }
  };

  const handleInsertHighlight = () => {
    if (editorRef.current) {
      editorRef.current.focus();
      // Apply yellow highlight span
      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
        const range = selection.getRangeAt(0);
        const span = document.createElement('mark');
        span.className = 'bg-amber-200/70 text-slate-900 px-1 py-0.5 rounded font-medium';
        span.appendChild(range.extractContents());
        range.insertNode(span);
      } else {
        document.execCommand('hiliteColor', false, '#fef08a');
      }
    }
  };

  const handleApplyTemplate = (template: (typeof CLINICAL_TEMPLATES)[0]) => {
    setCategory(template.category);
    setFunctionalScore(template.score);
    setSelectedTags(template.tags);
    if (editorRef.current) {
      editorRef.current.innerHTML = template.html;
      editorRef.current.focus();
    }
    setIsEmptyError(false);
  };

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleClear = () => {
    if (editorRef.current) {
      editorRef.current.innerHTML = '';
    }
    setFunctionalScore('');
    setSelectedTags([]);
    setIsEmptyError(false);
  };

  const handleSaveObservation = async () => {
    const rawContent = editorRef.current?.innerHTML?.trim() || '';
    const textOnly = editorRef.current?.innerText?.trim() || '';

    if (!textOnly || textOnly.length === 0) {
      setIsEmptyError(true);
      return;
    }

    setIsEmptyError(false);
    setIsSubmitting(true);

    try {
      await addClinicalObservation(caseId, {
        authorName: currentUser.name,
        authorRole: currentUser.role,
        authorAvatar: currentUser.avatarUrl,
        category,
        contentHtml: rawContent,
        tags: selectedTags.length > 0 ? selectedTags : undefined,
        vitalOrFunctionalScore: functionalScore.trim() ? functionalScore.trim() : undefined
      });

      setSuccessNotice(true);
      handleClear();
      setTimeout(() => {
        setSuccessNotice(false);
      }, 3500);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="rich-text-clinical-notes-editor"
      className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all"
    >
      {/* Header with Clinician identity */}
      <div className="bg-slate-50/80 px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-600/10 text-blue-700 flex items-center justify-center font-bold text-xs">
            <FileText className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
              <span>Append Subjective Clinical Observation</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-100/80 text-blue-800 font-semibold font-mono">
                Rich-Text WYSIWYG
              </span>
            </h4>
            <p className="text-[11px] text-slate-500">
              Author: <span className="font-semibold text-slate-700">{currentUser.name}</span> ({currentUser.role})
            </p>
          </div>
        </div>

        {/* Category Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500">Category:</span>
          <select
            id="select-observation-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as any)}
            className="text-xs bg-white border border-slate-200 font-semibold text-slate-800 rounded-lg px-2.5 py-1 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Clinical Templates Drawer */}
      <div className="px-4 py-2 bg-blue-50/40 border-b border-slate-100 flex items-center gap-2 overflow-x-auto text-[11px]">
        <span className="font-bold text-blue-900 flex items-center gap-1 shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Quick Clinical Templates:</span>
        </span>
        <div className="flex items-center gap-1.5">
          {CLINICAL_TEMPLATES.map((tmpl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleApplyTemplate(tmpl)}
              className="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-800 rounded-lg border border-slate-200 shadow-2xs font-medium whitespace-nowrap transition-colors cursor-pointer text-[11px]"
            >
              {tmpl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rich-Text Formatting Toolbar */}
      <div className="px-4 py-2 bg-slate-50/50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          {/* Text Style Buttons */}
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => formatText('bold')}
              title="Bold (Ctrl+B)"
              className="p-1.5 hover:bg-slate-100 rounded text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              <Bold className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => formatText('italic')}
              title="Italic (Ctrl+I)"
              className="p-1.5 hover:bg-slate-100 rounded text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              <Italic className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => formatText('underline')}
              title="Underline (Ctrl+U)"
              className="p-1.5 hover:bg-slate-100 rounded text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              <Underline className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => formatText('strikeThrough')}
              title="Strikethrough"
              className="p-1.5 hover:bg-slate-100 rounded text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              <Strikethrough className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Heading & Blocks */}
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => handleInsertHeading('h3')}
              title="Subheading"
              className="px-1.5 py-1 hover:bg-slate-100 rounded text-slate-700 hover:text-slate-900 text-xs font-bold cursor-pointer"
            >
              H3
            </button>
            <button
              type="button"
              onClick={() => handleInsertHeading('p')}
              title="Normal text"
              className="px-1.5 py-1 hover:bg-slate-100 rounded text-slate-700 hover:text-slate-900 text-xs font-medium cursor-pointer"
            >
              P
            </button>
            <button
              type="button"
              onClick={handleInsertHighlight}
              title="Highlight important finding"
              className="p-1.5 hover:bg-amber-50 rounded text-amber-700 cursor-pointer"
            >
              <Highlighter className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Lists */}
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => formatText('insertUnorderedList')}
              title="Bulleted List"
              className="p-1.5 hover:bg-slate-100 rounded text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => formatText('insertOrderedList')}
              title="Numbered List"
              className="p-1.5 hover:bg-slate-100 rounded text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              <ListOrdered className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Optional Functional / Exam Score input */}
        <div className="flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-cyan-600" />
          <input
            type="text"
            placeholder="Clinical Score (e.g. VAS: 8/10, ROM: 0°-110°)"
            value={functionalScore}
            onChange={(e) => setFunctionalScore(e.target.value)}
            className="text-xs px-2.5 py-1 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-56 font-mono text-slate-800 placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Editable Canvas */}
      <div className="p-4">
        <div
          id="clinical-note-content-editable"
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          className="min-h-[110px] max-h-[220px] overflow-y-auto p-3 text-xs leading-relaxed text-slate-800 bg-slate-50/50 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all [&_p]:mb-1.5 [&_h3]:font-bold [&_h3]:text-sm [&_h3]:text-slate-900 [&_h3]:mb-1 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-1.5 [&_blockquote]:border-l-2 [&_blockquote]:border-blue-500 [&_blockquote]:pl-2.5 [&_blockquote]:italic [&_blockquote]:text-slate-600"
          placeholder="Type subjective observations, palpation findings, gait assessments, patient-reported symptoms, or clinical correlation notes..."
        />

        {isEmptyError && (
          <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1 mt-1.5 animate-in fade-in">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Please enter observation findings before appending.</span>
          </p>
        )}
      </div>

      {/* Clinical Quick Tags Bar */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Tag className="w-3 h-3 text-slate-400" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Attach Clinical Phenotype Tags:
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_TAGS.map((tag) => {
            const isSelected = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleToggleTag(tag)}
                className={`px-2 py-0.5 text-[10px] rounded-md font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200/60'
                }`}
              >
                {isSelected ? '✓ ' : '+ '}
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Controls & Submission */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleClear}
            className="px-2.5 py-1.5 text-xs text-slate-500 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg font-medium transition-colors flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>

          {successNotice && (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 animate-in fade-in">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Observation appended successfully!</span>
            </span>
          )}
        </div>

        <button
          id="btn-append-clinical-observation"
          type="button"
          onClick={handleSaveObservation}
          disabled={isSubmitting}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{isSubmitting ? 'Appending...' : 'Append Clinical Observation'}</span>
        </button>
      </div>
    </div>
  );
};
