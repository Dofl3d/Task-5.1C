import React from 'react';
import { Container } from 'semantic-ui-react';
import PostPage from './components/PostPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="ui inverted segment" style={{ borderRadius: 0, margin: 0 }}>
        <Container>
          <h1 className="ui inverted header" style={{ margin: '1em 0' }}>
            <img src="https://cdn.one-educationgroup.com/sites/2/2023/04/Deakin-black.png" alt="Deakin University Logo" style={{ height: '60px', width: '200px', marginRight: '15px' }} />
            <i className="write icon"></i>
            <div className="content">
                Create New Post
              <div className="sub header">Share your knowledge or ask questions</div>
            </div>
          </h1>
        </Container>
      </div>
      
      <Container style={{ marginTop: '2em', marginBottom: '2em' }}>
        <PostPage />
      </Container>
    </div>
  );
}

export default App;