// Write your JS code here
import {Link} from 'react-router-dom'

import './index.css'

const BlogItem = props => {
  const {blogDetails} = props
  const {id, title, imageUrl, avatarUrl, author, topic} = blogDetails

  return (
    <Link to={`/blogs/${id}`}>
      <li className="list-content">
        <div className="list-card-container">
          <div>
            <img src={imageUrl} alt={title} className="image-url" />
          </div>
          <div>
            <h1 className="topic">{topic}</h1>
            <p className="title">{title}</p>
            <div className="author-details-container">
              <img src={avatarUrl} alt={author} className="author-image" />
              <p className="author-name">{author}</p>
            </div>
          </div>
        </div>
      </li>
    </Link>
  )
}

export default BlogItem
