import { apiClient } from './client'
import {
  BookDetail,
  BookSummary,
  CategorySummary,
  PageMeta,
  PublisherSummary,
  Review,
  ReviewRequest,
  AuthorDetail,
} from '@/types'

export interface BookSearchParams {
  q?: string
  categoryId?: number
  publisherId?: number
  language?: string
  format?: string
  minPrice?: number
  maxPrice?: number
  sort?: string
  page?: number
  size?: number
  pin?: string
}

export const catalogApi = {
  getBooks: async (params: BookSearchParams): Promise<PageMeta<BookSummary>> => {
    const res = await apiClient.get<PageMeta<BookSummary>>('/books', { params })
    return res.data
  },

  getBookBySlug: async (slug: string, pin?: string): Promise<BookDetail> => {
    const res = await apiClient.get<BookDetail>(`/books/${slug}`, {
      params: pin ? { pin } : undefined,
    })
    return res.data
  },

  getRelatedBooks: async (id: number, size = 5): Promise<BookSummary[]> => {
    const res = await apiClient.get<BookSummary[]>(`/books/${id}/related`, {
      params: { size },
    })
    return res.data
  },

  getCategories: async (): Promise<CategorySummary[]> => {
    const res = await apiClient.get<CategorySummary[]>('/categories')
    return res.data
  },

  getPublishers: async (): Promise<PublisherSummary[]> => {
    const res = await apiClient.get<PublisherSummary[]>('/publishers')
    return res.data
  },

  getAuthorBySlug: async (slug: string): Promise<AuthorDetail> => {
    const res = await apiClient.get<AuthorDetail>(`/authors/${slug}`)
    return res.data
  },

  followAuthor: async (id: number): Promise<void> => {
    await apiClient.post(`/authors/${id}/follow`)
  },

  unfollowAuthor: async (id: number): Promise<void> => {
    await apiClient.delete(`/authors/${id}/follow`)
  },

  getFollowedAuthors: async (): Promise<AuthorDetail[]> => {
    const res = await apiClient.get<AuthorDetail[]>('/authors/followed')
    return res.data
  },

  getReviews: async (bookId: number): Promise<Review[]> => {
    const res = await apiClient.get<Review[]>(`/books/${bookId}/reviews`)
    return res.data
  },

  addReview: async (bookId: number, data: ReviewRequest): Promise<Review> => {
    const res = await apiClient.post<Review>(`/books/${bookId}/reviews`, data)
    return res.data
  },
}
