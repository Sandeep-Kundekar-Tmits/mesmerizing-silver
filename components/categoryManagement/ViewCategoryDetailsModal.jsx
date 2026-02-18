import { BASE_URL } from '@/constant';
import React from 'react';
import { Modal, ModalHeader, ModalBody, Row, Col } from 'reactstrap';

const ViewCategoryDetailsModal = ({ isOpen, toggle, categoryData }) => {
  return (
    <Modal className='p-4' isOpen={true} toggle={toggle} size="lg" centered>
      <ModalHeader tag="h3" toggle={toggle}>Category Details</ModalHeader>
      <ModalBody>
        <div className="category-view p-4">
          {/* Basic Information */}
          <div className="card mb-4">
            <div className="card-header bg-light">
              <h4 className="mb-0 fw-bold">Basic Information</h4>
            </div>
            <div className="card-body">
              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Category Name</label>
                    <div className="form-control-plaintext">{categoryData?.name || '-'}</div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Slug</label>
                    <div className="form-control-plaintext">{categoryData?.slug || '-'}</div>
                    <small className="text-muted">Unique identifier for the category URL</small>
                  </div>
                </Col>
              </Row>
            </div>
          </div>

          {/* Images */}
          <div className="card mb-4">
            <div className="card-header bg-light">
              <h4 className="mb-0 fw-bold">Images</h4>
            </div>
            <div className="card-body">
              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Web Icon</label>
                    {categoryData?.img_icon ? (
                      <div className="mt-2" style={{ width: "150px", height: "150px" }}>
                        <img
                          src={typeof categoryData.img_icon === "string" ? `${BASE_URL}${categoryData.img_icon}` : URL.createObjectURL(categoryData.img_icon)}
                          alt="Web Icon"
                          className="img-thumbnail w-100 h-100"
                        />
                      </div>
                    ) : (
                      <div className="form-control-plaintext text-muted">No image selected</div>
                    )}
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Mobile Icon</label>
                    {categoryData?.img_icon_m ? (
                      <div className="mt-2" style={{ width: "150px", height: "150px" }}>
                        <img
                          src={typeof categoryData.img_icon_m === "string" ? `${BASE_URL}${categoryData.img_icon_m}` : URL.createObjectURL(categoryData.img_icon_m)}
                          alt="Mobile Icon"
                          className="img-thumbnail w-100 h-100"
                        />
                      </div>
                    ) : (
                      <div className="form-control-plaintext text-muted">No image selected</div>
                    )}
                  </div>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Web Menu Image</label>
                    {categoryData?.img_menu ? (
                      <div className="mt-2" style={{ width: "150px", height: "150px" }}>
                        <img
                          src={typeof categoryData.img_menu === "string" ? `${BASE_URL}${categoryData.img_menu}` : URL.createObjectURL(categoryData.img_menu)}
                          alt="Web Menu"
                          className="img-thumbnail w-100 h-100"
                        />
                      </div>
                    ) : (
                      <div className="form-control-plaintext text-muted">No image selected</div>
                    )}
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Mobile Menu Image</label>
                    {categoryData?.img_menu_m ? (
                      <div className="mt-2" style={{ width: "150px", height: "150px" }}>
                        <img
                          src={typeof categoryData.img_menu_m === "string" ? `${BASE_URL}${categoryData.img_menu_m}` : URL.createObjectURL(categoryData.img_menu_m)}
                          alt="Mobile Menu"
                          className="img-thumbnail w-100 h-100"
                        />
                      </div>
                    ) : (
                      <div className="form-control-plaintext text-muted">No image selected</div>
                    )}
                  </div>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Web Banner</label>
                    {categoryData?.img_banner ? (
                      <div className="mt-2" style={{ width: "150px", height: "150px" }}>
                        <img
                          src={typeof categoryData.img_banner === "string" ? `${BASE_URL}${categoryData.img_banner}` : URL.createObjectURL(categoryData.img_banner)}
                          alt="Web Banner"
                          className="img-thumbnail w-100 h-100"
                        />
                      </div>
                    ) : (
                      <div className="form-control-plaintext text-muted">No image selected</div>
                    )}
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Mobile Banner</label>
                    {categoryData?.img_banner_m ? (
                      <div className="mt-2" style={{ width: "150px", height: "150px" }}>
                        <img
                          src={typeof categoryData.img_banner_m === "string" ? `${BASE_URL}${categoryData.img_banner_m}` : URL.createObjectURL(categoryData.img_banner_m)}
                          alt="Mobile Banner"
                          className="img-thumbnail w-100 h-100"
                        />
                      </div>
                    ) : (
                      <div className="form-control-plaintext text-muted">No image selected</div>
                    )}
                  </div>
                </Col>
              </Row>
            </div>
          </div>

          {/* Display Settings */}
          <div className="card mb-4">
            <div className="card-header bg-light">
              <h4 className="mb-0 fw-bold">Display Settings</h4>
            </div>
            <div className="card-body">
              <Row>
                <Col md={4}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold d-block">Status</label>
                    <span className={`badge ${categoryData?.is_active ? 'bg-success' : 'bg-secondary'}`}>
                      {categoryData?.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold d-block">Menu Display</label>
                    <span className={`badge ${categoryData?.menu_display ? 'bg-success' : 'bg-secondary'}`}>
                      {categoryData?.menu_display ? 'Visible' : 'Hidden'}
                    </span>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold d-block">Homepage Featured</label>
                    <span className={`badge ${categoryData?.home_featured ? 'bg-success' : 'bg-secondary'}`}>
                      {categoryData?.home_featured ? 'Featured' : 'Not Featured'}
                    </span>
                  </div>
                </Col>
                <Col md={4}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold d-block">Is Home Icon</label>
                    <span className={`badge ${categoryData?.home_icons ? 'bg-success' : 'bg-secondary'}`}>
                      {categoryData?.home_icons ? 'Featured' : 'Not Featured'}
                    </span>
                  </div>
                </Col>
              </Row>
            </div>
          </div>

          {/* Content */}
          <div className="card mb-4">
            <div className="card-header bg-light">
              <h4 className="mb-0 fw-bold">Content</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label fw-semibold">Highlight Text</label>
                <div className="form-control-plaintext bg-light p-3 rounded">
                  {categoryData?.highlight || '-'}
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <div className="form-control-plaintext bg-light p-3 rounded">
                  {categoryData?.description || '-'}
                </div>
              </div>
            </div>
          </div>

          {/* SEO Settings */}
          <div className="card mb-4">
            <div className="card-header bg-light">
              <h4 className="mb-0 fw-bold">SEO Settings</h4>
            </div>
            <div className="card-body">
              <Row>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Meta Title</label>
                    <div className="form-control-plaintext bg-light p-2 rounded">
                      {categoryData?.meta_title || '-'}
                    </div>
                    <small className="text-muted">Max 70 characters</small>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Meta Description</label>
                    <div className="form-control-plaintext bg-light p-2 rounded">
                      {categoryData?.meta_desc || '-'}
                    </div>
                    <small className="text-muted">Max 200 characters</small>
                  </div>
                </Col>
              </Row>
              <div className="mb-3">
                <label className="form-label fw-semibold">Schema Markup</label>
                <pre className="form-control-plaintext bg-light p-3 rounded" style={{ whiteSpace: 'pre-wrap' }}>
                  {categoryData?.schema_markup || '-'}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};

export default ViewCategoryDetailsModal;