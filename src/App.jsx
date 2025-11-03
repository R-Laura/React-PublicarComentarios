import CommentCard from './components/CommentCard'
import CommentForm from './components/CommentForm'
import Spinner from './components/Spinner'
import useFetch from './hooks/useFetch'

function App() {
  const [comments, setComments, loading, error] = useFetch('https://jsonplaceholder.typicode.com/comments')

  if (loading) {
    return <Spinner />
  }
  if (error) {
    return <p>Something went wrong...</p>
  }
  const handleNewComment = (comment) => {
    setComments(prev => [comment, ...prev]);
  }
  return (
    <>
      <main>
        <h1>Publish your comment</h1>
        <CommentForm onNewComment={handleNewComment} />
        <section>
          {comments.map(comment => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </section>
      </main>
    </>
  )
}

export default App
