import { FormGroup, Input, Label } from "reactstrap"

const CategoryContent = ({formData,handleChange}) => {
    return (
        <>
            <h4 className="mt-2 mb-2">Content</h4>
            <FormGroup>
                <Label for="highlight">Highlight Text</Label>
                <Input
                    type="textarea"
                    name="highlight"
                    id="highlight"
                    value={formData?.highlight}
                    onChange={handleChange}
                    rows={3}
                />
            </FormGroup>
            <FormGroup>
                <Label for="description">Description</Label>
                <Input
                    type="textarea"
                    name="description"
                    id="description"
                    value={formData?.description}
                    onChange={handleChange}
                    rows={5}
                />
            </FormGroup>

        </>
    )
}
export default CategoryContent