// LocalStorage-based database for Med AI Assistant
// Simulates a real database with persistent storage

export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
  phone: string;
  createdAt: string;
}

export interface MedicalProfile {
  userId: string;
  age: string;
  gender: string;
  bloodGroup: string;
  height: string;
  weight: string;
  allergies: string;
  chronicConditions: string;
  currentMedications: string;
  emergencyContact: string;
  emergencyPhone: string;
  lastUpdated: string;
}

const DB_KEYS = {
  USERS: 'medai_users',
  PROFILES: 'medai_profiles',
  CURRENT_USER: 'medai_current_user',
};

function getCollection<T>(key: string): T[] {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

function setCollection<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

// User operations
export function registerUser(user: Omit<User, 'id' | 'createdAt'>): { success: boolean; message: string } {
  const users = getCollection<User>(DB_KEYS.USERS);
  const exists = users.find(u => u.email === user.email);
  if (exists) return { success: false, message: 'Email already registered.' };
  
  const newUser: User = {
    ...user,
    id: 'user_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9),
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  setCollection(DB_KEYS.USERS, users);
  return { success: true, message: 'Registration successful!' };
}

export function loginUser(email: string, password: string): { success: boolean; message: string; user?: User } {
  const users = getCollection<User>(DB_KEYS.USERS);
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return { success: false, message: 'Invalid email or password.' };
  localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(user));
  return { success: true, message: 'Login successful!', user };
}

export function getCurrentUser(): User | null {
  const data = localStorage.getItem(DB_KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
}

export function logoutUser(): void {
  localStorage.removeItem(DB_KEYS.CURRENT_USER);
}

export function updateUser(updatedUser: User): void {
  const users = getCollection<User>(DB_KEYS.USERS);
  const idx = users.findIndex(u => u.id === updatedUser.id);
  if (idx !== -1) {
    users[idx] = updatedUser;
    setCollection(DB_KEYS.USERS, users);
    localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
  }
}

// Medical Profile operations
export function saveMedicalProfile(profile: MedicalProfile): void {
  const profiles = getCollection<MedicalProfile>(DB_KEYS.PROFILES);
  const idx = profiles.findIndex(p => p.userId === profile.userId);
  if (idx !== -1) {
    profiles[idx] = { ...profile, lastUpdated: new Date().toISOString() };
  } else {
    profiles.push({ ...profile, lastUpdated: new Date().toISOString() });
  }
  setCollection(DB_KEYS.PROFILES, profiles);
}

export function getMedicalProfile(userId: string): MedicalProfile | null {
  const profiles = getCollection<MedicalProfile>(DB_KEYS.PROFILES);
  return profiles.find(p => p.userId === userId) || null;
}
