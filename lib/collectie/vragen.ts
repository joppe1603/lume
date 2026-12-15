import face from './vragen/gezicht.json'
import care from './vragen/verzorging.json'
import rest from './vragen/sets.json'

const questions = new Map(Object.entries({ ...face, ...care, ...rest }))

export function buyerQuestion(slug: string) {
  return questions.get(slug)
}
