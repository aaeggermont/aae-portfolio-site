import { db } from "@/firebase";
import { doc, onSnapshot } from "firebase/firestore";

import { FUTURE_MARINE_SCIENCE_PROJECT_KEY } from "@/app/projects/future-marine-science/projectIds";
import type { FutureMarineScienceDataProjectDocument } from "@/scripts/project-11.data";

export const FUTURE_MARINE_SCIENCE_COLLECTION = "projects_content";

export type FutureMarineScienceProjectDocument = FutureMarineScienceDataProjectDocument;

const NESTED_ARRAY_WRAPPER_KEY = "__firestoreNestedArray";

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

export function subscribeFutureMarineScienceProject(
  onData: (project: FutureMarineScienceProjectDocument) => void,
  onError: (error: Error) => void,
): () => void {
  const docRef = doc(
    db,
    FUTURE_MARINE_SCIENCE_COLLECTION,
    FUTURE_MARINE_SCIENCE_PROJECT_KEY,
  );

  return onSnapshot(
    docRef,
    (snap) => {
      try {
        if (!snap.exists()) {
          throw new Error(
            `Missing Firestore document: ${FUTURE_MARINE_SCIENCE_COLLECTION}/${FUTURE_MARINE_SCIENCE_PROJECT_KEY}`,
          );
        }

        const payload = snap.data() as { content?: unknown };
        const content = payload?.content;
        if (!content) {
          throw new Error(
            `Missing 'content' field in ${FUTURE_MARINE_SCIENCE_COLLECTION}/${FUTURE_MARINE_SCIENCE_PROJECT_KEY}`,
          );
        }

        onData(decodeFirestoreNestedArrays(content) as FutureMarineScienceProjectDocument);
      } catch (err) {
        onError(err instanceof Error ? err : new Error("Unknown snapshot parsing error"));
      }
    },
    (firestoreError) => {
      onError(
        firestoreError instanceof Error
          ? firestoreError
          : new Error("Firestore subscription failed"),
      );
    },
  );
}
