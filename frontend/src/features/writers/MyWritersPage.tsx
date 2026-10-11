import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { catalogApi } from '@/api'

export default function MyWritersPage() {
  const queryClient = useQueryClient()

  const { data: authors = [], isLoading } = useQuery({
    queryKey: ['followedAuthors'],
    queryFn: () => catalogApi.getFollowedAuthors(),
  })

  const unfollowMutation = useMutation({
    mutationFn: (authorId: number) => catalogApi.unfollowAuthor(authorId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['followedAuthors'] })
    },
  })

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-accent border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="border-b border-border pb-3">
        <h1 className="font-serif text-2xl font-bold text-text-primary">My Writers</h1>
        <p className="text-xs text-text-muted mt-0.5">Authors and thinkers you are actively following</p>
      </div>

      {authors.length === 0 ? (
        <div className="text-center py-16 bg-surface rounded-lg border border-border space-y-3">
          <svg className="w-12 h-12 text-text-muted mx-auto opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <h3 className="text-base font-semibold text-text-primary">No authors followed yet</h3>
          <p className="text-xs text-text-muted">Follow authors on their book pages to track their new releases and works.</p>
          <Link to="/catalogue" className="inline-block mt-2 px-4 py-2 bg-accent text-white rounded text-xs font-semibold">
            Browse Catalogue
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {authors.map(author => (
            <div
              key={author.id}
              className="p-5 rounded-lg bg-surface border border-border flex items-start space-x-4 hover:bg-surface-raised transition-colors"
            >
              <img
                src={author.photoUrl || '/authors/amrita-kaur.svg'}
                alt={author.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-border flex-shrink-0"
              />
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-base font-bold text-text-primary">{author.name}</h3>
                  <button
                    onClick={() => unfollowMutation.mutate(author.id)}
                    className="px-2.5 py-1 rounded border border-border text-[11px] text-text-muted hover:text-red-400 hover:border-red-400/30 transition-colors"
                  >
                    Unfollow
                  </button>
                </div>
                {author.city && <p className="text-[11px] text-accent">Based in {author.city}</p>}
                <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
                  {author.bio || 'Prolific author and contributor.'}
                </p>
                <div className="pt-2">
                  <Link
                    to={`/catalogue?q=${encodeURIComponent(author.name)}`}
                    className="text-xs text-accent hover:underline font-medium"
                  >
                    View All Books by {author.name} →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
