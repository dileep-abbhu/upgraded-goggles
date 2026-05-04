import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsGrid3X3} from 'react-icons/bs'
import {BiCamera} from 'react-icons/bi'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class MyProfile extends Component {
  state = {
    profileData: {},
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getMyProfile()
  }

  getMyProfile = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')

    const url = 'https://apis.ccbp.in/insta-share/my-profile'
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      this.setState({
        profileData: data.profile,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div testid="loader" className="loader-container">
      <p>Loading...</p>
    </div>
  )

  renderFailureView = () => (
    <div className="failure-container">
      <img src="YOUR_FAILURE_VIEW_URL" alt="failure view" />
      <p>Something went wrong. Please try again</p>
      <button type="button" onClick={this.getMyProfile}>
        Try again
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {profileData} = this.state
    const {
      profile_pic: profilePic,
      user_name: userName,
      posts_count: postsCount,
      followers_count: followersCount,
      following_count: followingCount,
      user_id: userId,
      user_bio: userBio,
      stories,
      posts,
    } = profileData

    return (
      <div className="profile-container">
        <div className="profile-header">
          <img src={profilePic} alt="my profile" className="profile-pic" />
          <div className="profile-stats">
            <h1 className="user-name">{userName}</h1>
            <ul className="stats-list">
              <li>
                <span>{postsCount}</span> posts
              </li>
              <li>
                <span>{followersCount}</span> followers
              </li>
              <li>
                <span>{followingCount}</span> following
              </li>
            </ul>
            <p className="user-id">{userId}</p>
            <p className="user-bio">{userBio}</p>
          </div>
        </div>

        <ul className="stories-list">
          {stories.map(story => (
            <li key={story.id}>
              <img src={story.image} alt="my story" />
            </li>
          ))}
        </ul>

        <div className="posts-section">
          <div className="posts-header">
            <BsGrid3X3 />
            <h1>Posts</h1>
          </div>
          {posts.length > 0 ? (
            <ul className="posts-grid">
              {posts.map(post => (
                <li key={post.id}>
                  <img src={post.image} alt="my post" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="no-posts-container">
              <BiCamera />
              <h1>No Posts</h1>
            </div>
          )}
        </div>
      </div>
    )
  }

  render() {
    const {apiStatus} = this.state
    return (
      <>
        <Header />
        {apiStatus === apiStatusConstants.inProgress && this.renderLoader()}
        {apiStatus === apiStatusConstants.success && this.renderSuccessView()}
        {apiStatus === apiStatusConstants.failure && this.renderFailureView()}
      </>
    )
  }
}

export default MyProfile
