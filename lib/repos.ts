/** GitHub repo slugs that display under a product name on the site. */
export const REPO_ALIASES: Record<string, string> = {
  vault: 'sesh',
};

export function normalizeRepo(repo: string): string {
  const [owner, slug, ...rest] = repo.split('/');
  if (!slug || rest.length) return repo;
  const aliased = REPO_ALIASES[slug] ?? slug;
  return `${owner}/${aliased}`;
}

export function displayRepoSlug(repo: string): string {
  const slug = repo.split('/')[1] ?? repo;
  return REPO_ALIASES[slug] ?? slug;
}
