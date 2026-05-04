import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsHeart, BsHeartFill} from 'react-icons/bs'
import {FaRegComment} from 'react-icons/fa'
import {BiShareAlt} from 'react-icons/bi'
import './index.css'

class PostItem extends Component {
  state = {
    isLiked: false,
    likesCount: 0,
  }

  componentDidMount() {
    const {postDetails} = this.props
    this.setState({
      likesCount: postDetails.likes_count,
    })
  }

  onClickLike = async () => {
    const {postDetails} = this.props
    const jwtToken = Cookies.get('jwt_token')
    const {isLiked} = this.state

    const url = `https://apis.ccbp.in/insta-share/posts/${postDetails.post_id}/like`
    const options = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify({like_status: !isLiked}),
    }

    const response = await fetch(url, options)
    if (response.ok) {
      this.setState(prevState => ({
        isLiked: !prevState.isLiked,
        likesCount: prevState.isLiked
          ? prevState.likesCount - 1
          : prevState.likesCount + 1,
      }))
    }
  }

  render() {
    const {postDetails} = this.props
    const {isLiked, likesCount} = this.state

    const {
      profile_pic: profilePic,
      user_name: userName,
      user_id: userId,
      post_details: postDetailsInfo,
      comments,
      created_at: createdAt,
    } = postDetails

    return (
      <li className="post-item-container">
        <div className="post-header">
          <img
            src={profilePic}
            alt="post author profile"
            className="post-profile-pic"
          />
          <Link to={`/users/${userId}`} className="post-user-name">
            <p>{userName}</p>
          </Link>
        </div>

        <img
          src={postDetailsInfo.image_url}
          alt="post"
          className="post-image"
        />

        <div className="post-actions">
          {isLiked ? (
            <button
              type="button"
              testid="unLikeIcon"
              onClick={this.onClickLike}
            >
              <BsHeartFill color="red" />
            </button>
          ) : (
            <button type="button" testid="likeIcon" onClick={this.onClickLike}>
              <BsHeart />
            </button>
          )}
          <button type="button">
            <FaRegComment />
          </button>
          <button type="button">
            <BiShareAlt />
          </button>
        </div>

        <p className="likes-count">{likesCount} likes</p>
        <p className="caption">{postDetailsInfo.caption}</p>

        <ul className="comments-list">
          {comments.map(comment => (
            <li key={comment.user_id}>
              <p>
                <span>{comment.user_name}</span> {comment.comment}
              </p>
            </li>
          ))}
        </ul>
        <p className="created-at">{createdAt}</p>
      </li>
    )
  }
}

export default PostItem
