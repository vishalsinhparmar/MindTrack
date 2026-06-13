import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store/store';
import AppRoutes from './routes/AppRoutes';
import AuthBootstrap from './components/common/AuthBootstrap';
import './index.css';

function App() {
  return (
    <Provider store={store}>
      <AuthBootstrap>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthBootstrap>
    </Provider>
  );
}

export default App;
