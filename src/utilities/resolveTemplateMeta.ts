import type { Article, Page } from '@/payload-types'

/**
 * Resolves template variables like {{article.title}} in SEO meta fields.
 * Used when article detail pages inherit SEO from the template page.
 */
export function resolveTemplateMeta(
  templateMeta: NonNullable<Page['meta']>,
  article: Article,
): Page['meta'] {
  return {
    ...templateMeta,
    title: templateMeta.title ? resolveTemplateString(templateMeta.title, article) : undefined,
    description: templateMeta.description
      ? resolveTemplateString(templateMeta.description, article)
      : undefined,
    // image is a relation, not a string — pass through as-is
    image: templateMeta.image,
  }
}

/**
 * Replaces {{article.fieldName}} placeholders in a string with actual article values.
 * Supports: {{article.title}}, {{article.publishedAt}}, {{article.category}}
 */
function resolveTemplateString(template: string, article: Article): string {
  return template.replace(/\{\{article\.(\w+)\}\}/g, (_match, field: string) => {
    switch (field) {
      case 'title':
        return article.title || ''
      case 'publishedAt':
        return article.publishedAt
          ? new Date(article.publishedAt).toLocaleDateString()
          : ''
      case 'category':
        if (article.category && typeof article.category === 'object') {
          return article.category.title || ''
        }
        return ''
      default:
        return ''
    }
  })
}
