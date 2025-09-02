import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { useParams, Link } from 'react-router-dom';
import {
  getPost,
  likePost,
  unlikePost,
  addComment,
  deleteComment
} from '../../redux/actions/postActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Avatar,
  TextField,
  CircularProgress,
  Divider,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions
} from '@mui/material';
import {
  ThumbUp,
  ThumbUpOutlined,
  Comment,
  AccessTime,
  Person,
  ArrowBack,
  Delete
} from '@mui/icons-material';

const PostDetail = ({
  getPost,
  likePost,
  unlikePost,
  addComment,
  deleteComment,
  post: { post, loading },
  auth: { user }
}) => {
  const { id } = useParams();
  const [commentText, setCommentText] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState(null);

  useEffect(() => {
    getPost(id);
  }, [getPost, id]);

  const handleLike = () => {
    if (post.likes.some(like => like.user === user._id)) {
      unlikePost(post._id);
    } else {
      likePost(post._id);
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    addComment(post._id, { text: commentText });
    setCommentText('');
  };

  const openDeleteDialog = (commentId) => {
    setCommentToDelete(commentId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteComment = () => {
    deleteComment(post._id, commentToDelete);
    setDeleteDialogOpen(false);
    setCommentToDelete(null);
  };

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading || !post) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Button
          component={Link}
          to="/community"
          startIcon={<ArrowBack />}
          sx={{ mb: 2 }}
        >
          Back to Community
        </Button>
      </Box>

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar src={post.user?.avatar} sx={{ width: 56, height: 56, mr: 2 }}>
              <Person />
            </Avatar>
            <div>
              <Typography variant="h6">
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
                color={tag.toLowerCase() === 'cab sharing' ? 'primary' : 
                      tag.toLowerCase() === 'auto pooling' ? 'secondary' : 'default'}
                sx={{ mr: 0.5, mb: 0.5 }}
              />
            ))}
          </Box>
        </Box>

        <Typography variant="h4" gutterBottom>
          {post.title}
        </Typography>

        <Typography variant="body1" paragraph sx={{ whiteSpace: 'pre-line' }}>
          {post.text}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton 
            onClick={handleLike}
            color={post.likes.some(like => like.user === user?._id) ? 'primary' : 'default'}
          >
            {post.likes.some(like => like.user === user?._id) ? <ThumbUp /> : <ThumbUpOutlined />}
          </IconButton>
          <Typography variant="body2" sx={{ mr: 2 }}>
            {post.likes.length} {post.likes.length === 1 ? 'like' : 'likes'}
          </Typography>
          
          <Comment color="action" sx={{ mr: 1 }} />
          <Typography variant="body2">
            {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}
          </Typography>
        </Box>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Add a Comment
        </Typography>
        <Box component="form" onSubmit={handleCommentSubmit}>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Write your comment here..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button 
            type="submit" 
            variant="contained" 
            color="primary"
            disabled={!commentText.trim()}
          >
            Post Comment
          </Button>
        </Box>
      </Paper>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Comments ({post.comments.length})
        </Typography>
        
        {post.comments.length === 0 ? (
          <Typography variant="body1" color="textSecondary" sx={{ py: 2 }}>
            No comments yet. Be the first to comment!
          </Typography>
        ) : (
          <List>
            {post.comments.map((comment) => (
              <React.Fragment key={comment._id}>
                <ListItem alignItems="flex-start" sx={{ py: 2 }}>
                  <ListItemAvatar>
                    <Avatar src={comment.user?.avatar}>
                      <Person />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="subtitle1">
                          {comment.user?.name || 'Anonymous'}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          {formatDate(comment.date)}
                        </Typography>
                      </Box>
                    }
                    secondary={
                      <>
                        <Typography
                          variant="body1"
                          color="text.primary"
                          sx={{ mt: 1, mb: 1 }}
                        >
                          {comment.text}
                        </Typography>
                        {(user?._id === comment.user || user?._id === post.user._id) && (
                          <Button
                            size="small"
                            color="error"
                            startIcon={<Delete />}
                            onClick={() => openDeleteDialog(comment._id)}
                            sx={{ mt: 1 }}
                          >
                            Delete
                          </Button>
                        )}
                      </>
                    }
                  />
                </ListItem>
                <Divider component="li" />
              </React.Fragment>
            ))}
          </List>
        )}
      </Paper>

      {/* Delete Comment Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Comment</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this comment? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteComment} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

PostDetail.propTypes = {
  getPost: PropTypes.func.isRequired,
  likePost: PropTypes.func.isRequired,
  unlikePost: PropTypes.func.isRequired,
  addComment: PropTypes.func.isRequired,
  deleteComment: PropTypes.func.isRequired,
  post: PropTypes.object.isRequired,
  auth: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  post: state.post,
  auth: state.auth
});

export default connect(mapStateToProps, {
  getPost,
  likePost,
  unlikePost,
  addComment,
  deleteComment
})(PostDetail);