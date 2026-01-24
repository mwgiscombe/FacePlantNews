export const filteredArticles= (state)=>{
    const term = state.search.searchTerm.toLowerCase()
    const minRating = Number(state.search.facePalmsRating)
    const hidden = state.articleActions.hidden

    return state.news.articles
        .filter(article=>{
            const matchesSearch =
                term === '' ||
                article.title.toLowerCase().includes(term) ||
                article.description.toLowerCase().includes(term)
            const matchesRating =
                minRating === 0 ||
                article.rating >= minRating
            const notHidden = 
                !hidden.some(h=> h.title === article.title)

            return matchesSearch && matchesRating && notHidden
        }
    )
}