import { db } from "@/firebase";
import { doc, getDoc, onSnapshot } from "firebase/firestore";

import {
  DCL_RMS_PREVIEW_PROJECT_KEY,
  dclRevenueManagementDataProject,
  type DclRevenueManagementDataProjectDocument,
} from "@/scripts/dcl-revenue-management.data";

const COLLECTION = "projects_content";
const DEFAULT_PROJECT_KEY =
  dclRevenueManagementDataProject.project.projectKey ?? DCL_RMS_PREVIEW_PROJECT_KEY;
const NESTED_ARRAY_WRAPPER_KEY = "__firestoreNestedArray";

export type DclRevenueManagementProjectDocument =
  DclRevenueManagementDataProjectDocument;

function decodeFirestoreNestedArrays(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(decodeFirestoreNestedArrays);
  }

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const wrappedArray = record[NESTED_ARRAY_WRAPPER_KEY];

    if (Array.isArray(wrappedArray)) {
      return wrappedArray.map(decodeFirestoreNestedArrays);
    }

    const decoded: Record<string, unknown> = {};
    for (const [key, nestedValue] of Object.entries(record)) {
      decoded[key] = decodeFirestoreNestedArrays(nestedValue);
    }
    return decoded;
  }

  return value;
}

export async function fetchDclRevenueManagementProject(
  projectKey = DEFAULT_PROJECT_KEY,
): Promise<DclRevenueManagementDataProjectDocument> {
  const docRef = doc(db, COLLECTION, projectKey);
  const snap = await getDoc(docRef);

  if (!snap.exists()) {
    throw new Error(`Missing Firestore document: ${COLLECTION}/${projectKey}`);
  }

  const payload = snap.data() as { content?: unknown };
  const content = payload?.content;

  if (!content) {
    throw new Error(`Missing 'content' field in ${COLLECTION}/${projectKey}`);
  }

  return decodeFirestoreNestedArrays(content) as DclRevenueManagementDataProjectDocument;
}

export function subscribeDclRevenueManagementProject(
  projectKey: string,
  onData: (project: DclRevenueManagementDataProjectDocument) => void,
  onError?: (error: Error) => void,
) {
  const docRef = doc(db, COLLECTION, projectKey);

  return onSnapshot(
    docRef,
    (snap) => {
      try {
        if (!snap.exists()) {
          throw new Error(`Missing Firestore document: ${COLLECTION}/${projectKey}`);
        }

        const payload = snap.data() as { content?: unknown };
        const content = payload?.content;
        if (!content) {
          throw new Error(`Missing 'content' field in ${COLLECTION}/${projectKey}`);
        }

        onData(
          decodeFirestoreNestedArrays(content) as DclRevenueManagementDataProjectDocument,
        );
      } catch (err) {
        const parsedError =
          err instanceof Error ? err : new Error("Unknown snapshot parsing error");
        onError?.(parsedError);
      }
    },
    (firestoreError) => {
      onError?.(firestoreError as Error);
    },
  );
}
