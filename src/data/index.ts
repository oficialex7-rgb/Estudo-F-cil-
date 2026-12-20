import { LearningModule, LearningTopic, RichQuestion } from '../types';
import { MATH_MODULES } from './mathModules';
import { MATH_QUESTIONS } from './mathQuestions';
import { PHYSICS_MODULES } from './physicsModules';
import { PHYSICS_QUESTIONS } from './physicsQuestions';

export type EnhancedSubject = 'Matemática' | 'Física';

export function isEnhancedSubject(subject: string): subject is EnhancedSubject {
  return subject === 'Matemática' || subject === 'Física';
}

export function getModulesForSubject(subject: EnhancedSubject): LearningModule[] {
  return subject === 'Matemática' ? MATH_MODULES : PHYSICS_MODULES;
}

export function getQuestionsForSubject(subject: EnhancedSubject): RichQuestion[] {
  return subject === 'Matemática' ? MATH_QUESTIONS : PHYSICS_QUESTIONS;
}

export function getAllTopicsForSubject(subject: EnhancedSubject): LearningTopic[] {
  return getModulesForSubject(subject).flatMap((m) => m.topics);
}

export function getTopicById(subject: EnhancedSubject, topicId: string): LearningTopic | undefined {
  return getAllTopicsForSubject(subject).find((t) => t.id === topicId);
}

export function getModuleById(subject: EnhancedSubject, moduleId: string): LearningModule | undefined {
  return getModulesForSubject(subject).find((m) => m.id === moduleId);
}

export { MATH_MODULES, MATH_QUESTIONS, PHYSICS_MODULES, PHYSICS_QUESTIONS };
