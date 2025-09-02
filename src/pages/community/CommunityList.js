import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getPosts, likePost, unlikePost } from '../../redux/actions/postActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  Avatar,
  TextField,
  InputAdornment,
  CircularProgress,
  Divider,
  Chip,
  IconButton
} from '@mui/material';
import {
  Search,
  Add,
  ThumbUp,
  ThumbUpOutlined,
  Comment,
  AccessTime,
  Person
} from '@mui/icons-material';

const CommunityList = ({
  getPosts,
  likePost,
  unlikePost,
  post: { posts, loading },
  auth: { user }
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);

  useEffect(() => {
    getPosts();
  }, [getPosts]);

  useEffect(() => {
    if (posts) {
      setFilteredPosts(posts);
    }
  }, [posts]);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (term.trim() === '') {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(term) ||
          post.text.toLowerCase().includes(term) ||
          post.user?.name?.toLowerCase().includes(term) ||
          post.tags.some(tag => tag.toLowerCase().includes(term))
      );
      setFilteredPosts(filtered);
    }
  };

  const formatDate = (dateString) => {
    const now = new Date();
    const postDate = new Date(dateString);
    const diffTime = Math.abs(now - postDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));

    if (diffMinutes < 60) {
      return `${diffMinutes} ${diffMinutes === 1 ? 'minute' : 'minutes'} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
    } else if (diffDays < 7) {
      return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`;
    } else {
      return postDate.toLocaleDateString();
    }
  };

  const handleLike = (postId) => {
    const post = posts.find(p => p._id === postId);
    if (post.likes.some(like => like.user === user._id)) {
      unlikePost(postId);
    } else {
      likePost(postId);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Typography variant="h4" gutterBottom>
            Community
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Connect with fellow students for cab sharing, auto pooling, and more
          </Typography>
        </div>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to="/create-post"
          startIcon={<Add />}
        >
          New Post
        </Button>
      </Box>

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search by title, content, tags or author"
          value={searchTerm}
          onChange={handleSearch}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      {filteredPosts.length === 0 ? (
        <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary" gutterBottom>
            No posts found
          </Typography>
          <Typography variant="body1" paragraph>
            {searchTerm ? 'No posts match your search criteria.' : 'Be the first to create a post in the community!'}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            component={Link}
            to="/create-post"
          >
            Create Post
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {filteredPosts.map((post) => (
            <Grid item xs={12} key={post._id}>
              <Card elevation={3}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar src={post.user?.avatar} sx={{ mr: 1 }}>
                        <Person />
                      </Avatar>
                      <div>
                        <Typography variant="subtitle1">
                          {post.user?.name || 'Anonymous'}
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ display: 'flex', alignItems: 'center' }}>
                          <AccessTime fontSize="small" sx={{ mr: 0.5 }} />
                          {formatDate(post.date)}
                        </Typography>
                      </div>
                    </Box>
                    <Box>
                      {post.tags && post.tags.map((tag, index) => (
                        <Chip
                          key={index}
                          label={tag}
                          size="small"
                          color={tag.toLowerCase() === 'cab sharing' ? 'primary' : 
                                tag.toLowerCase() === 'auto pooling' ? 'secondary' : 'default'}
                          sx={{ mr: 0.5, mb: 0.5 }}
                        />
                      ))}
                    </Box>
                  </Box>

                  <Typography variant="h6" gutterBottom component={Link} to={`/posts/${post._id}`} sx={{ 
                    textDecoration: 'none', 
                    color: 'text.primary',
                    '&:hover': { color: 'primary.main' }
                  }}>
                    {post.title}
                  </Typography>
                  
                  <Typography variant="body1" paragraph>
                    {post.text.length > 300 ? `${post.text.substring(0, 300)}...` : post.text}
                  </Typography>
                  
                  {post.text.length > 300 && (
                    <Button 
                      component={Link} 
                      to={`/posts/${post._id}`}
                      size="small" 
                      sx={{ mb: 1 }}
                    >
                      Read More
                    </Button>
                  )}
                </CardContent>
                
                <Divider />
                
                <CardActions sx={{ justifyContent: 'space-between' }}>
                  <Box>
                    <IconButton 
                      onClick={() => handleLike(post._id)}
                      color={post.likes.some(like => like.user === user?._id) ? 'primary' : 'default'}
                      size="small"
                    >
                      {post.likes.some(like => like.user === user?._id) ? <ThumbUp /> : <ThumbUpOutlined />}
                    </IconButton>
                    <Typography variant="body2" component="span" sx={{ mr: 2 }}>
                      {post.likes.length}
                    </Typography>
                    
                    <IconButton 
                      component={Link} 
                      to={`/posts/${post._id}`}
                      size="small"
                    >
                      <Comment />
                    </IconButton>
                    <Typography variant="body2" component="span">
                      {post.comments.length}
                    </Typography>
                  </Box>
                  
                  <Button 
                    component={Link} 
                    to={`/posts/${post._id}`}
                    size="small"
                  >
                    View Discussion
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};

CommunityList.propTypes = {
  getPosts: PropTypes.func.isRequired,
  likePost: PropTypes.func.isRequired,
  unlikePost: PropTypes.func.isRequired,
  post: PropTypes.object.isRequired,
  auth: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  post: state.post,
  auth: state.auth
});

export default connect(mapStateToProps, { getPosts, likePost, unlikePost })(CommunityList);