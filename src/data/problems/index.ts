import type { Problem } from "../types";
import { advancedGraphs } from "./advanced-graphs";
import { arraysHashing } from "./arrays-hashing";
import { backtracking } from "./backtracking";
import { binarySearch } from "./binary-search";
import { bitManipulation } from "./bit-manipulation";
import { dp1d } from "./dp-1d";
import { dp2d } from "./dp-2d";
import { graphs } from "./graphs";
import { greedy } from "./greedy";
import { heap } from "./heap";
import { intervals } from "./intervals";
import { linkedList } from "./linked-list";
import { mathGeometry } from "./math-geometry";
import { slidingWindow } from "./sliding-window";
import { stack } from "./stack";
import { trees } from "./trees";
import { tries } from "./tries";
import { twoPointers } from "./two-pointers";

/** The NeetCode 150 seed deck, in roadmap order. */
export const SEED_PROBLEMS: Problem[] = [
  ...arraysHashing,
  ...twoPointers,
  ...slidingWindow,
  ...stack,
  ...binarySearch,
  ...linkedList,
  ...trees,
  ...heap,
  ...backtracking,
  ...tries,
  ...graphs,
  ...advancedGraphs,
  ...dp1d,
  ...dp2d,
  ...greedy,
  ...intervals,
  ...mathGeometry,
  ...bitManipulation,
];
