import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

const CustomSlider = ({ min, max, value, onChange }) => {
  return (
    <Slider
      range
      min={min}
      max={max}
      value={value}
      onChange={onChange}
      trackStyle={[{ backgroundColor: '#1976d2' }]}
      handleStyle={[
        { backgroundColor: '#1976d2', borderColor: '#1976d2' },
        { backgroundColor: '#1976d2', borderColor: '#1976d2' }
      ]}
      railStyle={{ backgroundColor: '#ddd' }}
    />
  );
};
export default CustomSlider