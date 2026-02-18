import React, { useState, useEffect } from 'react';
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Row,
  Col,
  Alert,
} from 'reactstrap';

const UserModal = ({ isOpen, toggle, onSave, initialData = null }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'Admin',
    status: true
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        username: initialData.username,
        email: initialData.email,
        password: '',
        role: initialData.role,
        status: initialData.status === 'Active'
      });
    } else {
      setFormData({
        username: '',
        email: '',
        password: '',
        role: 'Admin',
        status: true
      });
    }
    setErrors({});
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!initialData && !formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSave({
        id: initialData ? initialData.id : null,
        ...formData,
        status: formData.status ? 'Active' : 'Inactive'
      });
      toggle();
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <Modal isOpen={isOpen} toggle={toggle} size="lg" className='p' backdrop="static" centered>
      <ModalHeader toggle={toggle}>
        {initialData ? 'Edit User' : 'Add New User'}
      </ModalHeader>
      <Form onSubmit={handleSubmit} className='m-3'>
        <ModalBody>
          {errors.submit && <Alert color="danger">{errors.submit}</Alert>}
          
          <Row>
            <Col md={6}>
              <FormGroup>
                <Label for="username">Username *</Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  invalid={!!errors.username}
                  placeholder="Enter username"
                />
                {errors.username && <div className="invalid-feedback d-block">{errors.username}</div>}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label for="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  invalid={!!errors.email}
                  placeholder="Enter email"
                />
                {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
              </FormGroup>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <FormGroup>
                <Label for="password">
                  {initialData ? 'New Password' : 'Password *'}
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  invalid={!!errors.password}
                  placeholder={initialData ? 'Leave blank to keep current' : 'Enter password'}
                />
                {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
              </FormGroup>
            </Col>
            <Col md={6}>
              <FormGroup>
                <Label for="role">Role *</Label>
                <Input
                  id="role"
                  name="role"
                  type="select"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="Admin">Admin</option>
                  <option value="Manager">Manager</option>
                  <option value="Support">Support</option>
                </Input>
              </FormGroup>
            </Col>
          </Row>

          <FormGroup check className="mt-3">
            <Input
              id="status"
              name="status"
              type="checkbox"
              checked={formData.status}
              onChange={handleChange}
            />{' '}
            <Label for="status" check>
              Active Account
            </Label>
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggle} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button color="primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : initialData ? 'Save Changes' : 'Add User'}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default UserModal;