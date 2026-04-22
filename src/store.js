import { configureStore, createSlice } from '@reduxjs/toolkit';

// ── patients ──────────────────────────────────────────────────────────────────
const patientsSlice = createSlice({
  name: 'patients', initialState: [],
  reducers: {
    setPatients: (_, { payload }) => payload,
    addPatient: (state, { payload }) => { state.push(payload); },
    updatePatient: (state, { payload }) => {
      const i = state.findIndex(x => x.id === payload.id);
      if (i !== -1) Object.assign(state[i], payload);
    },
    deletePatient: (state, { payload }) => state.filter(x => x.id !== payload),
  },
});

// ── appointments ──────────────────────────────────────────────────────────────
const appointmentsSlice = createSlice({
  name: 'appointments', initialState: [],
  reducers: {
    setAppointments: (_, { payload }) => payload,
    addAppointment: (state, { payload }) => { state.push(payload); },
    updateAppointment: (state, { payload }) => {
      const i = state.findIndex(x => x.id === payload.id);
      if (i !== -1) Object.assign(state[i], payload);
    },
    deleteAppointment: (state, { payload }) => state.filter(x => x.id !== payload),
  },
});

// ── doctors ───────────────────────────────────────────────────────────────────
const doctorsSlice = createSlice({
  name: 'doctors', initialState: [],
  reducers: {
    setDoctors: (_, { payload }) => payload,
    updateDoctor: (state, { payload }) => {
      const i = state.findIndex(x => x.id === payload.id);
      if (i !== -1) Object.assign(state[i], payload);
    },
  },
});

// ── records ───────────────────────────────────────────────────────────────────
const recordsSlice = createSlice({
  name: 'records', initialState: [],
  reducers: {
    setRecords: (_, { payload }) => payload,
    addRecord: (state, { payload }) => { state.push(payload); },
  },
});

// ── labResults ────────────────────────────────────────────────────────────────
const labResultsSlice = createSlice({
  name: 'labResults', initialState: [],
  reducers: {
    setLabResults: (_, { payload }) => payload,
    addLabResult: (state, { payload }) => { state.push(payload); },
    updateLabResult: (state, { payload }) => {
      const i = state.findIndex(x => x.id === payload.id);
      if (i !== -1) Object.assign(state[i], payload);
    },
  },
});

// ── prescriptions ─────────────────────────────────────────────────────────────
const prescriptionsSlice = createSlice({
  name: 'prescriptions', initialState: [],
  reducers: {
    setPrescriptions: (_, { payload }) => payload,
    addPrescription: (state, { payload }) => { state.push(payload); },
    updatePrescription: (state, { payload }) => {
      const i = state.findIndex(x => x.id === payload.id);
      if (i !== -1) Object.assign(state[i], payload);
    },
  },
});

// ── billing ───────────────────────────────────────────────────────────────────
const billingSlice = createSlice({
  name: 'billing', initialState: [],
  reducers: {
    setBilling: (_, { payload }) => payload,
    addInvoice: (state, { payload }) => { state.push(payload); },
    updateInvoice: (state, { payload }) => {
      const i = state.findIndex(x => x.id === payload.id);
      if (i !== -1) Object.assign(state[i], payload);
    },
  },
});

// ── messages ──────────────────────────────────────────────────────────────────
const messagesSlice = createSlice({
  name: 'messages', initialState: [],
  reducers: {
    setMessages: (_, { payload }) => payload,
    addMessage: (state, { payload }) => { state.unshift(payload); },
    markRead: (state, { payload }) => {
      const m = state.find(x => x.id === payload);
      if (m) m.read = true;
    },
  },
});

// ── beds ──────────────────────────────────────────────────────────────────────
const bedsSlice = createSlice({
  name: 'beds', initialState: [],
  reducers: {
    setBeds: (_, { payload }) => payload,
    updateBed: (state, { payload }) => {
      const i = state.findIndex(x => x.id === payload.id);
      if (i !== -1) Object.assign(state[i], payload);
    },
  },
});

// ── departments ───────────────────────────────────────────────────────────────
const departmentsSlice = createSlice({
  name: 'departments', initialState: [],
  reducers: {
    setDepartments: (_, { payload }) => payload,
  },
});

// ── inventory ─────────────────────────────────────────────────────────────────
const inventorySlice = createSlice({
  name: 'inventory', initialState: [],
  reducers: {
    setInventory: (_, { payload }) => payload,
    updateInventory: (state, { payload }) => {
      const i = state.findIndex(x => x.id === payload.id);
      if (i !== -1) Object.assign(state[i], payload);
    },
  },
});

// ── auditLog ──────────────────────────────────────────────────────────────────
const auditLogSlice = createSlice({
  name: 'auditLog', initialState: [],
  reducers: {
    setAuditLog: (_, { payload }) => payload,
    addAudit: (state, { payload }) => { state.unshift(payload); },
  },
});

// ── user ──────────────────────────────────────────────────────────────────────
const userSlice = createSlice({
  name: 'user',
  initialState: { id: 'D001', name: 'Dr. Sarah Chen', role: 'admin', specialty: 'General Medicine', avatar: 'SC', email: 'sarah.chen@medvault.in' },
  reducers: {
    setUser: (_, { payload }) => payload,
  },
});

// ── loading ───────────────────────────────────────────────────────────────────
const loadingSlice = createSlice({
  name: 'loading', initialState: false,
  reducers: {
    setLoading: (_, { payload }) => payload,
  },
});

// ── theme ─────────────────────────────────────────────────────────────────────
const themeSlice = createSlice({
  name: 'theme', initialState: 'dark',
  reducers: {
    setTheme: (_, { payload }) => payload,
  },
});

// ── store ─────────────────────────────────────────────────────────────────────
export const store = configureStore({
  reducer: {
    patients: patientsSlice.reducer,
    appointments: appointmentsSlice.reducer,
    doctors: doctorsSlice.reducer,
    records: recordsSlice.reducer,
    labResults: labResultsSlice.reducer,
    prescriptions: prescriptionsSlice.reducer,
    billing: billingSlice.reducer,
    messages: messagesSlice.reducer,
    beds: bedsSlice.reducer,
    departments: departmentsSlice.reducer,
    inventory: inventorySlice.reducer,
    auditLog: auditLogSlice.reducer,
    user: userSlice.reducer,
    loading: loadingSlice.reducer,
    theme: themeSlice.reducer,
  },
});

// ── exported action creators ──────────────────────────────────────────────────
export const actions = {
  patients: patientsSlice.actions,
  appointments: appointmentsSlice.actions,
  doctors: doctorsSlice.actions,
  records: recordsSlice.actions,
  labResults: labResultsSlice.actions,
  prescriptions: prescriptionsSlice.actions,
  billing: billingSlice.actions,
  messages: messagesSlice.actions,
  beds: bedsSlice.actions,
  departments: departmentsSlice.actions,
  inventory: inventorySlice.actions,
  auditLog: auditLogSlice.actions,
  user: userSlice.actions,
  loading: loadingSlice.actions,
  theme: themeSlice.actions,
};
