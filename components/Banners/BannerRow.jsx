import { BASE_URL } from '@/constant';
import { FiEdit } from 'react-icons/fi';
import { MdOutlineDeleteOutline } from 'react-icons/md';
import { Badge, Button } from 'reactstrap';
import { LuEye } from "react-icons/lu";

const BannerRow = ({ banner, onEdit, view, onDelete }) => {
  return (
    <tr key={banner.id || banner.title}>
      <td style={{ width: '150px' }}>
        <img
          src={`${BASE_URL}/${banner.image}`}
          alt={banner.title}
          className="img-thumbnail"
          style={{ width: '180px', height: '120px' }}
        />
      </td>
      <td style={{ width: '150px' }}>
        <img
          src={`${BASE_URL}/${banner.mobile_image}`}
          alt={banner.title}
          className="img-thumbnail"
          style={{ width: '120px', height: '100px' }}
        />
      </td>
      <td>
        <div className="fw-semibold">{banner.title}</div>
        <div className="text-muted small">{
          banner.desc.length < 100 ? banner.desc :
            banner.desc?.substring(0, 100) + "..."
        }</div>
      </td>
      <td>
        <Badge color={banner.is_active ? 'success' : 'secondary'}>
          {banner.is_active ? 'Active' : 'Inactive'}
        </Badge>
      </td>
      <td>
        <a
          href={banner.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-truncate d-inline-block"
          style={{ maxWidth: '150px' }}
        >
          {banner.link}
        </a>
      </td>

      <td>
        {new Date(banner.created_at).toLocaleDateString()}
      </td>
      <td>
        <div className="d-flex gap-2">
          <Button
            color="link"
            className="p-0"
            onClick={() => onEdit(banner)}
          >
            <FiEdit className="text-primary" style={{ width: "16px", height: "16px" }} />
          </Button>
          <Button
            color="link"
            className="p-0"
            onClick={() => view(banner)}
          >
            <LuEye className="text-danger" style={{ width: "18px", height: "18px" }} />
          </Button>
          <Button
            color="link"
            className="p-0"
            onClick={() => onDelete(banner)}
          >
            <MdOutlineDeleteOutline className="text-danger" style={{ width: "18px", height: "18px" }} />
          </Button>
        </div>
      </td>
    </tr>
  );
};

export default BannerRow;