import {Component} from 'react'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import Header from '../Header'
import PostItem from '../PostItem'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    storiesList: [],
    postsList: [],
    searchList: [],
    storiesApiStatus: apiStatusConstants.initial,
    postsApiStatus: apiStatusConstants.initial,
    searchApiStatus: apiStatusConstants.initial,
    searchInput: '',
    isSearchActive: false,
  }

  componentDidMount() {
    this.getUserStories()
    this.getPosts()
  }

  getUserStories = async () => {
    this.setState({storiesApiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(
      'https://apis.ccbp.in/insta-share/stories',
      options,
    )
    if (response.ok === true) {
      const data = await response.json()
      this.setState({
        storiesList: data.users_stories,
        storiesApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({storiesApiStatus: apiStatusConstants.failure})
    }
  }

  getPosts = async () => {
    this.setState({postsApiStatus: apiStatusConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(
      'https://apis.ccbp.in/insta-share/posts',
      options,
    )
    if (response.ok === true) {
      const data = await response.json()
      this.setState({
        postsList: data.posts,
        postsApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({postsApiStatus: apiStatusConstants.failure})
    }
  }

  getSearchResults = async searchInput => {
    if (searchInput === '') {
      this.setState({
        isSearchActive: false,
        searchList: [],
        searchApiStatus: apiStatusConstants.initial,
      })
      return
    }

    this.setState({
      isSearchActive: true,
      searchApiStatus: apiStatusConstants.inProgress,
      searchInput,
    })

    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }
    const response = await fetch(
      `https://apis.ccbp.in/insta-share/posts?search=${searchInput}`,
      options,
    )

    if (response.ok === true) {
      const data = await response.json()
      this.setState({
        searchList: data.posts,
        searchApiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({searchApiStatus: apiStatusConstants.failure})
    }
  }

  renderLoader = () => (
    <div testid="loader" className="loader-container">
      Loading...
    </div>
  )

  renderStoriesFailure = () => (
    <div className="failure-view">
      <img
        src="https://res.cloudinary.com/dmpahguyq/image/upload/v1777886990/erroring_2_weih5t.png"
        alt="failure view"
      />
      <p>Something went wrong. Please try again</p>
      <button type="button" onClick={this.getUserStories}>
        Try again
      </button>
    </div>
  )

  renderPostsFailure = () => (
    <div className="failure-view">
      <img
        src="https://res.cloudinary.com/dmpahguyq/image/upload/v1777886990/erroring_2_weih5t.png"
        alt="failure view"
      />
      <p>Something went wrong. Please try again</p>
      <button type="button" onClick={this.getPosts}>
        Try again
      </button>
    </div>
  )

  renderSearchFailure = () => {
    const {searchInput} = this.state
    return (
      <div className="failure-view">
        <img
          src="https://res.cloudinary.com/dmpahguyq/image/upload/v1777886990/erroring_2_weih5t.png"
          alt="failure view"
        />
        <p>Something went wrong. Please try again</p>
        <button
          type="button"
          onClick={() => this.getSearchResults(searchInput)}
        >
          Try again
        </button>
      </div>
    )
  }

  renderStoriesSuccess = () => {
    const {storiesList} = this.state
    const settings = {
      dots: false,
      infinite: false,
      speed: 500,
      slidesToShow: 4,
      slidesToScroll: 1,
    }
    return (
      <div className="stories-container">
        <Slider {...settings}>
          {storiesList.map(story => (
            <div key={story.user_id} className="story-item">
              <img src={story.story_url} alt="user story" />
              <p>{story.user_name}</p>
            </div>
          ))}
        </Slider>
      </div>
    )
  }

  renderPostsSuccess = () => {
    const {postsList} = this.state
    return (
      <ul className="posts-list">
        {postsList.map(post => (
          <PostItem key={post.post_id} postDetails={post} />
        ))}
      </ul>
    )
  }

  renderSearchSuccess = () => {
    const {searchList} = this.state
    if (searchList.length === 0) {
      return (
        <div className="search-not-found">
          <img
            src="https://assets.ccbp.in/frontend/react-js/insta-share-search-not-found-img.png"
            alt="search not found"
          />
          <h1>Search Not Found</h1>
          <p>Try different keyword or search again</p>
        </div>
      )
    }
    return (
      <div className="search-results-container">
        <h1>Search Results</h1>
        <ul className="posts-list">
          {searchList.map(post => (
            <PostItem key={post.post_id} postDetails={post} />
          ))}
        </ul>
      </div>
    )
  }

  renderHomeView = () => {
    const {storiesApiStatus, postsApiStatus} = this.state
    return (
      <>
        {storiesApiStatus === apiStatusConstants.inProgress &&
          this.renderLoader()}
        {storiesApiStatus === apiStatusConstants.success &&
          this.renderStoriesSuccess()}
        {storiesApiStatus === apiStatusConstants.failure &&
          this.renderStoriesFailure()}

        {postsApiStatus === apiStatusConstants.inProgress &&
          this.renderLoader()}
        {postsApiStatus === apiStatusConstants.success &&
          this.renderPostsSuccess()}
        {postsApiStatus === apiStatusConstants.failure &&
          this.renderPostsFailure()}
      </>
    )
  }

  renderSearchView = () => {
    const {searchApiStatus} = this.state
    switch (searchApiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderSearchSuccess()
      case apiStatusConstants.failure:
        return this.renderSearchFailure()
      default:
        return null
    }
  }

  render() {
    const {isSearchActive} = this.state
    return (
      <>
        <Header getSearchResults={this.getSearchResults} />
        <div className="home-container">
          {isSearchActive ? this.renderSearchView() : this.renderHomeView()}
        </div>
      </>
    )
  }
}

export default Home
