import { Col, FormGroup, Input, Label, Row } from "reactstrap";
import { X } from "react-feather";
import { BASE_URL } from "@/constant";
import { useEffect } from "react";

const CategoryImages = ({ formData, handleFileChange, handleRemoveImage }) => {
  return (
    <>
      <h4 className="mt-1 mb-2 fw-bold">Images</h4>
      <Row>
        <Col md={6}>
          <FormGroup>
            <Label for="img_icon">Web Icon</Label>
            <Input
              type="file"
              id="img_icon"
              name="img_icon"
              label={formData?.img_icon?.name || "Choose desktop icon image"}
              onChange={handleFileChange}
              accept="image/*"
            />
            {formData?.img_icon && (
              <div className="position-relative mt-2" style={{ width: "150px", height: "150px" }}>
                <img
                  src={
                    typeof formData.img_icon === "string"
                      ? `${BASE_URL}/${formData.img_icon}`
                      : URL.createObjectURL(formData.img_icon)
                  }
                  alt="Web Icon Preview"
                  className="img-thumbnail w-100 h-100"
                />
                <X
                  className="position-absolute top-0 end-0 bg-white rounded-circle cursor-pointer"
                  style={{ transform: "translate(50%, -50%)" }}
                  onClick={() => handleRemoveImage("img_icon")}
                />
              </div>
            )}
          </FormGroup>
        </Col>
        <Col md={6}>
          <FormGroup>
            <Label for="img_icon_m">Mobile Icon</Label>
            <Input
              type="file"
              id="img_icon_m"
              name="img_icon_m"
              label={formData?.img_icon_m?.name || "Choose mobile icon image"}
              onChange={handleFileChange}
              accept="image/*"
            />
            {formData?.img_icon_m && (
              <div className="position-relative mt-2" style={{ width: "150px", height: "150px" }}>
                <img
                  src={
                    typeof formData.img_icon_m === "string"
                      ? `${BASE_URL}/${formData.img_icon_m}`
                      : URL.createObjectURL(formData.img_icon_m)
                  }
                  alt="Mobile Icon Preview"
                  className="img-thumbnail w-100 h-100"
                />
                <X
                  className="position-absolute top-0 end-0 bg-white rounded-circle cursor-pointer"
                  style={{ transform: "translate(50%, -50%)" }}
                  onClick={() => handleRemoveImage("img_icon_m")}
                />
              </div>
            )}
          </FormGroup>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <FormGroup>
            <Label for="img_menu">Web Menu Image</Label>
            <Input
              type="file"
              id="img_menu"
              name="img_menu"
              label={formData?.img_menu?.name || "Choose desktop menu image"}
              onChange={handleFileChange}
              accept="image/*"
            />
            {formData?.img_menu && (
              <div className="position-relative mt-2" style={{ width: "150px", height: "150px" }}>
                <img
                  src={
                    typeof formData.img_menu === "string"
                      ? `${BASE_URL}/${formData.img_menu}`
                      : URL.createObjectURL(formData.img_menu)
                  }
                  alt="Web Menu Preview"
                  className="img-thumbnail w-100 h-100"
                />
                <X
                  className="position-absolute top-0 end-0 bg-white rounded-circle cursor-pointer"
                  style={{ transform: "translate(50%, -50%)" }}
                  onClick={() => handleRemoveImage("img_menu")}
                />
              </div>
            )}
          </FormGroup>
        </Col>
        <Col md={6}>
          <FormGroup>
            <Label for="img_menu_m">Mobile Menu Image</Label>
            <Input
              type="file"
              id="img_menu_m"
              name="img_menu_m"
              label={formData?.img_menu_m?.name || "Choose mobile menu image"}
              onChange={handleFileChange}
              accept="image/*"
            />
            {formData?.img_menu_m && (
              <div className="position-relative mt-2" style={{ width: "150px", height: "150px" }}>
                <img
                  src={
                    typeof formData.img_menu_m === "string"
                      ? `${BASE_URL}/${formData.img_menu_m}`
                      : URL.createObjectURL(formData.img_menu_m)
                  }
                  alt="Mobile Menu Preview"
                  className="img-thumbnail h-100 w-100"
                />
                <X
                  className="position-absolute top-0 end-0 bg-white rounded-circle cursor-pointer"
                  style={{ transform: "translate(50%, -50%)" }}
                  onClick={() => handleRemoveImage("img_menu_m")}
                />
              </div>
            )}
          </FormGroup>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <FormGroup>
            <Label for="img_banner">Web Banner</Label>
            <Input
              type="file"
              id="img_banner"
              name="img_banner"
              label={formData?.img_banner?.name || "Choose desktop banner image"}
              onChange={handleFileChange}
              accept="image/*"
            />
            {formData?.img_banner && (
              <div className="position-relative mt-2" style={{ width: "150px", height: "150px" }}>
                <img
                  src={
                    typeof formData.img_banner === "string"
                      ? `${BASE_URL}/${formData.img_banner}`
                      : URL.createObjectURL(formData.img_banner)
                  }
                  alt="Web Banner Preview"
                  className="img-thumbnail h-100 w-100"
                />
                <X
                  className="position-absolute top-0 end-0 bg-white rounded-circle cursor-pointer"
                  style={{ transform: "translate(50%, -50%)" }}
                  onClick={() => handleRemoveImage("img_banner")}
                />
              </div>
            )}
          </FormGroup>
        </Col>
        <Col md={6}>
          <FormGroup>
            <Label for="img_banner_m">Mobile Banner</Label>
            <Input
              type="file"
              id="img_banner_m"
              name="img_banner_m"
              label={formData?.img_banner_m?.name || "Choose mobile banner image"}
              onChange={handleFileChange}
              accept="image/*"
            />
            {formData?.img_banner_m && (
              <div className="position-relative mt-2" style={{ width: "150px", height: "150px" }}>
                <img
                  src={
                    typeof formData.img_banner_m === "string"
                      ? `${BASE_URL}/${formData.img_banner_m}`
                      : URL.createObjectURL(formData.img_banner_m)
                  }
                  alt="Mobile Banner Preview"
                  className="img-thumbnail h-100 w-100"
                />
                <X
                  className="position-absolute top-0 end-0 bg-white rounded-circle cursor-pointer"
                  style={{ transform: "translate(50%, -50%)" }}
                  onClick={() => handleRemoveImage("img_banner_m")}
                />
              </div>
            )}
          </FormGroup>
        </Col>

        {/*  */}
        {/* <Col md={6}>
          <FormGroup>
            <Label for="img_banner_m">Web Image Icons</Label>
            <Input
              type="file"
              id="img_icon"
              name="img_icon"
              label={formData?.img_icon?.name || "Choose mobile banner image"}
              onChange={handleFileChange}
              accept="image/*"
            />
            {formData?.img_icon && (
              <div className="position-relative mt-2" style={{ width: "150px", height: "150px" }}>
                <img
                  src={
                    typeof formData.img_icon === "string"
                      ? `${BASE_URL}/${formData.img_icon}`
                      : URL.createObjectURL(formData.img_icon)
                  }
                  alt="Mobile Banner Preview"
                  className="img-thumbnail h-100 w-100"
                />
                <X
                  className="position-absolute top-0 end-0 bg-white rounded-circle cursor-pointer"
                  style={{ transform: "translate(50%, -50%)" }}
                  onClick={() => handleRemoveImage("img_icon")}
                />
              </div>
            )}
          </FormGroup>
        </Col> */}

        {/* <Col md={6}>
          <FormGroup>
            <Label for="img_banner_m">Mobile Image Icons</Label>
            <Input
              type="file"
              id="img_icon_m"
              name="img_icon_m"
              label={formData?.img_icon_m?.name || "Choose mobile banner image"}
              onChange={handleFileChange}
              accept="image/*"
            />
            {formData?.img_icon_m && (
              <div className="position-relative mt-2" style={{ width: "150px", height: "150px" }}>
                <img
                  src={
                    typeof formData.img_icon_m === "string"
                      ? `${BASE_URL}/${formData.img_icon_m}`
                      : URL.createObjectURL(formData.img_icon_m)
                  }
                  alt="Mobile Banner Preview"
                  className="img-thumbnail h-100 w-100"
                />
                <X
                  className="position-absolute top-0 end-0 bg-white rounded-circle cursor-pointer"
                  style={{ transform: "translate(50%, -50%)" }}
                  onClick={() => handleRemoveImage("img_icon_m")}
                />
              </div>
            )}
          </FormGroup>
        </Col> */}

      </Row>
    </>
  );
};

export default CategoryImages;