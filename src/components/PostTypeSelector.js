import React from 'react';
import { Form, Radio, Header, Segment } from 'semantic-ui-react';

function PostTypeSelector({ postType, onPostTypeChange }) {
  return (
    <Segment color="blue" style={{ textAlign: 'center' }}>
      <Header as="h3" color="blue">
        Select Post Type
      </Header>
      <Form>
        <Form.Group inline style={{ justifyContent: 'center' }}>
          <Form.Field>
            <Radio
              label="Question"
              name="postType"
              value="question"
              checked={postType === 'question'}
              onChange={onPostTypeChange}
            />
          </Form.Field>
          <Form.Field style={{ marginLeft: '2em' }}>
            <Radio
              label="Article"
              name="postType"
              value="article"
              checked={postType === 'article'}
              onChange={onPostTypeChange}
            />
          </Form.Field>
        </Form.Group>
      </Form>
    </Segment>
  );
}

export default PostTypeSelector;