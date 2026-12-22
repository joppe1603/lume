import { ingredientChoices } from '@/lib/collectie/ingredientkeuze'
import { products, productUrl } from '@/lib/collectie'
import { hasOffer } from '@/lib/collectie/store'
import { questions } from '@/lib/collectie/productvragen'
import { getAllPosts, journalQuestions } from '@/lib/journal'
import { comparisonQuestions } from '@/lib/seo-pages'
import { helpTopics } from '../vragen'

export const dynamic = 'force-static'

export function GET() {
  const rows = [
    ...helpTopics().flatMap(topic => topic.questions.map(({ q }, i) =>
      [topic.title, q, '#vraag-' + topic.id + '-' + i])),
    ...ingredientChoices.map(({ question, id, term }) =>
      ['Ingrediënten · ' + term, question, '/ingredients#' + id]),
    ...getAllPosts().flatMap(post => journalQuestions(post.body).map(({ id, q }) =>
      [post.title, q, '/journal/' + post.slug + '#' + id])),
    ...comparisonQuestions().flatMap(page => page.questions.map(({ id, q }) =>
      [page.title, q, page.path + '#' + id])),
    ...products.flatMap(p => questions(p).map(({ name, id }) =>
      [p.name + (hasOffer(p) ? '' : ' · Gids'), name, productUrl(p) + '#' + id])),
  ]
  return Response.json(rows, { headers: {
    'X-Robots-Tag': 'noindex',
    'Cache-Control': 'public, max-age=300',
  } })
}
