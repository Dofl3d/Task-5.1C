import React, { useState } from 'react';
import { 
  Form, 
  Button, 
  Header, 
  Icon, 
  Message, 
  Label,
  Segment 
} from 'semantic-ui-react';

function ArticleForm() {
  const [formData, setFormData] = useState({
    title: '',
    abstract: '',
    content: '',
    tags: ''
  });
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e, { name, value }) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: false
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = true;
    }
    
    if (!formData.abstract.trim()) {
      newErrors.abstract = true;
    }
    
    if (!formData.content.trim()) {
      newErrors.content = true;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    console.log('Article Form Data:', formData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  const tagArray = formData.tags.split(',')
    .filter(tag => tag.trim() !== '')
    .slice(0, 3)
    .map(tag => tag.trim());

  return (
    <Segment>
      <Header as="h3" color="teal">
        <Icon name="file text outline" />
        <Header.Content>
          Write an Article
          <Header.Subheader>
            Share your knowledge and insights with the community
          </Header.Subheader>
        </Header.Content>
      </Header>

      {showSuccess && (
        <Message positive>
          <Message.Header>Success!</Message.Header>
          <p>Article submitted successfully! (Note: This is just a demo - data is not saved)</p>
        </Message>
      )}

      <Form onSubmit={handleSubmit} error={Object.keys(errors).length > 0}>
        <Form.Input
          label="Title"
          placeholder="Enter a descriptive title for your article"
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          required
          error={errors.title}
        />
        {errors.title && (
          <Message error>
            <p>Please enter a title for your article.</p>
          </Message>
        )}

        <Form.TextArea
          label="Abstract"
          placeholder="Provide a brief summary of your article"
          name="abstract"
          value={formData.abstract}
          onChange={handleInputChange}
          rows={3}
          required
          error={errors.abstract}
        />
        {errors.abstract && (
          <Message error>
            <p>Please provide an abstract for your article.</p>
          </Message>
        )}

        <Form.TextArea
          label="Article Text"
          placeholder="Write your article content here. Share your knowledge, insights, or tutorial content..."
          name="content"
          value={formData.content}
          onChange={handleInputChange}
          rows={8}
          required
          error={errors.content}
        />
        {errors.content && (
          <Message error>
            <p>Please write the content for your article.</p>
          </Message>
        )}

        <Form.Input
          label="Tags"
          placeholder="Please add up to 3 tags to describe what your article is about e.g., Tutorial, JavaScript, Web Development"
          name="tags"
          value={formData.tags}
          onChange={handleInputChange}
        />

        {tagArray.length > 0 && (
          <div style={{ marginBottom: '1em' }}>
            <strong>Tags:</strong>
            <div style={{ marginTop: '0.5em' }}>
              {tagArray.map((tag, index) => (
                <Label key={index} color="teal" style={{ marginRight: '0.5em' }}>
                  {tag}
                </Label>
              ))}
            </div>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2em' }}>
          <Button color="teal" size="large" type="submit">
            <Icon name="send" />
            Post Article
          </Button>
        </div>
      </Form>
    </Segment>
  );
}

export default ArticleForm;