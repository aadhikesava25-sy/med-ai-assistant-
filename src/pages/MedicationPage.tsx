import { useState } from 'react';
import { Search, Pill, X, ChevronDown, ChevronUp, AlertTriangle, CheckCircle, Info, BookOpen, Stethoscope, Filter } from 'lucide-react';
import { medications, allSymptoms, searchBySymptoms, searchByName, type Medication } from '../data/medications';

export function MedicationPage() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [symptomSearch, setSymptomSearch] = useState('');
  const [expandedMed, setExpandedMed] = useState<number | null>(null);
  const [showSymptomPicker, setShowSymptomPicker] = useState(false);
  const [viewMode, setViewMode] = useState<'symptoms' | 'search'>('symptoms');

  // Suggested symptoms (common ones)
  const suggestedSymptoms = ['Headache', 'Fever', 'Cough', 'Nausea', 'Fatigue', 'Dizziness', 'Skin Rash', 'Joint Pain', 'Sore Throat', 'Stomach Pain', 'Anxiety', 'Insomnia'];

  const filteredSymptoms = symptomSearch
    ? allSymptoms.filter(s => s.toLowerCase().includes(symptomSearch.toLowerCase()))
    : allSymptoms;

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  // Get results
  let results: Medication[] = [];
  if (viewMode === 'symptoms' && selectedSymptoms.length > 0) {
    results = searchBySymptoms(selectedSymptoms);
  } else if (viewMode === 'search' && searchQuery.trim()) {
    results = searchByName(searchQuery);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
            <Pill className="w-5 h-5 text-white" />
          </div>
          Medication Finder
        </h1>
        <p className="text-gray-500 mt-2">Search by symptoms or medicine name to find accurate medication recommendations</p>
      </div>

      {/* View Mode Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setViewMode('symptoms')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            viewMode === 'symptoms'
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <Filter className="w-4 h-4" />
          Search by Symptoms
        </button>
        <button
          onClick={() => setViewMode('search')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            viewMode === 'search'
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <Search className="w-4 h-4" />
          Search by Name
        </button>
      </div>

      {/* Search by Symptoms Mode */}
      {viewMode === 'symptoms' && (
        <div className="space-y-6">
          {/* Suggested Symptoms */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-emerald-500" />
              Suggested Symptoms (Quick Select)
            </h3>
            <div className="flex flex-wrap gap-2">
              {suggestedSymptoms.map(symptom => (
                <button
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedSymptoms.includes(symptom)
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-700'
                  }`}
                >
                  {selectedSymptoms.includes(symptom) ? '✓ ' : ''}{symptom}
                </button>
              ))}
            </div>
          </div>

          {/* All Symptoms Picker */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <button
              onClick={() => setShowSymptomPicker(!showSymptomPicker)}
              className="w-full flex items-center justify-between text-sm font-semibold text-gray-700"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-500" />
                Browse All Symptoms ({allSymptoms.length})
              </span>
              {showSymptomPicker ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>

            {showSymptomPicker && (
              <div className="mt-4 space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={symptomSearch}
                    onChange={e => setSymptomSearch(e.target.value)}
                    placeholder="Filter symptoms..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="max-h-60 overflow-y-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                  {filteredSymptoms.map(symptom => (
                    <button
                      key={symptom}
                      onClick={() => toggleSymptom(symptom)}
                      className={`text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        selectedSymptoms.includes(symptom)
                          ? 'bg-emerald-100 text-emerald-800 font-medium'
                          : 'bg-gray-50 text-gray-600 hover:bg-emerald-50'
                      }`}
                    >
                      {selectedSymptoms.includes(symptom) ? '✓ ' : '○ '}{symptom}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Selected Symptoms */}
          {selectedSymptoms.length > 0 && (
            <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-emerald-800">
                  Selected Symptoms ({selectedSymptoms.length})
                </span>
                <button
                  onClick={() => setSelectedSymptoms([])}
                  className="text-xs text-red-600 hover:text-red-700 font-medium"
                >
                  Clear All
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedSymptoms.map(symptom => (
                  <span
                    key={symptom}
                    className="inline-flex items-center gap-1 bg-white px-3 py-1.5 rounded-full text-sm text-emerald-700 border border-emerald-200 shadow-sm"
                  >
                    {symptom}
                    <button onClick={() => toggleSymptom(symptom)} className="text-emerald-400 hover:text-red-500">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search by Name Mode */}
      {viewMode === 'search' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by medicine name, category, or disease..."
              className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Results */}
      <div className="mt-8">
        {results.length > 0 ? (
          <>
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              {viewMode === 'symptoms' ? 'Recommended Medications' : 'Search Results'} ({results.length})
            </h2>
            <div className="space-y-4">
              {results.map(med => (
                <MedicationCard
                  key={med.id}
                  medication={med}
                  expanded={expandedMed === med.id}
                  onToggle={() => setExpandedMed(expandedMed === med.id ? null : med.id)}
                  selectedSymptoms={selectedSymptoms}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Pill className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-400">
              {viewMode === 'symptoms'
                ? 'Select symptoms to get medication recommendations'
                : 'Type a medicine name to search'}
            </h3>
            <p className="text-sm text-gray-400 mt-2">
              {viewMode === 'symptoms'
                ? 'Choose from suggested symptoms above or browse all symptoms'
                : 'Search by medicine name, generic name, category, or disease'}
            </p>
          </div>
        )}
      </div>

      {/* All Medications Browse */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Pill className="w-5 h-5 text-emerald-500" />
          Complete Medication Database ({medications.length} medicines)
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {medications.map(med => (
            <div
              key={med.id}
              onClick={() => setExpandedMed(expandedMed === med.id ? null : med.id)}
              className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 text-sm group-hover:text-emerald-600 transition-colors truncate">{med.name}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{med.category}</p>
                </div>
                <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg font-medium flex-shrink-0 ml-2">
                  #{med.id}
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-2">🏥 {med.disease}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {med.symptoms.slice(0, 3).map(s => (
                  <span key={s} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s}</span>
                ))}
                {med.symptoms.length > 3 && (
                  <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">+{med.symptoms.length - 3} more</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {expandedMed !== null && (
        <MedicationDetailModal
          medication={medications.find(m => m.id === expandedMed)!}
          onClose={() => setExpandedMed(null)}
          selectedSymptoms={selectedSymptoms}
        />
      )}
    </div>
  );
}

function MedicationCard({
  medication: med,
  expanded,
  onToggle,
  selectedSymptoms,
}: {
  medication: Medication;
  expanded: boolean;
  onToggle: () => void;
  selectedSymptoms: string[];
}) {
  const matchingSymptoms = med.symptoms.filter(s =>
    selectedSymptoms.some(sel => sel.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className={`bg-white rounded-2xl border shadow-sm transition-all ${expanded ? 'border-emerald-200 shadow-lg' : 'border-gray-100 hover:shadow-md'}`}>
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-md shadow-emerald-200 flex-shrink-0">
                <Pill className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{med.name}</h3>
                <p className="text-sm text-gray-500">{med.genericName} • {med.category}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">
                🏥 {med.disease}
              </span>
              {matchingSymptoms.length > 0 && (
                <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-medium">
                  ✓ {matchingSymptoms.length} symptom{matchingSymptoms.length > 1 ? 's' : ''} matched
                </span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {med.symptoms.map(s => (
                <span
                  key={s}
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    matchingSymptoms.includes(s)
                      ? 'bg-emerald-100 text-emerald-700 font-medium'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={onToggle}
            className="ml-4 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-1"
          >
            <Info className="w-4 h-4" />
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

function MedicationDetailModal({
  medication: med,
  onClose,
  selectedSymptoms,
}: {
  medication: Medication;
  onClose: () => void;
  selectedSymptoms: string[];
}) {
  const matchingSymptoms = med.symptoms.filter(s =>
    selectedSymptoms.some(sel => sel.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6 rounded-t-3xl text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Pill className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{med.name}</h2>
              <p className="text-emerald-100">{med.genericName}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">{med.category}</span>
            <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">🏥 {med.disease}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <p className="text-gray-700 leading-relaxed">{med.description}</p>
          </div>

          {/* Purpose */}
          <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
            <h3 className="font-bold text-emerald-900 flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              Purpose
            </h3>
            <p className="text-sm text-emerald-800">{med.purpose}</p>
          </div>

          {/* Symptoms */}
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Symptoms Treated</h3>
            <div className="flex flex-wrap gap-2">
              {med.symptoms.map(s => (
                <span
                  key={s}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                    matchingSymptoms.includes(s)
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {matchingSymptoms.includes(s) ? '✓ ' : ''}{s}
                </span>
              ))}
            </div>
          </div>

          {/* Dosage */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <h3 className="font-bold text-blue-900 flex items-center gap-2 mb-2">
              <Pill className="w-5 h-5 text-blue-600" />
              Dosage
            </h3>
            <p className="text-sm text-blue-800">{med.dosage}</p>
          </div>

          {/* How to Take */}
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
            <h3 className="font-bold text-purple-900 flex items-center gap-2 mb-2">
              <Info className="w-5 h-5 text-purple-600" />
              How to Take
            </h3>
            <p className="text-sm text-purple-800">{med.howToTake}</p>
          </div>

          {/* Side Effects */}
          <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
            <h3 className="font-bold text-orange-900 flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Side Effects
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {med.sideEffects.map(se => (
                <span key={se} className="text-sm text-orange-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
                  {se}
                </span>
              ))}
            </div>
          </div>

          {/* Precautions */}
          <div className="bg-red-50 rounded-xl p-4 border border-red-100">
            <h3 className="font-bold text-red-900 flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Precautions
            </h3>
            <ul className="space-y-1.5">
              {med.precautions.map(p => (
                <li key={p} className="text-sm text-red-800 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-1.5 flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-center">
            <p className="text-xs text-gray-500">
              ⚕️ <strong>Disclaimer:</strong> This information is for educational purposes only. Always consult a qualified healthcare professional before starting any medication.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
