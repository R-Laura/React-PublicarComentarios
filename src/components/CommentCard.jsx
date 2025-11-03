import userImage from '../assets/user-icon.png'

export default function CommentCard({ comment }) {
  return (
    <article className="card">
      <div className="user-card">
        <img className="user-icon" src={userImage} alt="user-icon" />
        <h4>{comment.email}</h4>
      </div>
      <p className="user-comment">{comment.body}</p>
    </article>
  )
}
