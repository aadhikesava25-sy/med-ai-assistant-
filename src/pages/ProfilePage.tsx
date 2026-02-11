import { useState, useEffect } from 'react';
import { User, Mail, Phone, Calendar, Save, Edit3, Heart, FileText, AlertCircle, CheckCircle, Activity } from 'lucide-react';
import { type User as UserType, getMedicalProfile, saveMedicalProfile, updateUser, type MedicalProfile } from '../db/database';

interface ProfilePageProps {
  user: UserType;
}

export function ProfilePage({ user }: ProfilePageProps) {
  const [editMode, setEditMode] = useState(false);
  const [editMedical, setEditMedical] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  // User info
  const [fullName, setFullName] = useState(user.fullName);
  const [email] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);

  // Medical profile
  const [medProfile, setMedProfile] = useState<MedicalProfile>({
    userId: user.id,
    age: '',
    gender: '',
    bloodGroup: '',
    height: '',
    weight: '',
    allergies: '',
    chronicConditions: '',
    currentMedications: '',
    emergencyContact: '',
    emergencyPhone: '',
    lastUpdated: '',
  });

  useEffect(() => {
    const profile = getMedicalProfile(user.id);
    if (profile) {
      setMedProfile(profile);
    }
  }, [user.id]);

  const showMessage = (msg: string, type: 'success' | 'error') => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleSaveProfile = () => {
    updateUser({ ...user, fullName, phone });
    setEditMode(false);
    showMessage('Profile updated successfully!', 'success');
  };

  const handleSaveMedical = () => {
    saveMedicalProfile(medProfile);
    setEditMedical(false);
    showMessage('Medical report saved to database!', 'success');
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const genders = ['Male', 'Female', 'Other', 'Prefer not to say'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
            <User className="w-5 h-5 text-white" />
          </div>
          My Profile
        </h1>
        <p className="text-gray-500 mt-2">Manage your personal information and medical records</p>
      </div>

      {/* Notification */}
      {message && (
        <div className={`mb-6 p-4 rounded-xl flex items-center gap-2 text-sm font-medium ${
          messageType === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {messageType === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          {message}
        </div>
      )}

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-8 text-white">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl font-bold border-2 border-white/30">
              {fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{fullName}</h2>
              <p className="text-emerald-100 flex items-center gap-2 mt-1">
                <Mail className="w-4 h-4" /> {email}
              </p>
              <p className="text-emerald-100 flex items-center gap-2 mt-0.5">
                <Calendar className="w-4 h-4" /> Member since {new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <User className="w-5 h-5 text-emerald-500" />
              Personal Information
            </h3>
            <button
              onClick={() => {
                if (editMode) handleSaveProfile();
                else setEditMode(true);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                editMode
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-200'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {editMode ? <><Save className="w-4 h-4" /> Save</> : <><Edit3 className="w-4 h-4" /> Edit</>}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Full Name</label>
              {editMode ? (
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              ) : (
                <p className="text-gray-900 font-medium py-2.5">{fullName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Email Address</label>
              <p className="text-gray-900 font-medium py-2.5 flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400" />
                {email}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Phone Number</label>
              {editMode ? (
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              ) : (
                <p className="text-gray-900 font-medium py-2.5 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {phone || 'Not provided'}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">Account ID</label>
              <p className="text-gray-500 text-xs py-2.5 font-mono">{user.id}</p>
            </div>
          </div>

          {editMode && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => { setEditMode(false); setFullName(user.fullName); setPhone(user.phone); }}
                className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 mr-2"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Medical Report */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-500" />
              Medical Report
            </h3>
            <div className="flex items-center gap-2">
              {medProfile.lastUpdated && (
                <span className="text-xs text-gray-400">
                  Last updated: {new Date(medProfile.lastUpdated).toLocaleDateString()}
                </span>
              )}
              <button
                onClick={() => {
                  if (editMedical) handleSaveMedical();
                  else setEditMedical(true);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  editMedical
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {editMedical ? <><Save className="w-4 h-4" /> Save to Database</> : <><Edit3 className="w-4 h-4" /> Edit Report</>}
              </button>
            </div>
          </div>

          {/* Medical Info Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Age */}
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-500">Age</label>
              {editMedical ? (
                <input
                  type="number"
                  value={medProfile.age}
                  onChange={e => setMedProfile({ ...medProfile, age: e.target.value })}
                  placeholder="Enter your age"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              ) : (
                <p className="text-gray-900 font-medium py-2.5">{medProfile.age || 'Not provided'}</p>
              )}
            </div>

            {/* Gender */}
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-500">Gender</label>
              {editMedical ? (
                <select
                  value={medProfile.gender}
                  onChange={e => setMedProfile({ ...medProfile, gender: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                >
                  <option value="">Select Gender</option>
                  {genders.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              ) : (
                <p className="text-gray-900 font-medium py-2.5">{medProfile.gender || 'Not provided'}</p>
              )}
            </div>

            {/* Blood Group */}
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-500">Blood Group</label>
              {editMedical ? (
                <select
                  value={medProfile.bloodGroup}
                  onChange={e => setMedProfile({ ...medProfile, bloodGroup: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                >
                  <option value="">Select Blood Group</option>
                  {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              ) : (
                <p className="text-gray-900 font-medium py-2.5">{medProfile.bloodGroup || 'Not provided'}</p>
              )}
            </div>

            {/* Height */}
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-500">Height (cm)</label>
              {editMedical ? (
                <input
                  type="text"
                  value={medProfile.height}
                  onChange={e => setMedProfile({ ...medProfile, height: e.target.value })}
                  placeholder="e.g., 175 cm"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              ) : (
                <p className="text-gray-900 font-medium py-2.5">{medProfile.height || 'Not provided'}</p>
              )}
            </div>

            {/* Weight */}
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-500">Weight (kg)</label>
              {editMedical ? (
                <input
                  type="text"
                  value={medProfile.weight}
                  onChange={e => setMedProfile({ ...medProfile, weight: e.target.value })}
                  placeholder="e.g., 70 kg"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              ) : (
                <p className="text-gray-900 font-medium py-2.5">{medProfile.weight || 'Not provided'}</p>
              )}
            </div>

            {/* Emergency Contact */}
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-500">Emergency Contact</label>
              {editMedical ? (
                <input
                  type="text"
                  value={medProfile.emergencyContact}
                  onChange={e => setMedProfile({ ...medProfile, emergencyContact: e.target.value })}
                  placeholder="Contact person name"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              ) : (
                <p className="text-gray-900 font-medium py-2.5">{medProfile.emergencyContact || 'Not provided'}</p>
              )}
            </div>

            {/* Emergency Phone */}
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-500">Emergency Phone</label>
              {editMedical ? (
                <input
                  type="tel"
                  value={medProfile.emergencyPhone}
                  onChange={e => setMedProfile({ ...medProfile, emergencyPhone: e.target.value })}
                  placeholder="Emergency phone number"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              ) : (
                <p className="text-gray-900 font-medium py-2.5">{medProfile.emergencyPhone || 'Not provided'}</p>
              )}
            </div>
          </div>

          {/* Text Areas */}
          <div className="mt-6 space-y-4">
            {/* Allergies */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                Known Allergies
              </label>
              {editMedical ? (
                <textarea
                  value={medProfile.allergies}
                  onChange={e => setMedProfile({ ...medProfile, allergies: e.target.value })}
                  placeholder="List any known allergies (e.g., Penicillin, Peanuts, Dust)"
                  rows={2}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm resize-none"
                />
              ) : (
                <p className="text-gray-900 py-2.5 text-sm bg-orange-50 px-4 rounded-xl border border-orange-100">
                  {medProfile.allergies || 'No allergies recorded'}
                </p>
              )}
            </div>

            {/* Chronic Conditions */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center gap-2">
                <Activity className="w-4 h-4 text-red-500" />
                Chronic Conditions
              </label>
              {editMedical ? (
                <textarea
                  value={medProfile.chronicConditions}
                  onChange={e => setMedProfile({ ...medProfile, chronicConditions: e.target.value })}
                  placeholder="List any chronic conditions (e.g., Diabetes, Hypertension, Asthma)"
                  rows={2}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm resize-none"
                />
              ) : (
                <p className="text-gray-900 py-2.5 text-sm bg-red-50 px-4 rounded-xl border border-red-100">
                  {medProfile.chronicConditions || 'No chronic conditions recorded'}
                </p>
              )}
            </div>

            {/* Current Medications */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-500" />
                Current Medications
              </label>
              {editMedical ? (
                <textarea
                  value={medProfile.currentMedications}
                  onChange={e => setMedProfile({ ...medProfile, currentMedications: e.target.value })}
                  placeholder="List any current medications you are taking"
                  rows={2}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm resize-none"
                />
              ) : (
                <p className="text-gray-900 py-2.5 text-sm bg-blue-50 px-4 rounded-xl border border-blue-100">
                  {medProfile.currentMedications || 'No current medications recorded'}
                </p>
              )}
            </div>
          </div>

          {editMedical && (
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setEditMedical(false)}
                className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveMedical}
                className="flex items-center gap-2 px-6 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-semibold hover:bg-emerald-600 shadow-lg shadow-emerald-200 transition-all"
              >
                <Save className="w-4 h-4" />
                Save Medical Report
              </button>
            </div>
          )}

          {/* Database indicator */}
          <div className="mt-6 bg-gray-50 rounded-xl p-3 border border-gray-200 flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs text-gray-500">
              Data stored securely in local database • Auto-synced on save
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
