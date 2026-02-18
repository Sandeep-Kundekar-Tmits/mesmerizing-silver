"use client"
import React, { useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert,
  Spinner,
} from 'reactstrap';
import { useMsAdminLogin } from '@/hooks/useMsAdminLogin';
import { ADMIN_LOGIN } from '@/constant';
import { useRouter } from 'next/navigation';

const AdminLoginPage = () => {
  const { error, loading, msAdminLogin } = useMsAdminLogin();
  const [userInfo, setUserInfo] = useState({
    username: "",
    password: ""
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [isFocused, setIsFocused] = useState({
    username: false,
    password: false
  });
  const navigate = useRouter();

  useEffect(() => {
    const accessToken = localStorage.getItem('access_token');
    if (accessToken) {
      navigate.push("/ms-admin/products");
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!userInfo.username) {
      setErrorMsg('Username is required');
      return;
    }
    if (!userInfo.password) {
      setErrorMsg('Password is required');
      return;
    }
    if (userInfo.password && userInfo.username) {
      msAdminLogin(ADMIN_LOGIN, userInfo);
    }
  };

  const onInputChange = (e) => {
    const { name, value } = e.target;
    setUserInfo({
      ...userInfo,
      [name]: value
    });
  };

  const handleFocus = (field) => {
    setIsFocused({
      ...isFocused,
      [field]: true
    });
  };

  const handleBlur = (field) => {
    setIsFocused({
      ...isFocused,
      [field]: false
    });
  };

  return (
    <div className="login-page" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      display: 'flex',
      alignItems: 'center',
      padding: '20px 0'
    }}>
      <Container>
        <Row className="justify-content-center">
          <Col xs="12" sm="10" md="8" lg="6" xl="5">
            <div style={{
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
              padding: '40px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Decorative elements */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '5px',
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
              }}></div>
              
              <div className="text-center mb-5">
                <h3 style={{ 
                  color: '#2d3748',
                  fontWeight: '700',
                  marginBottom: '5px'
                }}>Mesmerizing Admin Portal</h3>
                <p style={{ 
                  color: '#718096',
                  fontSize: '0.95rem'
                }}>Sign in to access the dashboard</p>
              </div>
              
              {(errorMsg || error?.detail) && (
                <Alert color="danger" style={{ 
                  borderRadius: '8px',
                  fontSize: '0.9rem'
                }}>
                  {error?.detail || errorMsg}
                </Alert>
              )}
              
              <Form onSubmit={handleSubmit} className='mt-0'>
                <FormGroup style={{ marginBottom: '10px' }}>
                  <Label for="username" style={{
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: '600',
                    color: '#4a5568',
                    fontSize: '0.9rem'
                  }}>Username</Label>
                  <Input
                    type="text"
                    name="username"
                    id="username"
                    placeholder="Enter your username"
                    value={userInfo.username}
                    onChange={onInputChange}
                    onFocus={() => handleFocus('username')}
                    onBlur={() => handleBlur('username')}
                    autoComplete="username"
                    style={{
                      borderRadius: '8px',
                      padding: '12px 15px',
                      borderColor: isFocused.username ? '#667eea' : '#e2e8f0',
                      boxShadow: isFocused.username ? '0 0 0 3px rgba(102, 126, 234, 0.2)' : 'none',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </FormGroup>
                
                <FormGroup style={{ marginBottom: '30px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
    
                  </div>
                  <Input
                    type="password"
                    name="password"
                    id="password"
                    placeholder="Enter your password"
                    value={userInfo.password}
                    onChange={onInputChange}
                    onFocus={() => handleFocus('password')}
                    onBlur={() => handleBlur('password')}
                    autoComplete="current-password"
                    style={{
                      borderRadius: '8px',
                      padding: '12px 15px',
                      borderColor: isFocused.password ? '#667eea' : '#e2e8f0',
                      boxShadow: isFocused.password ? '0 0 0 3px rgba(102, 126, 234, 0.2)' : 'none',
                      transition: 'all 0.3s ease'
                    }}
                  />
                </FormGroup>
                
                <Button 
                  type="submit" 
                  color="primary" 
                  style={{ 
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    fontWeight: '600',
                    fontSize: '1rem',
                    border: 'none',
                    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                    boxShadow: '0 4px 6px rgba(102, 126, 234, 0.3)',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Spinner size="sm" style={{ 
                        marginRight: '8px',
                        color: 'rgba(255, 255, 255, 0.8)'
                      }} />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>Login</span>
                  )}
                </Button>
              </Form>
              
              <div className="text-center mt-4" style={{ 
                color: '#718096',
                fontSize: '0.85rem'
              }}>
                &copy; {new Date().getFullYear()} tmits.in. All rights reserved.
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AdminLoginPage;