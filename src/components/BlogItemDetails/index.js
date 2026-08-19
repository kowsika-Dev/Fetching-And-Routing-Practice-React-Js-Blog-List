// Write your JS code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'

import './index.css'

class BlogItemDetails extends Component {
  state = {
    blogItemData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getBlogsList()
  }

  getBlogsList = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const url = `https://apis.ccbp.in/blogs/${id}`

    const response = await fetch(url)
    const data = await response.json()
    const updatedBlogData = {
      id: data.id,
      title: data.title,
      imageUrl: data.image_url,
      avatarUrl: data.avatar_url,
      author: data.author,
      content: data.content,
    }
    this.setState({blogItemData: updatedBlogData, isLoading: false})
  }

  renderBlogItemDetails = () => {
    const {blogItemData} = this.state
    const {title, avatarUrl, imageUrl, author, content} = blogItemData

    return (
      <div>
        <h1 className="heading">{title}</h1>
        <div className="avatar-name-image-container">
          <img src={avatarUrl} alt={author} className="avatar-image" />
          <p>{author}</p>
        </div>
        <img src={imageUrl} alt={title} className="image-url" />
        <p>{content}</p>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state

    return (
      <div className="blog-list-item-container">
        {isLoading ? <Loader /> : this.renderBlogItemDetails()}
      </div>
    )
  }
}

export default BlogItemDetails
