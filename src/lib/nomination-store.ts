import { createReference, type NominationData } from "./nomination";

export interface StoredNomination {
  reference: string;
  submittedAt: string;
  status: "pending";
  data: NominationData;
  /** Names only. File contents are never written to the browser store. */
  attachments: string[];
}

/** Write side. Replace `nominations` with an API-backed version when a server exists. */
export interface NominationRepository {
  submit(data: NominationData, files: File[]): Promise<StoredNomination>;
  list(): StoredNomination[];
  remove(reference: string): void;
}

const KEY = "onext.nominations.v1";

function read(): StoredNomination[] {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export const nominations: NominationRepository = {
  async submit(data, files) {
    const record: StoredNomination = {
      reference: createReference(), submittedAt: new Date().toISOString(), status: "pending",
      data, attachments: files.map((f) => f.name),
    };
    localStorage.setItem(KEY, JSON.stringify([record, ...read()])); // throws when storage is full or blocked
    return record;
  },
  list: read,
  remove(reference) {
    localStorage.setItem(KEY, JSON.stringify(read().filter((n) => n.reference !== reference)));
  },
};
