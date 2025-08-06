import React, { useState } from 'react';
import { Segment, Header, Icon } from 'semantic-ui-react';
import PostTypeSelector from './PostTypeSelector';
import QuestionForm from './QuestionForm';
import ArticleForm from './ArticleForm';

function PostPage() {
  const [postType, setPostType] = useState('question');

  const handlePostTypeChange = (e, { value }) => {
    setPostType(value);
  };

  return (
    <Segment raised padded="very">
      <Header as="h2" textAlign="center" color="blue">
        <Icon name="edit outline" />
        <Header.Content>
          Create New Post
          <Header.Subheader>
            Choose the type of post and fill in the details below
          </Header.Subheader>
        </Header.Content>
      </Header>
      
      <div style={{ marginBottom: '2em' }}>
        <PostTypeSelector 
          postType={postType} 
          onPostTypeChange={handlePostTypeChange} 
        />
      </div>

      <div style={{ marginTop: '2em' }}>
        {postType === 'question' ? <QuestionForm /> : <ArticleForm />}
      </div>
    </Segment>
  );
}

export default PostPage;