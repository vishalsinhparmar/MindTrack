import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useGetProfileQuery } from '../../redux/apiSlice';
import { logout, setCredentials } from '../../redux/authSlice';

const AuthBootstrap = ({ children }) => {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);
  const { data, isError } = useGetProfileQuery(undefined, {
    skip: !token || Boolean(user),
  });

  useEffect(() => {
    if (data) {
      dispatch(setCredentials({ user: data }));
    }
  }, [data, dispatch]);

  useEffect(() => {
    if (isError) {
      dispatch(logout());
    }
  }, [dispatch, isError]);

  return children;
};

export default AuthBootstrap;
