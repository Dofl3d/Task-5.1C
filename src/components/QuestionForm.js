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

function QuestionForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: '',
    abstract: ''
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
    
    if (!formData.description.trim()) {
      newErrors.description = true;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    console.log('Question Form Data:', formData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  const tagArray = formData.tags.split(',')
    .filter(tag => tag.trim() !== '')
    .slice(0, 3)
    .map(tag => tag.trim());

  return (
    <Segment>
      <Header as="h3" color="blue">
        <Icon name="question circle outline" />
        <Header.Content>
          Ask a Question
          <Header.Subheader>
            Get help from the community by asking a detailed question
          </Header.Subheader>
        </Header.Content>
      </Header>

      {showSuccess && (
        <Message positive>
          <Message.Header>Success!</Message.Header>
          <p>Question submitted successfully! (Note: This is just a demo - data is not saved)</p>
        </Message>
      )}

      <Form onSubmit={handleSubmit} error={Object.keys(errors).length > 0}>
        <Form.Input
          label="Title"
          placeholder="Start your question with how, what, why, etc."
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          required
          error={errors.title}
        />
        {errors.title && (
          <Message error>
            <p>Please enter a title for your question.</p>
          </Message>
        )}
        
        <Form.TextArea
          label="Abstract"
          placeholder="Brief summary of your question (optional)"
          name="abstract"
          value={formData.abstract}
          onChange={handleInputChange}
          rows={2}
        />

        <Form.TextArea
          label="Describe your problem"
          placeholder="Describe your problem in detail. Include all the details someone would need to help you..."
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          rows={6}
          required
          error={errors.description}
        />
        {errors.description && (
          <Message error>
            <p>Please describe your problem in detail.</p>
          </Message>
        )}

        <Form.Input
          label="Tags"
          placeholder="Please add up to 3 tags to describe what your question is about e.g., Java, React, Python"
          name="tags"
          value={formData.tags}
          onChange={handleInputChange}
        />

        {tagArray.length > 0 && (
          <div style={{ marginBottom: '1em' }}>
            <strong>Tags:</strong>
            <div style={{ marginTop: '0.5em' }}>
              {tagArray.map((tag, index) => (
                <Label key={index} color="blue" style={{ marginRight: '0.5em' }}>
                  {tag}
                </Label>
              ))}
            </div>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '2em' }}>
          <Button primary size="large" type="submit">
            <Icon name="send" />
            Post Question
          </Button>
        </div>
      </Form>
    </Segment>
  );
}

export default QuestionForm;