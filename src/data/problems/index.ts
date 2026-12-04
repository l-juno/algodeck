import type { Problem } from "../types";
import { arraysHashing } from "./arrays-hashing";
import { twoPointers } from "./two-pointers";

/** The NeetCode 150 seed deck, in roadmap order. Categories are added as they're written. */
export const SEED_PROBLEMS: Problem[] = [...arraysHashing, ...twoPointers];
