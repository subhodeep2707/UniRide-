import React, { useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../../redux/actions/postActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  TextField,
  Chip,
  InputAdornment,
  IconButton
} from '@mui/material';
import { ArrowBack, Add, Close } from '@mui/icons-material';

const CreatePost = ({ createPost }) => {
  const [formData, setFormData] = useState({
    title: '',
    text: '',
    tags: []
  });
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const { title, text, tags } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when field is edited
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleTagInputChange = (e) => {
    setTagInput(e.target.value);
  };

  const handleTagInputKeyDown = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...tags, tagInput.trim()]
      });
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: tags.filter(tag => tag !== tagToRemove)
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!text.trim()) newErrors.text = 'Content is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      createPost(formData, navigate);
    }
  };

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/community')}
          sx={{ mb: 2 }}
        >
          Back to Community
        </Button>
        
        <Typography variant="h4" gutterBottom>
          Create a Post
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Share information, ask questions, or coordinate rides with the community
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Box component="form" onSubmit={onSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Title"
                name="title"
                value={title}
                onChange={onChange}
                error={!!errors.title}
                helperText={errors.title || 'Give your post a descriptive title'}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Content"
                name="text"
                value={text}
                onChange={onChange}
                multiline
                rows={8}
                error={!!errors.text}
                helperText={errors.text || 'Write your post content here'}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Add Tags"
                value={tagInput}
                onChange={handleTagInputChange}
                onKeyDown={handleTagInputKeyDown}
                helperText="Press Enter to add a tag (e.g., 'Cab Sharing', 'Auto Pooling', 'Question')"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={addTag} edge="end">
                        <Add />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              
              <Box sx={{ display: 'flex', flexWrap: 'wrap', mt: 1 }}>
                {tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    onDelete={() => removeTag(tag)}
                    deleteIcon={<Close />}
                    color={tag.toLowerCase() === 'cab sharing' ? 'primary' : 
                          tag.toLowerCase() === 'auto pooling' ? 'secondary' : 'default'}
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>
            </Grid>
            
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={() => navigate('/community')}
                  sx={{ mr: 1 }}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="contained" color="primary">
                  Create Post
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </>
  );
};

CreatePost.propTypes = {
  createPost: PropTypes.func.isRequired
};

export default connect(null, { createPost })(CreatePost);