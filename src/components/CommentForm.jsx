import useInput from "../hooks/useInput"
import axios from 'axios'

export default function CommentForm({ onNewComment }) {
    const [name, handleName, resetName] = useInput();
    const [email, handleEmail, resetEmail] = useInput();
    const [comment, handleComment, resetComment] = useInput();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (name === '' || email === '' || comment === '') {
            alert('Please fill in all the fields 🙏')
        }
        else {
            const url = 'https://jsonplaceholder.typicode.com/comments'
            const payload = {
                name,
                email,
                body: comment
            }
            axios.post(url, payload)
                .then(function (response) {
                    console.log(response);
                    onNewComment(response.data);
                    resetName()
                    resetEmail()
                    resetComment()
                })
                .catch(function (error) {
                    console.log(error);
                });
        }

    }
    return (

        <section className="comment-form">
            <form onSubmit={handleSubmit}>
                <input type="text" value={name} onChange={handleName} placeholder="Name" />
                <input type="text" value={email} onChange={handleEmail} placeholder="Email" />
                <input type="text" value={comment} onChange={handleComment} placeholder="Comment" />
                <button type="submit">Send</button>
            </form>
        </section>
    )
}
