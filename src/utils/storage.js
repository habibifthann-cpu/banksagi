import {
  INITIAL_DIGITAL_ACCOUNTS,
  INITIAL_DIGITAL_NOTIFICATIONS,
  INITIAL_DIGITAL_TRANSACTIONS,
} from '../data/initialDigitalState';

const STORAGE_KEY = 'banksagi_sim_v1';
const DIGITAL_STORAGE_KEY = 'banksagi_digital_v1';
const DIGITAL_STATE_VERSION = 2;

const DEFAULT_STATE = {
  version: 1,
  applications: [],
};

export function loadSimulationState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== 1) {
      return { ...DEFAULT_STATE };
    }
    return {
      version: 1,
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveSavingsApplication(application) {
  const current = loadSimulationState();
  const nextEntry = {
    id: `SIM-${Date.now().toString().slice(-6)}`,
    type: 'savings',
    createdAt: new Date().toISOString(),
    status: 'Tercatat & Menunggu Verifikasi',
    ...application,
  };
  const nextState = {
    ...current,
    applications: [nextEntry, ...current.applications].slice(0, 30),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Abaikan jika storage browser penuh/terbatas
  }

  return nextEntry;
}

export function getSavingsApplications() {
  return loadSimulationState().applications.filter((item) => item.type !== 'credit');
}

export function saveCreditApplication(application) {
  const current = loadSimulationState();
  const nextEntry = {
    id: `KRD-${Date.now().toString().slice(-6)}`,
    type: 'credit',
    createdAt: new Date().toISOString(),
    status: 'Terkirim — Menunggu Verifikasi',
    ...application,
  };
  const nextState = {
    ...current,
    applications: [nextEntry, ...current.applications].slice(0, 30),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Abaikan jika storage browser penuh/terbatas
  }

  return nextEntry;
}

export function getCreditApplications() {
  return loadSimulationState().applications.filter((item) => item.type === 'credit');
}

export function getInitialDigitalState() {
  return {
    version: DIGITAL_STATE_VERSION,
    activeAccountId: INITIAL_DIGITAL_ACCOUNTS[0].id,
    accounts: INITIAL_DIGITAL_ACCOUNTS.map((acc) => ({ ...acc })),
    transactions: INITIAL_DIGITAL_TRANSACTIONS.map((trx) => ({ ...trx })),
    notifications: INITIAL_DIGITAL_NOTIFICATIONS.map((n) => ({ ...n })),
  };
}

export function loadDigitalState() {
  try {
    const raw = window.localStorage.getItem(DIGITAL_STORAGE_KEY);
    if (!raw) return getInitialDigitalState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.accounts)) {
      return getInitialDigitalState();
    }

    if (parsed.version === 1) {
      const migratedAccounts = parsed.accounts.map((acc) =>
        acc.id === INITIAL_DIGITAL_ACCOUNTS[0].id
          ? { ...acc, balance: INITIAL_DIGITAL_ACCOUNTS[0].balance }
          : acc
      );
      return {
        version: DIGITAL_STATE_VERSION,
        activeAccountId: parsed.activeAccountId || INITIAL_DIGITAL_ACCOUNTS[0].id,
        accounts: migratedAccounts,
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        notifications: Array.isArray(parsed.notifications)
          ? parsed.notifications
          : INITIAL_DIGITAL_NOTIFICATIONS,
      };
    }

    if (parsed.version !== DIGITAL_STATE_VERSION) {
      return getInitialDigitalState();
    }

    return {
      version: DIGITAL_STATE_VERSION,
      activeAccountId: parsed.activeAccountId || INITIAL_DIGITAL_ACCOUNTS[0].id,
      accounts: parsed.accounts,
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : INITIAL_DIGITAL_NOTIFICATIONS,
    };
  } catch {
    return getInitialDigitalState();
  }
}

export function saveDigitalState(state) {
  try {
    window.localStorage.setItem(DIGITAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan jika storage penuh
  }
}

export function resetDigitalState() {
  const fresh = getInitialDigitalState();
  saveDigitalState(fresh);
  return fresh;
}
