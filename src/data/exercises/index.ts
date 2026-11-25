import { Exercise } from '../../types/curriculum';
import { MODULO_0_EXERCISES } from './modulo0';
import { MODULO_1_EXERCISES } from './modulo1';
import { MODULO_2_EXERCISES } from './modulo2';
import { MODULO_3_EXERCISES } from './modulo3';
import { MODULO_4_EXERCISES } from './modulo4';
import { MODULO_5_EXERCISES } from './modulo5';
import { MODULO_6_EXERCISES } from './modulo6';
import { MODULO_7_EXERCISES } from './modulo7';
import { MODULO_8_EXERCISES } from './modulo8';

export const ALL_EXERCISES: Exercise[] = [
  ...MODULO_0_EXERCISES,
  ...MODULO_1_EXERCISES,
  ...MODULO_2_EXERCISES,
  ...MODULO_3_EXERCISES,
  ...MODULO_4_EXERCISES,
  ...MODULO_5_EXERCISES,
  ...MODULO_6_EXERCISES,
  ...MODULO_7_EXERCISES,
  ...MODULO_8_EXERCISES,
];

export function getExercisesByModule(moduleId: string): Exercise[] {
  return ALL_EXERCISES.filter((e) => e.moduleId === moduleId).sort(
    (a, b) => a.order - b.order
  );
}

export function getExerciseById(id: string): Exercise | undefined {
  return ALL_EXERCISES.find((e) => e.id === id);
}

export function getAdjacentExercises(exercise: Exercise): {
  prev: Exercise | null;
  next: Exercise | null;
} {
  const inModule = getExercisesByModule(exercise.moduleId);
  const idx = inModule.findIndex((e) => e.id === exercise.id);
  const prev = idx > 0 ? inModule[idx - 1] : null;
  const next = idx >= 0 && idx < inModule.length - 1 ? inModule[idx + 1] : null;
  return { prev, next };
}
